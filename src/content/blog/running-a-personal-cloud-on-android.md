---
title: "Turning a broken Android tablet into a home server"
summary: "How a Galaxy Tab with a broken screen became a small private cloud for my files and notes, and what I did to keep them safe."
date: 2026-09-18
tags: ["Infrastructure"]
hook: "Old tablet, new cloud"
pictureAlt: "Pixel art of a laptop on the grass under a tree, with clouds in the sky and on its screen"
---

I had a Galaxy Tab S6 Lite with a broken screen. The battery, the Wi-Fi and the processor were all fine, so I turned it into a server. It is called Batcave Cloud, and it keeps my files, notes, ideas, photos and projects on my home network.

## Why a tablet works

It has eight cores, 4 GB of memory and 64 GB of storage, and it makes no noise because there is no fan. The 7,040 mAh battery keeps it running through short power cuts. Since it is always plugged in, I use Samsung's Protect Battery setting, which stops charging at 85%.

I didn't have to root it. An app called Termux gives you a Linux command line on top of Android 13, and I manage the tablet from my computer over SSH.

Android likes to put apps to sleep, which is bad for a server. Two things keep it awake:

1. Battery optimisation is turned off for Termux in the Android settings.
2. I run `termux-wake-lock` before starting the server.

The code sits in Termux's private storage and my files sit in the tablet's shared storage. Git only ever sees the code, so it can't pick up a personal photo by accident.

## What runs on it

The server is written in Python with Flask. Notes, ideas and projects are in a SQLite database, and files are ordinary files in ordinary folders. The pages are built on the server.

There are ready-made clouds like Nextcloud. They hide how a server works, and that was the part I wanted to learn.

## Staying inside the folder

A file manager on the web takes paths from the browser, and someone could send `../../etc/passwd` to try to climb out of the storage folder. Every path goes through one function first:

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

`resolve()` works out where a path really ends up, after following every `..` and every link. The check comes after that. Looking for `..` in the text of the path would miss a link inside the folder that points somewhere else.

## Uploads that don't overwrite

A new file is opened in Python's `xb` mode, which fails if the name is already taken. Checking and creating happen in one step, so two uploads that arrive together can't overwrite each other. If an upload breaks off halfway, the partial file is deleted.

Photos get one more check. The server opens the image and compares what is inside with the file extension, and it rejects images built to fill up the memory.

## Logging in

There is one user and one password, and only a salted hash of the password is stored. The server won't start until I have set the password and a secret key, so there is never a default one to forget about.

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

I put it there so that a new page is protected even if I forget about it.

## What it can't do yet

It uses plain HTTP and doesn't limit login attempts, so it stays on my home network and is never opened to the internet. Backups are still done by hand. Those come next, and safe access from outside comes after that.

It has 65 automated tests. They run in temporary folders, so they never touch my real files.

The code and the setup steps are on [GitHub](https://github.com/JeyaVardhan-L/Batcave_Cloud).

---

[← back to the blog](/blog/)
