**English** · [Русский](README_RU.md)

<div align="center">

<img src="assets/icon.png" alt="Nowcast" width="96">

# Nowcast

Music, profiles and custom activities for Discord

[![release](https://img.shields.io/github/v/release/playsin333/discord-nowcast?color=5865f2)](https://github.com/playsin333/discord-nowcast/releases/latest)
[![downloads](https://img.shields.io/github/downloads/playsin333/discord-nowcast/total?color=3d3c38)](https://github.com/playsin333/discord-nowcast/releases)
![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011%20%7C%20Linux-3d3c38)
[![discord](https://img.shields.io/badge/discord-server-5865f2)](https://discord.gg/udz3TTZgPD)

</div>

Nowcast shows a track, a video or your own activity in Discord. Browse the profile catalogue, save a banner and avatar, edit the text and preview your activity before you share it.

**[Download for Windows](https://app.discord-nowcast.online/)** · **[Download from GitHub](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe)** · [Portable ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) · [Linux](#linux)

[Nowcast 2.2.7](https://github.com/playsin333/discord-nowcast/releases/latest) · [Profile catalogue](https://app.discord-nowcast.online/catalog) · [Settings and diagnostics](docs/guide.md) · [Release notes](https://github.com/playsin333/discord-nowcast/releases)

## Changes in 2.2.7

Nowcast for Windows and Linux can [show the Spotify track playing on your phone](docs/guide.md#spotify-from-your-phone). Paste your personal Spotify app’s public Client ID into Nowcast. In a browser on your computer, sign in with the Spotify account you use on your phone. Keep Nowcast and the Discord desktop app running.

You can still use local players without connecting a Spotify account.

If the main site is unreachable, use [Nowcast on .online](https://app.discord-nowcast.online/install) and choose the .online route in the app. Your account works on both domains.

## What appears on your profile

- Nowcast shows the title and artist supplied by the player. Album details, artwork and a progress bar depend on the metadata available. Pausing playback clears the activity by default.
- Recognized sources include Spotify, SoundCloud, Yandex Music, Telegram, YouTube and Twitch. A local file works too if its player publishes a media session. Browser tabs can appear under the browser’s name when the site cannot be identified.
- A search button helps other people find the track. Optional synced lyrics can replace the album line. You can also set a custom Listening, Watching or Playing activity with your own text and picture.

## Requirements

| Platform | Playback source | Settings |
| --- | --- | --- |
| Windows 10 (1809+) / 11 · .NET Framework 4.8 | Windows media sessions for local playback or Spotify from your phone | Activity preview and settings in the app |
| Linux · x86-64 / ARM64 | A desktop session with D-Bus. Use MPRIS for local playback or a browser to connect Spotify from your phone | Python 3 with Tk for the window |

Run the Discord desktop client in the same user session. In Discord, open **User Settings → Activity Privacy** and enable activity sharing. The web client cannot receive local Rich Presence updates.

## Windows

1. Download [Nowcast.exe](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe) and run the installer. To use the portable build, extract the entire [ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) and open Nowcast.exe in the Nowcast folder.
2. Open the Discord desktop app. Sign in to Nowcast through your browser. Play a song, check the preview and enable sharing in Nowcast.
3. Quit Nowcast from the tray before a manual update. Check the version and [SHA-256 checksums](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt) for the same release.

Install Nowcast 2.2.7 using the files under **Assets**. The automatic **Source code** archives contain the older public 1.7.2 project. They do not include the 2.2.7 client source.

## Linux

**[Install on Arch Linux](#arch-linux)** · [Command-line options](#command-line-options)

Run `uname -m` to identify your processor. For DEB, RPM and standalone downloads, verify the [SHA-256 checksums](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt). Use the commands below to verify the PKGBUILD.

| System | x86-64 | ARM64 |
|---|---|---|
| Arch Linux / Arch Linux ARM | [PKGBUILD](https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD) | [PKGBUILD](https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD) |
| Debian / Ubuntu | [DEB · amd64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast_amd64.deb) | [DEB · arm64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast_arm64.deb) |
| Fedora / RPM | [RPM · x86_64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.x86_64.rpm) | [RPM · aarch64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.aarch64.rpm) |
| Standalone | [amd64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast-linux-amd64) | [arm64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast-linux-arm64) |

Open the DEB or RPM in your package manager. For the standalone file, enable execution in its properties. GNOME may require the AppIndicator extension for the tray icon.

Nowcast 2.2 for Linux includes a graphical window, a catalogue, three local profiles and three status slots. The window needs Python 3 with Tk. Local music detection uses MPRIS and Discord connects via local RPC. Enable arRPC in Vesktop.

### Arch Linux

The same [Nowcast 2.2.7 PKGBUILD](https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD) works on `x86_64` and `aarch64`. It downloads the official DEB for your architecture, checks its SHA-256 digest and builds the `discord-nowcast-bin` package for pacman. The **Source code** archive contains version 1.7.2.

Quit any older version from the tray. Open a terminal as a regular user and download the PKGBUILD into a separate directory.

```sh
sudo pacman -S --needed base-devel
mkdir -p ~/nowcast-2.2.7
cd ~/nowcast-2.2.7
curl -fL -o PKGBUILD https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD &&
curl -fL -o SHA256SUMS.txt https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/SHA256SUMS.txt &&
grep -E '^[0-9a-f]{64}  PKGBUILD$' SHA256SUMS.txt | sha256sum -c -
```

Continue only if the checksum matches. Review the file with `less PKGBUILD` (press `q` to quit). Run `makepkg` without `sudo` in the same directory. The `-s` flag installs missing dependencies (`ca-certificates`, `dbus`, `python`, `tk`, `xdg-utils`) and `-i` installs the resulting package.

```sh
makepkg -si
discord-nowcast --version
discord-nowcast
```

Open the Discord desktop client. In Nowcast, select **Sign in** and finish signing in through your browser. Play a track in an MPRIS player or [connect Spotify from your phone](docs/guide.md#spotify-from-your-phone). Once the track appears in Nowcast, select **Enable sharing** and review the terms.

The package includes a Russian guide at `/usr/share/doc/discord-nowcast-bin/README.ru.txt`. If the window fails to open, run `python3 -m tkinter` to check Tk. You should see a test window.

### Command-line options

These commands apply to Nowcast 2.2.7 on Linux. For a standalone download, run them from the download directory and replace `discord-nowcast` with `./discord-nowcast-linux-amd64` or `./discord-nowcast-linux-arm64`.

| Command | Action |
|---|---|
| `discord-nowcast` | Open the Nowcast window. |
| `discord-nowcast --help` | Print help in the terminal. |
| `discord-nowcast --version` | Print the installed version. |
| `discord-nowcast --route=online` | Use Nowcast via .online. Also accepts `--route=auto` and `--route=ru`. |
| `discord-nowcast --diagnostics` | Check whether Nowcast detects MPRIS players and Discord sockets. |
| `discord-nowcast --support-id` | Print the installation ID for support. |
| `discord-nowcast --background` | Start in the tray without opening the window. |
| `discord-nowcast --no-tray` | Run without a window or tray icon. Sign in and enable sharing in the window first. Press Ctrl+C to stop. |
| `discord-nowcast --share-activity` | After signing in, launch the client and consent to activity sharing and [moderation](#privacy). |
| `discord-nowcast --stop-sharing` | Disable sharing and stop new moderation submissions. |

The default settings file is `~/.config/discord-nowcast/config.json`. Select **Network** in the Nowcast window to check the connection to the service.

## Privacy

On Windows and Linux, signing in and enabling sharing are separate steps. Moderators can see custom status text, the chosen app name, artwork and links. For music, moderators receive uploaded artwork only. Song titles, artists and automatic game and app details stay out of moderation requests. A single artwork entry per user lasts up to six hours across tracks. The service uses your account and installation ID for moderation. Drafts stay on your device.

When you opt into sharing under the new Windows notice, the service owner can review the item that led to a restriction for up to 30 days. This is the selected status with its artwork, text, saved timer settings and links, or the uploaded music artwork alone. Existing sharing permissions retain the original six-hour limit. Public profile statuses removed by a moderator are available to the owner for up to 30 days after removal.

The open-source client sends activity to the local Discord client. Optional lyrics and cover lookups send track details to LRCLIB and iTunes respectively. Player artwork uploaded to the Nowcast image service expires one hour after its last upload. Manually selected pictures expire after six hours and include your Discord username for moderation. Images can be renewed while in use.

## Development

The Windows client is written in C# and uses the .NET Framework 4.8 compiler. From the repository root, run these commands in Windows PowerShell.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File build.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File tests/run.ps1
```

For the Linux client, use Go 1.22 or later. Run the tests on Linux with a D-Bus session and a C compiler for the race detector.

```sh
cd linux
go build -o discord-nowcast .
go vet ./...
LANG=C.UTF-8 dbus-run-session -- go test -race -count=1 ./...
```

[Windows (C#)](src/) · [Linux (Go)](linux/) · [Image service and operations](server/vps/README.md) · [CI checks](.github/workflows/check.yml)

## Help and feedback

For setup questions, use [GitHub Discussions](https://github.com/playsin333/discord-nowcast/discussions) or the Russian-speaking [Discord](https://discord.gg/udz3TTZgPD). If something breaks, [report a bug](https://github.com/playsin333/discord-nowcast/issues/new?template=bug.yml). For a missing or misidentified source, use the [player report](https://github.com/playsin333/discord-nowcast/issues/new?template=player.yml).

## License

MIT through 1.5.x. From 1.6.0 onward, using Nowcast to create other software is prohibited without written permission from playsin333. [Full terms](LICENSE)
