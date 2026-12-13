---
title: MCSM-Auto-Deployer User Guide
tags:
  - opensource
  - rust
  - minecraft
  - deployment
createTime: 2026/12/13 00:00:00
permalink: /en/opensource/mcsm-auto-deployer/
---

# MCSM-Auto-Deployer User Guide

**MCSM-Auto-Deployer** is an **automatic deployment tool** for the Minecraft ecosystem: it checks GitHub Releases, Modrinth, CurseForge and SpigotMC for updates on a schedule, downloads and verifies the files, then delivers them straight into your instance directory through **MCSManager's two-step upload protocol** and restarts the instance when needed.

It turns the repeated routine of "spot a new core, plugin or mod release → download it by hand → open the panel → upload → restart" into an **update channel** whose progress you can follow at any time.

- Repository: [Sparkpixel-MC/MCSM-Auto-Deployer](https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer)
- Current version: 1.2.0
- License: MIT

:::tip
Why automate deployment? Updating by hand is tedious and error-prone: security fixes get missed, the wrong file gets uploaded, the restart is forgotten. Automation gives you a **fixed checking rhythm, verified file integrity and restarts consolidated into a single time window**, which is especially useful for community servers running several instances.
:::

## Interface Overview

The console is a single-page app embedded in the binary, with light and dark appearances that follow the operating system. The deployment overview sits at the top, one update channel card per task in the middle, and a collapsible live log at the bottom.

![Console overview (light)](/images/mcsm-auto-deployer/overview-light.png)

![Console overview (dark)](/images/mcsm-auto-deployer/overview-dark.png)

- **Deployment overview**: updatable channels, tasks currently running, remaining GitHub quota and the countdown to the next automatic check.
- **Update channels**: each card represents one task, showing its source, target instance, current → latest version, deployment progress and available actions.
- **Live log**: pushed over SSE, so refreshing the page or closing the browser never interrupts a running deployment.

## How It Works

### Update Channels

Each task is an independent **update channel**. The scheduler polls the source every `poll_interval_secs`; when a new version appears, it downloads, verifies, cleans, uploads and restarts in sequence:

```mermaid
flowchart TB
    SRC["Source<br/>GitHub Releases · Modrinth<br/>CurseForge · SpigotMC"] --> POLL["Scheduled poll / check now<br/>compare latest and deployed versions"]
    POLL -->|new version| DL["Download the asset<br/>streamed · SHA-256 computed on the fly"]
    POLL -->|up to date| WAIT["wait for the next check"]
    DL --> VF{"SHA-256 OK?"}
    VF -->|no| ERR["mark as failed · record the error"]
    VF -->|yes| CL["(optional) remove old files from the directory"]
    CL --> PASS["request a one-time upload token from the panel"]
    PASS --> UP["stream the file bytes to the Daemon<br/>bypassing the panel"]
    UP --> MV["file target: rename to the final name"]
    MV --> RS["restart the instance<br/>or schedule a unified restart"]
    RS --> OK["record the deployed version"]
```

### The MCSM Two-Step Upload

MCSManager splits a file upload into two steps: the panel only issues a **one-time token**, and the program sends the actual file bytes directly to the Daemon on the node. The panel API Key is only ever sent to the panel and never travels with the file.

```mermaid
sequenceDiagram
    participant D as MCSM-Auto-Deployer
    participant P as MCSM panel
    participant N as MCSM Daemon
    D->>P: POST /api/files/upload (target dir, node, instance)
    P-->>D: one-time password and Daemon address
    D->>N: POST /upload/{password} (multipart file bytes)
    N-->>D: upload result
    D->>P: PUT /api/files/move (rename file targets)
    D->>P: restart the instance, or schedule a unified restart
```

### Two Kinds of Target Path

| `mcsm_target_path` | Meaning | Result |
| --- | --- | --- |
| `/server.jar` | file target | the asset is renamed to `/server.jar` after upload |
| `/plugins/`, `/mods/` | directory target | the asset keeps its original file name inside the directory |

## Highlights

- **Multiple sources**: GitHub Releases, Modrinth, CurseForge and SpigotMC (through the Spiget community API); each task picks its own platform.
- **Integrity checks**: SHA-256 is computed while the download streams in; when a GitHub Release publishes a `digest`, it is cross-checked as well.
- **Lower API usage**: GitHub requests are conditional on ETag, so an unchanged release costs no Rate Limit.
- **More reliable uploads**: the tool waits and retries when the panel reports an operation cooldown, and re-requests a token and re-uploads on Daemon 408/429/5xx responses.
- **Large files over URL**: once a file reaches `url_download_threshold_mb`, the Daemon downloads it from the source's public URL instead, falling back to a direct upload if that fails.
- **Old versions cleaned up first**: old files can be removed by a regular expression matched against their **remote file names**, even when they were renamed by hand.
- **Batch deployment with unified restarts**: update several tasks in one go, then restart each affected instance exactly once at a time you choose.
- **Visible progress**: every task has a "process" view showing the status, duration and retry count of each step.
- **Single sign-on**: OAuth 2.0 / OIDC with no local accounts; access is controlled by `authuser.json`.
- **Single binary**: the whole front end is embedded in the executable, with no need for Node.js, a database or third-party CDNs.

