---
title: "Writing a Unix shell in C: pipes, job control and /proc"
summary: "What I learned from writing ForgeShell: how a shell starts programs, joins them with pipes, hands over the keyboard and reads live process data."
date: 2026-09-20
tags: ["Systems"]
hook: "What a shell does with a pipe"
pictureAlt: "An open window in a wooden house, with clouds and trees outside"
figure: pipe
---

ForgeShell is a Unix shell I wrote in C for Linux. I wanted to know how the operating system starts programs, joins them together and stops them, and writing a shell meant dealing with all of it.

It runs pipelines, redirections and background jobs, and it has three commands of its own that read live process data straight from `/proc`. These are the parts that took most of the work.

## Starting a program

The first thing to get used to is that Unix starts a program in two steps. I call [`fork`](https://man7.org/linux/man-pages/man2/fork.2.html) to make a copy of the shell, then [`execvp`](https://man7.org/linux/man-pages/man3/exec.3.html) replaces that copy with the program you typed. The original shell waits for it to finish.

```c
pid_t pid = fork();
if (pid == 0) {
    execvp(argv[0], argv);   /* only returns if it failed */
    _exit(127);
}

int status;
waitpid(pid, &status, WUNTRACED);
```

My real version does a little more on each side of this. First it checks whether the command is built in, because `cd` has to run inside the shell. A child process that changes directory only changes its own.

Before `execvp`, the child also has to put its signals back to normal. My shell ignores Ctrl+C and Ctrl+Z so that they don't stop the shell itself, and a program started from it would inherit that and ignore them too.

For exit codes I followed Bash: 127 when a command isn't found, 126 when it can't run, and 128 plus the signal number when a signal kills it.

## Joining programs with pipes

Say you type this:

```bash
cat /proc/cpuinfo | grep "model name" | sort -u
```

That is three programs and two pipes. A [pipe](https://man7.org/linux/man-pages/man2/pipe.2.html) is a pair of file descriptors, one you write into and one you read from. My shell makes them one at a time as it walks along the line, and carries the read end of the last one forward.

<figure class="fg">
<svg viewBox="0 0 400 316" role="img" aria-label="cat writes into a pipe that grep reads, grep writes into a second pipe that sort reads, and sort prints to the terminal">
<g class="fg-box"><rect x="60" y="6" width="236" height="44"/><rect x="60" y="94" width="236" height="44"/><rect x="60" y="182" width="236" height="44"/></g>
<g text-anchor="middle" class="fg-h"><text x="178" y="33">cat /proc/cpuinfo</text><text x="178" y="121">grep "model name"</text><text x="178" y="209">sort -u</text></g>
<g class="fg-ln"><path d="M178 50V88M178 138V176M178 226V264"/><path d="M312 6H326V226H312"/></g>
<g class="fg-dot"><path d="M173 86l5 8 5-8zM173 174l5 8 5-8zM173 262l5 8 5-8z"/></g>
<g class="fg-m"><text x="190" y="76">pipe 1</text><text x="190" y="164">pipe 2</text></g>
<text x="178" y="292" text-anchor="middle">your terminal</text>
<text class="fg-m" transform="translate(348 116) rotate(-90)" text-anchor="middle">one process group</text>
</svg>
<figcaption>What the shell builds for that line.</figcaption>
</figure>

This is the loop that does it, with the error checks and job control taken out:

```c
int prev_pipe_read = -1;

for (int i = 0; i < num_cmds; i++, cmd = cmd->next) {
    int pipefds[2] = {-1, -1};
    if (i < num_cmds - 1) pipe(pipefds);

    pid_t pid = fork();
    if (pid == 0) {
        if (prev_pipe_read != -1) {      /* read from the last stage */
            dup2(prev_pipe_read, STDIN_FILENO);
            close(prev_pipe_read);
        }
        if (i < num_cmds - 1) {          /* write to the next one */
            close(pipefds[0]);
            dup2(pipefds[1], STDOUT_FILENO);
            close(pipefds[1]);
        }
        execvp(cmd->argv[0], cmd->argv);
        _exit(127);
    }

    /* the shell closes its own copies */
    if (prev_pipe_read != -1) close(prev_pipe_read);
    if (i < num_cmds - 1) {
        close(pipefds[1]);
        prev_pipe_read = pipefds[0];
    }
}
```

A lot of those lines are closing things, and they have to be there. A program reading from a pipe sees the end of its input only when every copy of the write end is closed. `fork` copies descriptors, so the shell holds a copy too. If it keeps that copy open, `sort` sits there forever, waiting for input that will never come.

One of my tests counts open descriptors through `/proc/self/fd`, so a leak shows up there before it hangs a pipeline.

## Handing over the keyboard

When you press Ctrl+C, you want the program to stop and the shell to stay. The terminal sends that signal to one process group, the one in the foreground. So I put each pipeline in a group of its own. The first process gives the group its number and the others join it with [`setpgid`](https://man7.org/linux/man-pages/man2/setpgid.2.html).

The shell then lends the terminal to that group, waits, and takes it back:

```c
int put_job_in_foreground(Job *job, bool cont) {
    tcsetpgrp(g_shell.shell_terminal, job->pgid);

    if (cont)                       /* resuming a stopped job with fg */
        kill(-job->pgid, SIGCONT);

    int status = wait_for_job(job);

    tcsetpgrp(g_shell.shell_terminal, g_shell.shell_pgid);
    return status;
}
```

The minus sign in `kill(-job->pgid, ...)` means the whole group, so every stage of the pipeline wakes up.

Both the shell and the child call `setpgid`. It looks like a mistake. After a `fork`, though, either one may run first, and the group has to exist before the terminal is handed to it.

## Keeping the signal handler small

When a background job ends, the kernel sends the shell a `SIGCHLD`. It can arrive at any moment, even halfway through a `malloc`. A handler that calls `malloc` or `printf` right then can lock up or corrupt memory, because [only some functions are safe there](https://man7.org/linux/man-pages/man7/signal-safety.7.html). So all my handler does is set a flag:

```c
static void handle_sigchld(int sig) {
    (void)sig;
    g_sigchld_flag = 1;
}
```

I collect finished processes with `waitpid` in the main loop, just before each prompt. The price is that you only hear about a finished job the next time you press Enter. (Nothing reads the flag at the moment, because the shell checks before every prompt anyway.)

## Reading /proc

Linux shows every running process as a folder of small text files. I built three commands on that: `inspect` prints a report on one process, `monitor` samples its CPU and memory until you stop it, and `ps` lists everything.

The awkward file was [`/proc/<pid>/stat`](https://man7.org/linux/man-pages/man5/proc_pid_stat.5.html). It is one line of values separated by spaces, and the second value is the program's name in brackets. The name can have spaces and brackets of its own:

```text
41829 (my process (test)) S 41800 41829 ...
```

Splitting that on spaces gives the wrong answer. I find the first `(` and the last `)`, take the name from between them, and parse only what comes after:

```c
char *open_paren  = strchr(stat_buf, '(');
char *close_paren = strrchr(stat_buf, ')');
```

For the CPU percentage, `monitor` reads the process's CPU time twice and divides the difference by the time that passed.

## Bugs I found later

In November, after I first posted this, I recorded a demo and wrote a guide to the code. That meant running the shell in ways my tests didn't, and six bugs turned up. Three of them:

- `sleep 1 | false` reported success. I was taking the exit status from whichever process finished last, when it should come from the last command on the line.
- `ls | > out.txt` crashed, because the last stage had a redirect and no command to run.
- Started directly by a terminal, the shell printed an error. It was trying to create a process group that it already led.

I've fixed all six, and the ones that can be tested without a terminal now have tests.

## What it doesn't do

There is no `;` or `&&`, no variables, no wildcards and no history. The 26 automated checks run without a terminal, so I have only tested Ctrl+Z and the hand-over of the keyboard by hand.

The code is on [GitHub](https://github.com/JeyaVardhan-L/ForgeShell), and there is a [guide](https://jeyavardhan-l.github.io/ForgeShell/) that goes through it piece by piece with interactive figures.

---

[← back to the blog](/blog/)
