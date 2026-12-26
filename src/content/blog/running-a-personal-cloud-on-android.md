---
title: "Repurposing an Android Tablet into an Always-On Private Cloud Server"
summary: "Architecting Batcave Cloud: transforming an idle Samsung Galaxy Tab S6 Lite into a silent Linux personal server running Python, Flask, and SQLite in Termux with session security, CSRF defense, and filesystem path sandboxing."
date: 2026-09-18
tags: ["Infrastructure"]
hook: "Old tablet, new cloud"
pictureAlt: "Pixel art of a laptop on the grass under a tree, with clouds in the sky and on its screen"
---

Smartphones and tablets with damaged screens or discontinued vendor updates frequently end up discarded. Yet under the glass, these devices contain capable multi-core 64-bit ARM processors, generous LPDDR4 memory, dedicated power management integrated circuits (PMICs), and built-in battery uninterruptible power supplies (UPS).

When my screen-damaged Samsung Galaxy Tab S6 Lite (SM-P615) was retired from handheld use, I transformed it into **Batcave_Cloud**—an always-on, self-hosted private personal cloud server operating across my local network.

Here is the architectural breakdown of the software stack, defensive security controls, and hardware deployment model.

---

## 1. The Hardware Deployment Node

Single-board computers (like the Raspberry Pi) are popular for home servers, but a repurposed Android tablet offers distinct hardware characteristics:

- **SoC & Compute**: Samsung Exynos 9611 (octa-core 64-bit ARM: 4x Cortex-A73 @ 2.3GHz + 4x Cortex-A53 @ 1.7GHz).
- **RAM**: 4GB LPDDR4x memory.
- **Built-in Power Buffer**: An integrated 7,040 mAh lithium-polymer battery serves as a natural uninterrupted power supply (UPS) during momentary power outages.
- **Cooling**: 100% silent passive thermal dissipation without mechanical fans.
- **Environment**: Android 13 with **Termux** (proot-free native Linux userland) and an OpenSSH daemon for remote management over local Wi-Fi.

To preserve battery health during continuous wall-power connection, Samsung's built-in **"Protect Battery"** feature caps maximum charging at 85% capacity, reducing high-voltage electrolyte stress.

---

## 2. Minimalist Software Architecture: Batcave v0.5.1

Rather than deploying heavyweight enterprise container bundles (such as Nextcloud, which can consume upwards of 1GB of memory on idle), Batcave_Cloud was engineered from first principles:

```
server/
├── app.py         # Application Factory & Configuration
├── auth.py        # Session Authentication & CSRF Protection
├── config.py      # Environment Loading & Storage Paths
├── database.py    # SQLite Schema & Migration Management
├── routes.py      # Clean Blueprint HTTP Controllers
└── storage.py     # Filesystem Sandboxing & Atomic File I/O
```

- **Runtime**: Python 3 running a modular Flask application factory.
- **Database**: SQLite 3 with clean relational schemas for metadata, notes, and task ideas.
- **Frontend**: Clean server-rendered HTML5 templates, responsive CSS, and minimal vanilla JavaScript without framework overhead.
- **Footprint**: Minimal memory consumption, leaving ample system RAM for disk caching.

---

## 3. Filesystem Sandboxing & Path Traversal Prevention

When developing a web-based file management interface, preventing directory traversal attacks (`../`) is a critical security requirement. A malicious or malformed request containing `../../etc/` or relative path escapes could compromise the host userland.

In `server/storage.py`, Batcave_Cloud enforces canonical filesystem boundaries using Python's `pathlib.Path`:

```python
class InvalidPathError(ValueError):
    pass

def resolve_path(root: Path, relative_path: str, *, allow_root: bool = True) -> Path:
    """
    Resolves a relative path and verifies it resides strictly within the storage root.
    Raises InvalidPathError if a path traversal attempt is detected.
    """
    relative_path = relative_path.strip().strip("/")
    root_resolved = root.resolve()
    candidate = (root / relative_path).resolve()

    try:
        # candidate must be a subpath of root_resolved
        candidate.relative_to(root_resolved)
    except ValueError as error:
        raise InvalidPathError("Invalid path.") from error

    if not allow_root and candidate == root_resolved:
        raise InvalidPathError("The Files root cannot be modified.")

    return candidate
```

By resolving symlinks and calling `candidate.relative_to(root_resolved)`, any attempt to escape the designated storage directory throws an explicit `InvalidPathError` before filesystem I/O occurs.

Additionally:
- Uploaded filenames are sanitized through `werkzeug.utils.secure_filename`.
- Disk capacity is monitored dynamically via `shutil.disk_usage(root)`.
- Uploads use exclusive write modes (`save_new_upload`) to prevent accidental overwrites.

---

## 4. Authentication & CSRF Defense

To secure the single-user workspace against unauthorized local network access and cross-site request forgery:

1. **Password Verification**: Authentication relies on Werkzeug's cryptographic password hashing (`check_password_hash`), protecting user credentials.
2. **Session Gatekeeper**: Sensitive view functions are protected by a `@login_required` decorator that validates the authenticated session state.
3. **Per-Session CSRF Tokens**: All mutating state requests (POST actions for file uploads, deletions, and note creation) are guarded by `@csrf_protect` in `server/auth.py`:

```python
import secrets

def csrf_token() -> str:
    token = session.get("csrf_token")
    if token is None:
        token = secrets.token_urlsafe(32)
        session["csrf_token"] = token
    return token

def valid_csrf_token(token: str | None) -> bool:
    expected = session.get("csrf_token")
    return bool(token and expected and secrets.compare_digest(token, expected))
```

Using `secrets.compare_digest` provides constant-time token comparison, preventing timing side-channel vulnerabilities.

---

## 5. Verification & Test Suite

The reliability of Batcave_Cloud is backed by an automated test suite. The repository contains **65 passing automated tests across 6 test modules** executing via `pytest`:

```
tests/
├── test_foundation.py        # Config, Auth & Database Fixtures
├── test_files_v03.py         # Path Traversal & Atomic Uploads
├── test_notes_v041.py        # Notes CRUD & Search Indexes
├── test_ideas_v042.py        # Project Ideas Engine
├── test_projects_v043.py     # Workspace Organization
└── test_dashboard_v051.py    # Metric Aggregation & Health Checks
```

Building Batcave_Cloud demonstrated that thoughtful, minimalist software architecture can transform retired consumer hardware into a private, inspectable, and secure self-hosted personal server.

All application code, blueprints, and test suites are openly available on GitHub.

[← back to the blog](/blog/)