## Requirements and Installation

You need a machine that can reach both the **MCSManager panel port** (default `23333`) and the **Daemon port** (default `24444`).

### Option 1: Download the prebuilt binary (recommended)

Download `mcsm-auto-deployer-linux-x86_64` and `SHA256SUMS` from the [Releases page](https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/releases). It is a static binary that does not depend on glibc and runs on any Linux x86_64 machine:

```bash
sha256sum -c SHA256SUMS
chmod +x mcsm-auto-deployer-linux-x86_64
```

### Option 2: Build from source

Requires Rust 1.80 or later:

```bash
git clone https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer.git
cd MCSM-Auto-Deployer
cargo build --release
```

:::warning
On Windows, a plain `cargo build` compiles the C code of the `ring` dependency with MSVC's `cl.exe`. If you hit a `c1.dll ... D8050` error, use the bundled `scripts\run-windows.cmd` instead; it sidesteps MSVC through Zig and the GNU target.
:::

## Getting Started

### 1. Prepare MCSManager

1. Generate an **API Key** in the panel's user settings.
2. Note the node UUID (Daemon ID) and the instance UUID.
3. Make sure the machine running this tool can reach both the panel and Daemon ports.

### 2. Write the configuration

Copy the example configuration and fill in the panel address, API Key and the node and instance of each task:

```bash
cp config.toml config.local.toml
chmod 600 config.local.toml
```

```toml
[server]
bind = "127.0.0.1:8080"          # listen address
poll_interval_secs = 600         # polling interval, 30 seconds minimum

[mcsm]
base_url = "http://127.0.0.1:23333"
api_key = "YOUR_MCSM_API_KEY"

[[tasks]]
name = "Lophine server core"
source_type = "github"
source = "LophineLabs/Lophine"
asset_regex = '^lophine-.*\.jar$'
mcsm_daemon_id = "YOUR_DAEMON_UUID"
mcsm_instance_uuid = "YOUR_INSTANCE_UUID"
mcsm_target_path = "/server.jar"
restart = true
```

### 3. Start

```bash
./mcsm-auto-deployer-linux-x86_64 --config config.local.toml
```

Open `http://127.0.0.1:8080` in a browser. The first global check runs 4 seconds after start-up, and polling then follows the configured interval.

### 4. Manage tasks in the browser

Click **New task** to the right of the "Update channels" heading to add or edit tasks without touching the TOML file:

![Creating a task](/images/mcsm-auto-deployer/task-dialog.png)

- **Source platform**: GitHub / Modrinth / CurseForge / SpigotMC; the expected format of the source identifier is shown for the selected platform.
- **Task type**: core / plugin / mod / other; "auto" infers the type from the target path.
- **Target path**: a trailing `/` means a directory, anything else is a file path.
- **Cleanup**: available for directory targets only; a regular expression can be supplied to match old file names on the server.

## The Web Console

### Deployment Process

The process button on each card opens a timeline that shows the status and duration of every step: check, download, verify, token, upload, rename and restart:

![Deployment process](/images/mcsm-auto-deployer/process-dialog.png)

### Batch Deployment and Unified Restarts

Tasks in a batch run **one after another**, and instances are not restarted individually in between. Once everything finishes, the tool registers one restart plan per affected instance and executes it once at the chosen time:

![Batch deployment](/images/mcsm-auto-deployer/batch-dialog.png)

Only one pending plan is kept per instance at a time, so duplicate registrations are merged; a plan scheduled earlier than the moment the tasks finish is postponed. Plans are persisted and survive a restart of the tool.

### Settings

The polling interval, MCSM credentials, GitHub Token, CurseForge API Key and more can all be changed in the settings sheet. Changes take effect immediately and are written back to `config.toml`:

![Settings](/images/mcsm-auto-deployer/settings-dialog.png)

:::tip
Saved secrets are **never sent to the browser**. Leaving a secret field empty keeps its current value.
:::

## Configuration Reference

| Field | Description |
| --- | --- |
| `server.poll_interval_secs` | polling interval, 30–86400 seconds |
| `mcsm.base_url` / `mcsm.api_key` | panel address and API Key |
| `mcsm.restart_mode` | `restart` (direct restart) or `stop_then_open` (stop → wait → start) |
| `mcsm.api_min_interval_ms` | minimum gap between panel API calls, 800 by default |
| `mcsm.api_retry_attempts` | retries on cooldowns and Daemon 5xx responses, 1–10 |
| `mcsm.url_download_threshold_mb` | file size at which the Daemon downloads from the URL instead; `0` disables it |
| `mcsm.cleanup_max_files` | maximum number of files removed per cleanup |
| `github.token` | optional; raises the GitHub API quota |
| `providers.curseforge_api_key` | required for CurseForge sources |

