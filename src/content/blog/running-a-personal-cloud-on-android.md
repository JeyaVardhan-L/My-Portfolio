---
title: "Turning a broken Android tablet into a home server"
summary: "How a Galaxy Tab with a broken screen became a small private cloud for my files and notes, and what I did to keep them safe."
date: 2026-08-15
tags: ["Infrastructure"]
hook: "Old tablet, new cloud"
pictureAlt: "Pixel art of a laptop on the grass under a tree, with clouds in the sky and on its screen"
---

I had a Galaxy Tab S6 Lite with a broken screen. The battery, the Wi-Fi and the processor were all fine, so I turned it into a server. I call it Batcave Cloud, and it keeps my files, notes, ideas, photos and projects on my home network.

## Why a tablet works

It has eight cores, 4 GB of memory and 64 GB of storage, and with no fan it makes no noise. The 7,040 mAh battery keeps it running through short power cuts. Since it is always plugged in, I use Samsung's Protect Battery setting, which stops charging at 85%.

I didn't have to root it. [Termux](https://termux.dev/) gives me a Linux command line on top of Android 13, and I manage the tablet from my computer over SSH.

Android likes to put apps to sleep, which is bad for a server. I do two things to keep it awake:

1. I turn off battery optimisation for Termux in the Android settings.
2. I run `termux-wake-lock` before starting the server.

I keep the code in Termux's private storage and my files in the tablet's shared storage. Git only ever sees the code, so it can't pick up a personal photo by accident.

## What runs on it

The server is Python with [Flask](https://flask.palletsprojects.com/). Notes, ideas and projects live in a SQLite database, files are ordinary files in ordinary folders, and the pages are built on the server.

<figure class="fg">
<svg viewBox="0 0 400 300" role="img" aria-label="A request from my computer reaches Flask on the tablet, is checked for login and token, and then goes to the files or to the SQLite database">
<g class="fg-box"><rect x="100" y="4" width="200" height="42"/><rect x="60" y="92" width="280" height="50"/><rect x="8" y="188" width="180" height="42"/><rect x="212" y="188" width="180" height="50"/><rect x="8" y="258" width="180" height="38"/></g>
<g text-anchor="middle" class="fg-h"><text x="200" y="30">My computer</text><text x="200" y="113">Flask on the tablet</text><text x="98" y="214">resolve_path()</text><text x="302" y="209">SQLite</text><text x="98" y="282">Files</text></g>
<g text-anchor="middle" class="fg-m"><text x="200" y="132">checks login and form token</text><text x="302" y="228">notes, ideas, projects</text></g>
<path class="fg-ln" d="M200 46V86M200 142V164H98V182M200 164H302V182M98 230V252"/>
<path class="fg-dot" d="M195 84l5 8 5-8zM93 180l5 8 5-8zM297 180l5 8 5-8zM93 250l5 8 5-8z"/>
<text class="fg-m" x="212" y="72">home Wi-Fi</text>
</svg>
<figcaption>Where a request goes. It never leaves my home network.</figcaption>
</figure>

There are ready-made clouds like Nextcloud. They hide how a server works, and that was the part I wanted to learn.

## Staying inside the folder

A file manager on the web takes paths from the browser, so someone could send `../../etc/passwd` and try to climb out of the storage folder. I send every path through one function first:

```python
def resolve_path(root: Path, relative_path: str, *, allow_root: bool = True) -> Path:
    relative_path = relative_path.strip().strip("/")
    root_resolved = root.resolve()
    candidate = (root / relative_path).resolve()
    try:
        candidate.relative_to(root_resolved)
    except ValueError as error:
        raise InvalidPathError("Invalid path.") from error
    if not allow_root and candidate == root_resolved:
        raise InvalidPathError("The Files root cannot be modified.")
    return candidate
```

[`resolve()`](https://docs.python.org/3/library/pathlib.html#pathlib.Path.resolve) works out where a path really ends up, after following every `..` and every link, and the check comes after that. Looking for `..` in the text of the path would miss a link inside the folder that points somewhere else.

## Uploads that don't overwrite

I open a new file in Python's [`xb` mode](https://docs.python.org/3/library/functions.html#open), which fails if the name is already taken. Checking and creating happen in one step, so two uploads that arrive together can't overwrite each other. If an upload breaks off halfway, the partial file is deleted.

Photos get one more check. The server opens the image and compares what is inside with the file extension, and it rejects images built to fill up the memory.

## Logging in

There is one user and one password, and I store only a salted hash of it. The server won't start until I have set the password and a secret key, so there is never a default one to forget about.

Every form carries a random token, and a change without the right token is refused. That stops another website from sending requests in my name. Both checks sit in one place and run before every request:

```python
@app.before_request
def require_login_and_csrf():
    allowed_endpoints = {"static", "login"}
    if request.endpoint not in allowed_endpoints and not session.get("authenticated"):
        return redirect(url_for("login", next=request.path))
    if request.method == "POST" and not valid_csrf_token(request.form.get("csrf_token")):
        abort(400, "Your form expired or has an invalid security token.")
```

I put them there so that a new page is protected even if I forget about it.

## What it can't do yet

It uses plain HTTP and doesn't limit login attempts, so it stays on my home network and is never opened to the internet. I still do backups by hand. Those come next, and safe access from outside comes after that.

It has 65 automated tests. They run in temporary folders, so they never touch my real files.

The code and the setup steps are on [GitHub](https://github.com/JeyaVardhan-L/Batcave_Cloud).

---

[← back to the blog](/blog/)
