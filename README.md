**English** · [Русский](README_RU.md)

<div align="center">

<img src="assets/icon.png" alt="Nowcast" width="96">

# Nowcast

Discord Rich Presence for desktop media players

[![release](https://img.shields.io/github/v/release/playsin333/discord-nowcast?color=5865f2)](https://github.com/playsin333/discord-nowcast/releases/latest)
[![downloads](https://img.shields.io/github/downloads/playsin333/discord-nowcast/total?color=3d3c38)](https://github.com/playsin333/discord-nowcast/releases)
![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011%20%7C%20Linux-3d3c38)
[![discord](https://img.shields.io/badge/discord-server-5865f2)](https://discord.gg/udz3TTZgPD)

</div>

Nowcast reads playback information from your desktop and shows it on your Discord profile. A track in AIMP can show its title, artist and album cover. A YouTube video can appear as a Watching activity. You can choose which players to share and hide your activity for an hour from the tray.

**[Download for Windows](https://discord-nowcast.ru/)** · **[Download from GitHub](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe)** · [Portable ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) · [Linux](#linux)

The website may have a newer build. [GitHub releases](https://github.com/playsin333/discord-nowcast/releases/latest) · [Settings and diagnostics](docs/guide.md) · [Release notes](CHANGELOG.md)

## What appears on your profile

- Nowcast shows the title and artist supplied by the player. Album details, artwork and a progress bar depend on the metadata available. Pausing playback clears the activity by default.
- Recognized sources include Spotify, SoundCloud, Yandex Music, Telegram, YouTube and Twitch. A local file works too if its player publishes a media session. Browser tabs can appear under the browser’s name when the site cannot be identified.
- A search button helps other people find the track. Optional synced lyrics can replace the album line. You can also set a custom Listening, Watching or Playing activity with your own text and picture.

## Requirements

| Platform | Playback source | Settings |
| --- | --- | --- |
| Windows 10 (1809+) / 11 · .NET Framework 4.8 | A player or browser that reports a Windows media session | Settings and activity preview in the tray menu |
| Linux · x86-64 / ARM64 | A desktop session with D-Bus and an MPRIS player | Settings are available from the tray menu |

Run the Discord desktop client in the same user session. In Discord, open **User Settings → Activity Privacy** and enable activity sharing. The web client cannot receive local Rich Presence updates. Nowcast uses Russian on Russian-language systems and English elsewhere.

## Windows

1. Download [Nowcast.exe](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe) and run the installer. To use the portable build, extract the entire [ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) and open Nowcast.exe in the Nowcast folder.
2. Open Discord desktop, play a track and choose the source in Nowcast. Check your activity on your Discord profile.
3. Quit Nowcast from the tray before updating. Check the version and [SHA-256 checksums](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt) for the same release.

The repository source and the Windows binaries can differ. Use the files under **Assets** to install Nowcast.

## Linux

Choose the package for your system in [Nowcast releases](https://github.com/playsin333/discord-nowcast/releases). Run `uname -m` to check your CPU. Use amd64 or x86_64 for x86_64 and arm64 or aarch64 for aarch64. Debian and Ubuntu use DEB packages. Fedora uses RPM packages. Verify the SHA-256 checksum against the same release.

Nowcast 2.2 for Linux includes a graphical window, a catalogue, three local profiles and three status slots. The window needs Python 3 with Tk. Music detection uses MPRIS and Discord connects via local RPC. Enable arRPC in Vesktop.

In version 2.2 on Windows and Linux, Discord sharing is off until you enable it. Sharing sends activity text, app, artwork and links to the server. Moderators can see them for up to six hours. An installation ID is used for bans. Drafts stay on your computer.

<details>
<summary>Linux 1.7.2 archive and installation commands</summary>

Download the package for your distribution and processor from the [Linux 1.7.2 release page](https://github.com/playsin333/discord-nowcast/releases/tag/v1.7.2). For x86-64, run the matching command from the download directory.

| Download | Install or run |
| --- | --- |
| [Debian / Ubuntu (.deb)](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast_amd64.deb) | `sudo apt install ./discord-nowcast_amd64.deb` |
| [Fedora / openSUSE (.rpm)](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast.x86_64.rpm) | Fedora · `sudo dnf install ./discord-nowcast.x86_64.rpm` <br> openSUSE · `sudo zypper install ./discord-nowcast.x86_64.rpm` |
| [AppImage](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-x86_64.AppImage) | `chmod +x discord-nowcast-x86_64.AppImage && ./discord-nowcast-x86_64.AppImage` |
| [Standalone binary](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-linux-amd64) | `chmod +x discord-nowcast-linux-amd64 && ./discord-nowcast-linux-amd64` |

ARM64 builds include [.deb](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast_arm64.deb), [.rpm](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast.aarch64.rpm) and a [standalone binary](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-linux-arm64). After installing a package, launch Nowcast from the applications menu and play a track. On GNOME, enable [AppIndicator](https://extensions.gnome.org/extension/615/appindicator-support/). For a missing activity, run `discord-nowcast --diagnostics`.

</details>

## Privacy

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

[Windows (C#)](src/) · [Linux (Go)](linux/) · [Image service and operations](server/vps/README.md) · [CI checks](.github/workflows/check.yml) · [License](LICENSE)

## Help and feedback

For setup questions, use [GitHub Discussions](https://github.com/playsin333/discord-nowcast/discussions) or the Russian-speaking [Discord](https://discord.gg/udz3TTZgPD). If something breaks, [report a bug](https://github.com/playsin333/discord-nowcast/issues/new?template=bug.yml). For a missing or misidentified source, use the [player report](https://github.com/playsin333/discord-nowcast/issues/new?template=player.yml).