Common fields of each `[[tasks]]` entry:

| Field | Description |
| --- | --- |
| `source_type` / `source` | source platform and identifier: `owner/repo`, a Modrinth project slug, a numeric CurseForge project ID or a Spigot resource ID |
| `asset_regex` | regular expression matched against the **asset file name**; required for GitHub, optional for Modrinth / CurseForge, ignored for Spigot |
| `game_versions` / `loaders` | version and loader filters for Modrinth / CurseForge; empty means no filtering |
| `mcsm_target_path` | target path inside the instance, either a directory or a file |
| `restart` | whether to restart the instance after deployment |
| `cleanup_old` / `cleanup_regex` | remove old files from the directory before uploading, and the rule that matches them |

## HTTP API

Every `/api/*` route requires a valid signed-in session, and write requests must also carry a CSRF token.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | health check |
| GET | `/api/status` | system information and the runtime state of every task |
| GET / POST | `/api/config` | read the configuration / hot-reload it and write it back to TOML |
| POST | `/api/check-all` | check every task |
| POST | `/api/batch/update` | batch deployment; requires `task_ids` and `restart_at` |
| GET / POST / DELETE | `/api/restarts` | list, register or cancel unified restart plans |
| POST | `/api/tasks/{id}/check` | check a single task now |
| POST | `/api/tasks/{id}/update` | deploy a single task now |
| GET | `/api/logs/stream` | SSE log stream |

Long-running endpoints return "accepted" immediately; the actual progress is observed through the status endpoint or SSE, so closing the browser never cancels a deployment.

## Single Sign-On and Access Control

There are no local accounts, password forms or sign-up pages. Authentication is delegated entirely to an external OAuth 2.0 / OIDC provider.

1. Fill in `authorize_url`, `token_url`, `userinfo_url`, `client_id`, `client_secret` and `redirect_uri` under `[sso]` in `config.toml`, and set `enabled` to `true`.
2. Create `authuser.json` **next to the configuration file** listing the users who may sign in:

```json
{
  "users": [
    "user-sub-1",
    { "sub": "user-sub-2", "name": "Viewer", "role": "viewer" }
  ]
}
```

- `sub` must match the value returned by UserInfo exactly, and is case-sensitive.
- Users with the `viewer` role are read-only: they cannot change settings, deploy or restart. Everyone else may write by default.
- If the file is missing, invalid or contains no valid `sub`, every user is denied; there is no fallback that lets requests through.
- The file is re-read on every request, so changes apply without a restart.

## Security Recommendations

- In production, enable SSO, listen on `127.0.0.1` only, expose the console through Nginx or Caddy, and restrict the port with a firewall.
- Keep the real configuration in `config.local.toml` (already ignored by `.gitignore`) with `chmod 600`; never commit `authuser.json` either.
- Use a **least-privilege** MCSM API Key that only covers the files and instances it needs to touch.
- Behind an Nginx reverse proxy, buffering must be disabled for `/api/logs/stream`, otherwise the live log is delayed:

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 3600s;
}
```

## Known Limitations

- Only the first matching asset of a release is taken; installing several files at once is not supported.
- Cleanup happens **before** the new version is uploaded: if the upload then fails, the old files are not restored. Validate your cleanup pattern on a test instance first.
- File targets are overwritten in place, with no rollback or backup, so back up important instances regularly.
- CurseForge files whose author has disabled third-party distribution cannot be downloaded automatically.
- Only files hosted on SpigotMC itself are guaranteed to download; externally hosted resources produce a clear error.
- The polling interval cannot go below 30 seconds.

## FAQ

**Q: A task shows "error" and the log says the operation is cooling down.**
That is rate limiting on the MCSManager panel for file operations. The tool parses the remaining wait and retries automatically; the number of attempts can be changed in settings under "cooldown / upload retries".

**Q: The upload fails with `piece at ... failed on all targets`.**
This is a 502 from the Daemon. The tool backs off, requests a fresh upload token and uploads again; if it keeps failing, check that the machine can reach the Daemon port (default `24444`).

**Q: The live log does not scroll.**
If you are behind a reverse proxy, make sure buffering is disabled for the log stream and the read timeout is raised; see the Nginx snippet above.

**Q: Do I need to restart after changing the configuration?**
Changes made through the settings sheet or `POST /api/config` take effect immediately. Only `server.bind` (the listen address) and the `[sso]` section require restarting the process.

**Q: Running out of GitHub quota?**
Add a GitHub Token in the settings sheet and increase the polling interval. Conditional ETag requests are already used, so unchanged releases are not parsed again.

## Contributing

Open an [Issue](https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/issues) to report a problem (please include the task configuration, the relevant logs and the steps to reproduce it), or join in with a Pull Request.

- Repository: <https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer>
- Issues: <https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/issues>
- Releases: <https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/releases>
