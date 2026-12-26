---
title: "Writing a Unix shell in C: pipes, job control and /proc"
summary: "What I learned from writing ForgeShell: how a shell starts programs, joins them with pipes, hands over the keyboard and reads live process data."
date: 2026-09-20
tags: ["Systems"]
hook: "What a shell does with a pipe"
pictureAlt: "An open window in a wooden house, with clouds and trees outside"
figure: pipe
---

ForgeShell is a Unix shell I wrote in C for Linux. I wanted to know how the operating system starts programs, joins them together and stops them, and a shell has to do all of that.

It runs pipelines, redirections and background jobs. It also has three commands that read live process data straight from `/proc`. This post goes through the parts that do most of the work.

## Starting a program

Unix starts a program in two steps. `fork` makes a copy of the shell, and `execvp` replaces that copy with the program you asked for. The shell waits for it to finish.

```c
pid_t pid = fork();
if (pid == 0) {
    execvp(argv[0], argv);   /* only returns if it failed */
    _exit(127);
}

int status;
waitpid(pid, &status, WUNTRACED);
```

The real version does a little more on each side of this. First it checks whether the command is built in. `cd` has to run inside the shell, because a child process that changes directory only changes its own.

Then, before `execvp`, the child puts its signals back to normal. The shell ignores Ctrl+C and Ctrl+Z so that they don't stop the shell itself, and a program started from it would inherit that and ignore them too.

Exit codes follow Bash: 127 when a command isn't found, 126 when it can't run, and 128 plus the signal number when a signal kills it.

## Joining programs with pipes

Take a line like this one:

```bash
cat /proc/cpuinfo | grep "model name" | sort -u
```

That is three programs and two pipes. A pipe is a pair of file descriptors, one to write into and one to read from. ForgeShell makes the pipes one at a time as it moves along the line, and carries the read end of the last one forward. Here is the loop, with the error checks and job control taken out:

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

A lot of that code is closing things, and it has to be there. A program reading from a pipe sees the end of its input only when every copy of the write end is closed. `fork` copies descriptors, so the shell holds a copy too. If it keeps that copy open, `sort` waits forever for input that will never come.

One of the tests counts open descriptors through `/proc/self/fd`, so a leak shows up there before it hangs a pipeline.

## Handing over the keyboard

Ctrl+C should stop the program and leave the shell running. The terminal sends that signal to one process group, whichever is in the foreground, so ForgeShell puts each pipeline in a group of its own. The first process gives the group its number and the others join it with `setpgid`.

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

Both the shell and the child call `setpgid`. It looks like a mistake, but after a `fork` either one may run first, and the group has to exist before the terminal is handed to it.

## Keeping the signal handler small

When a background job ends, the kernel sends the shell a `SIGCHLD`. It can arrive at any moment, even halfway through a `malloc`. If the handler then calls `malloc` or `printf` itself, it can lock up or corrupt memory. So the handler in ForgeShell sets a flag and returns:

```c
static void handle_sigchld(int sig) {
    (void)sig;
    g_sigchld_flag = 1;
}
```

Collecting finished processes with `waitpid` happens in the main loop, just before each prompt. The price is that you only hear about a finished job the next time you press Enter. (Nothing reads the flag at the moment, because the shell checks before every prompt anyway.)

## Reading /proc

Linux shows every running process as a folder of small text files. `inspect` prints a report on one process, `monitor` samples its CPU and memory until you stop it, and `ps` lists everything.

The awkward file is `/proc/<pid>/stat`. It is one line of values separated by spaces, and the second value is the program's name in brackets. The name can have spaces and brackets of its own:

```text
41829 (my process (test)) S 41800 41829 ...
```

Splitting that on spaces gives the wrong answer. ForgeShell finds the first `(` and the last `)`, takes the name from between them, and parses only what comes after:

```c
char *open_paren  = strchr(stat_buf, '(');
char *close_paren = strrchr(stat_buf, ')');
```

`monitor` gets the CPU percentage by reading the process's CPU time twice and dividing the difference by the time that passed.

## Bugs I found later

In November, after this post first went up, I recorded a demo and wrote a guide to the code. That meant running the shell in ways the tests didn't, and six bugs turned up. These are three of them:

- `sleep 1 | false` reported success. The exit status came from whichever process finished last, when it should come from the last command on the line.
- `ls | > out.txt` crashed, because the last stage had a redirect and no command to run.
- Started directly by a terminal, the shell printed an error. It was trying to create a process group that it already led.

All six are fixed, and the ones that can be tested without a terminal now have tests.

## What it doesn't do

There is no `;` or `&&`, no variables, no wildcards and no history. The 26 automated checks run without a terminal, so Ctrl+Z and the hand-over of the keyboard are only tested by hand.

The code is on [GitHub](https://github.com/JeyaVardhan-L/ForgeShell), and there is a [guide](https://jeyavardhan-l.github.io/ForgeShell/) that explains it piece by piece with interactive figures.

---

[← back to the blog](/blog/)
