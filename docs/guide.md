**English** · [Русский](guide_RU.md)

# User guide

[Installation and requirements](../README.md)

## If the main site is unreachable

Get version 2.2.7 from the [alternate website](https://app.discord-nowcast.online/install) or [GitHub](https://github.com/playsin333/discord-nowcast/releases/tag/v2.2.7). Select the .online route before signing in. Run `Nowcast.exe --route=online` from your installed folder on Windows or `discord-nowcast --route=online` on Linux. Use `--route=auto` to restore automatic selection. To preselect the route at installation, run the downloaded Windows installer with `Nowcast.exe /ROUTE=online`.

The [.online catalogue](https://app.discord-nowcast.online/catalog) uses the same profile. Sign in again when using the site for the first time in your browser. If a thumbnail stays blank, retry it on the card. Applying a set without a description preserves your bio.

## Updating Nowcast 2.2.7

Nowcast checks for a new version before sharing activity at startup and every four hours afterwards. If the service is unreachable, you can continue using the app unless a newer version has already been confirmed. In that case the update screen remains available offline after restarting. Choose Exit to update later. Nowcast clears its Discord activity, including artwork, until you update.

- **Windows.** Select Update. Nowcast verifies the installer checksum, installs the new version and reopens. Portable copies need write access to their extracted folder. If a download fails, select Update to try again.
- **Linux.** Select Update and pick the x86-64 or ARM64 package. Verify the SHA-256 digest against `SHA256SUMS.txt` from the same release. Exit Nowcast, update the DEB or RPM using your package manager or replace the standalone binary, then reopen Nowcast.
- **Notifications.** Choose whether to receive notifications in Settings. Your selection from 2.2.2 is retained. Version checks and error messages work independently.
- **Former Windows local mode.** Your drafts are retained. Enable sharing explicitly to resume Discord activity. You can save drafts with sharing off.

## If Nowcast cannot connect

1. Open connection diagnostics in Settings on Windows or select **Network** on Linux. Run the connection check. If the server asks you to wait, let the countdown finish before reconnecting.
2. If you need to sign in again, start from the app. Finish in the most recent browser tab on the same computer within 10 minutes. Start again if that tab has expired.
3. If the error persists, copy the diagnostic report, note when it happened and include the error code when you contact support. Keep passwords, verification codes, sign-in links and session files private.

On Windows, a saved name and picture may appear while Nowcast reconnects. Access still requires confirmation from the server. Resetting the local session keeps your settings and collection. You will need to sign in again. To revoke the session on the server, sign out while connected.

## Spotify from your phone

On your computer, sign in to Nowcast and open the Discord desktop app. If you already have a Client ID, start at step 2.

1. In the [Spotify Dashboard](https://developer.spotify.com/dashboard), select **Create app**, choose **Web API** and enter `http://127.0.0.1:8765/callback` as the **Redirect URI**. Save the app and copy its public **Client ID**.
2. In Nowcast on Windows, open **Activity → Spotify from your phone** (Активность → Spotify с телефона). On Linux, select **Music → Connect Spotify** (Музыка → Подключить Spotify). Paste the Client ID and select **Connect Spotify**.
3. In a browser on the same computer, sign in with the Spotify account you use on your phone. Play a song on your phone, check the Nowcast preview and enable activity sharing.

The owner of a [Personal Spotify app](https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers) needs Premium and can add up to five other people in [User Management](https://developer.spotify.com/personal/documentation/web-api/concepts/user-management). If the owner added you, ask them for the Client ID. Nowcast doesn’t need your password or the Client Secret.

Nowcast follows the active device on one connected account. The progress bar appears only when Spotify reports both position and duration. Seeking can take a moment to show up.

To resume local Spotify detection, open **Spotify on your phone** (Spotify с телефона) and select **Disable source**. **Disconnect and forget Spotify** removes the connection from your computer. You can also revoke access in your [Spotify account settings](https://www.spotify.com/account/apps/).

## Sharing music and using the catalogue in 2.2.7

1. Start Discord desktop and Nowcast in the same user session. Sign in to Nowcast in your browser. Guests can preview music locally and use basic settings.
2. For local playback, start a track on your computer. On Windows, check that system media controls show the title. Linux needs a player that supports MPRIS on the same D-Bus session. A manually selected status can take priority over music.
3. Check the preview, read the moderation notice and enable sharing. When skipping songs on the same connection, Nowcast can retain the previous approved track for up to seven seconds. Signing out or disabling sharing ends that wait.
4. If the Nowcast server takes too long to respond, the check retries automatically. A Discord connection warning refers to your desktop client. Once reconnected, Nowcast sends the current activity again.

Sign in to the [catalogue](https://app.discord-nowcast.online/catalog). On the site or in Nowcast for Windows, create a set, choose a profile, a status or both and select Publish. A saved status can also be added from its catalogue action. Your work appears immediately in the catalogue and in your publications. Each account has five slots. Retrying an identical submission returns its existing entry. Use the report action on a card to flag a violation.

The catalogue uses thumbnails to load cards faster. If a set has no avatar of its own, its card can show the author’s public photo. This photo is not included in the download. Editing the text of your public profile status keeps its artwork unless you remove or replace it.


## Hide the track button in Discord

Turn off **Track button in Discord** to hide the search or listen button across all music sources, including the YouTube fallback.

- On Windows, open Activity → Music settings → Behavior (Активность → Настроить музыку → Поведение).
- In compact mode, open Music → Music display (Музыка → Отображение музыки).
- On Linux, open Music. This replaces the old Track links option.

Nowcast saves the change immediately and updates the current song on the next Discord send. Turn it back on to restore the button. Title and artwork links, playback time and custom status buttons stay the same. The button is on by default and existing preferences are kept.

> The reference below covers the public 1.7.2 source. The 2.2.7 downloads have different menus and settings. The legacy `checkUpdates` option does not apply to them.

## Troubleshooting

If the player is missing under **What Windows sees**, check that Windows itself shows a media card and try another track or browser. If the track appears there, check the source filter, the one-hour hide setting and Discord activity privacy. Run Discord and Nowcast as the same ordinary user. A browser tab may be identified more accurately after you bring it to the foreground.

On Linux, open `~/.config/discord-nowcast/config.json` from the tray menu. Changes apply when you save. Check `log.txt` in the same directory or run `discord-nowcast --diagnostics`. With Vesktop, enable arRPC. Review diagnostics for personal information before posting.

## Playback detection and updates

On Windows, Nowcast reads system media sessions and sends activity over Discord’s local IPC connection. Browser detection uses the window title to identify the site. On Linux, Nowcast reads MPRIS metadata, including the page or artwork URL when available. Use `names` to label an unidentified source. When a player reports position without duration, the card can show elapsed time.

In the legacy Windows version 1.7.2, Nowcast opens the release page when a newer release is available. The Windows executable is unsigned. If security software blocks it, check where the file came from and include the detection name in your bug report. On Linux, the tray menu indicates when an update is available. Install the new package or replace the AppImage. On first launch from a permanent location, the Linux client sets up autostart. You can turn it off in the tray menu.

## The tray icon

The raven by the clock, at the bottom right of the screen, is how you control it. Only you see it; nobody in Discord does. Hover for the current track, click for the menu:

| Item | What it does |
| --- | --- |
| Hide status for an hour | clears the status for an hour; click again to bring it back |
| Sources in the status | a checkbox per app playing now; clear one to keep, say, YouTube in the browser out of the status |
| What Windows sees | every app reporting a track right now, playing or paused; a click copies its app ID |
| Start with Windows | chosen on first launch; you can change the choice here |
| Own status… | instead of the track, "Listening to nowcast", "Watching nowcast" or "Playing nowcast" with two lines of your own (the second is optional), a picture and a time (how long it has been going, up to 100 hours). With *Playing* Discord puts nowcast under the header and the lines go below it. A click on the picture or the first line in Discord opens the nowcast server. Text has no word or link filter and goes only to Discord. Get Nowcast opens our Discord server. |
| Settings… | the settings window: what the member list shows, where the cover comes from, your own picture for tracks without a cover, button, pause, sources, autostart, updates. Changes apply at once |
| Open log | what was sent to Discord and any errors |
| Copy diagnostics | copies all a support question needs: the program and Windows versions, what Windows sees, whether Discord was found, the settings and the end of the log. Paste it into your post in the help forum. Your user folder name is masked |
| Exit | stops it and clears the status |

## Settings

Most of these are in the settings window. All of them live in `config.json` in `%APPDATA%\discord-nowcast`, which opens from the window under *Advanced*.

| Setting | What it means |
| --- | --- |
| `activityName`, `invisibleActivityName` | Windows: override or hide the application name in the status. Enter a name or enable Invisible name in Settings, then click Apply name. An empty name with hiding off keeps the usual service/Nowcast name. Hiding preserves your chosen text. The choice survives restarts; Discord may still show Listening to or Watching. The name is sent only to Discord |
| `clientId` | the Discord application whose name follows "Listening to". Yandex Music, Spotify, SoundCloud, YouTube, YouTube Music, Twitch, VK Music, Apple Music and Telegram have their own; other players share a general one. To always use your own name, create an app at [discord.com/developers/applications](https://discord.com/developers/applications) (**New Application**) and paste its **Application ID** here |
| `inList` | what the member list shows after "Listening to": `source` where it plays (default; for a service with a Discord application of its own the status lines are the title and the artist, the source is in the "Listening to SoundCloud" header), `artist`, `title`, or `app` for the application name |
| `showPaused` | `true` keeps the status on pause, marked as paused |
| `coverSource` | where the cover comes from (in the window: *Cover art*): `player`, the player's picture, or iTunes when the player gives none or no host takes it (default); `itunes`, the album art from iTunes with nothing to upload, or the player's picture when the track is not there (handy when the hosts do not work for you); `picture`, your own picture on every track (picked in the window under the list); `none`, no cover and no picture |
| `coverSearch` | `false` with `player`: no iTunes lookup |
| `buttons` | `false` removes the "Listen on …" button |
| `hideAlbum` | `true` removes the status's third line with the album (in the window: *Hide the album*) |
| `lyrics` | `true` puts the song's lyrics in the status (in the window: *Lyrics in the status*): the line being sung, as the third line in place of the album, or the second without a picture. The timed lyrics come from the open database [lrclib.net](https://lrclib.net); a track it does not have gets the usual status. Discord takes a status every 4 seconds at most, so a quick line is sometimes skipped |
| `checkUpdates` | 1.7.2 only. Check once at launch and automatically open the GitHub release page if a newer version exists; `false` disables this |
| `image` | a picture URL to show when a track has no cover. Easier: pick a picture in the settings window under *Cover art*; it comes before this link, and with *My picture on every track* it stands in for all covers and lives in the `fallback-picture` file next to config.json |
| `own`, `ownType`, `ownTitle`, `ownLine2`, `ownMinutes` | your own status (the *Own status* window): on or off, the type (`listening`, `watching`, `playing`), line 1, line 2, how many minutes it has been going (up to 6000). The picture lives next to it, in the `own-picture` file |
| `ownPicture`, `fallbackPicture` | Linux only: the path to your own status's picture and to the picture for tracks without a cover |
| `hide` | apps never to show: `["chrome", "Telegram"]` |
| `names` | your own source names: `{"chrome": "YouTube"}` |

Manually selected pictures can be animated GIFs: up to 2 MiB, 512 × 512, 200 frames and 40 million total pixels across full frames. GIFs retain their animation. On Windows, the preview shows upload progress and a “Support in Discord” button. Playback in Discord depends on its animation settings.

On Windows, “Discord preview” expands a sample card with the current track or custom status, picture/GIF and button. Text and settings update immediately; the preview does not send activities or upload pictures. Discord's actual layout may differ. The source list updates while settings are open and sizes itself to its contents. Pause, album visibility and lyrics are in “More settings”; the `GIF ⓘ` hint beside the picture picker shows the limits.

Version 1.7.0: Windows adds “Retry upload” and “Copy support ID” beside the picture. Retry after an installation is unbanned; a file block must be lifted separately. Linux prints the public ID with `discord-nowcast --support-id`; restart to retry after an unban. This is an installation ID, not a hardware fingerprint or Discord account. Update the VPS using [server guide](../server/vps/README.md) to enable the new moderation features.

## Maintainer announcements

Version 1.7.2 checks [announcement.json](../announcement.json) on `main` ten seconds after startup. To publish a desktop notification, commit a plain-text message (up to 240 characters) and a new, increasing integer ID, for example `{"id": 1, "message": "Your announcement"}`. Clear the message to withdraw it. Clients remember the last ID delivered on each device and only show the current message. GitHub may cache the feed for a few minutes. Desktop notification preferences apply. Disable the feature together with update checks using `"checkUpdates": false`.

## Support the project

Nowcast is free; the author pays for development and hosting. On Windows a dismissible first-run window offers voluntary support via a Support in RUB button, USDT · TRC20 (TRON) and [Telegram](https://t.me/playsin333tgk). All features remain free. Reopen it from the tray menu → Donate: RUB opens the payment page, USDT · TRC20 (TRON) reveals the address and copy button. The first-run preference is local to the Windows profile and survives updates and moving the exe.
