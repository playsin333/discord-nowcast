**English** · [Русский](guide_RU.md)

# User guide

<a id="image-host"></a>
## Where to host artwork

Text activity only needs the Discord desktop app. For uploads from your device, choose one option.

- **Your VPS.** Run the [image service](../server/vps/README.md) and set its public HTTPS origin as `PUBLIC_ORIGIN` on the server.
- **Cloudflare Free.** Deploy the [personal Worker with KV](../server/personal-worker/README.md). No VPS or custom domain is required. The free plan includes up to 1,000 KV writes a day.

On Windows, open **Edit environment variables for your account**. Set `NOWCAST_IMAGE_ORIGIN` to the HTTPS origin with no path. For the Worker, set `NOWCAST_IMAGE_TOKEN` to the same value as its `UPLOAD_TOKEN` secret. On Linux, set the same variables in your desktop session. Quit Nowcast from the tray, reopen it, select a local picture and check your Discord profile.



[Installation and requirements](../README.md)

## Troubleshooting

If the player is missing under **What Windows sees**, check that Windows itself shows a media card and try another track or browser. If the track appears there, check the source filter, the one-hour hide setting and Discord activity privacy. Run Discord and Nowcast as the same ordinary user. A browser tab may be identified more accurately after you bring it to the foreground.

On Linux, open `~/.config/discord-nowcast/config.json` from the tray menu. Changes apply when you save. Check `log.txt` in the same directory or run `discord-nowcast --diagnostics`. With Vesktop, enable arRPC. Review diagnostics for personal information before posting.

## Playback detection and updates

On Windows, Nowcast reads system media sessions and sends activity over Discord’s local IPC connection. Browser detection uses the window title to identify the site. On Linux, Nowcast reads MPRIS metadata, including the page or artwork URL when available. Use `names` to label an unidentified source. When a player reports position without duration, the card can show elapsed time.

When Windows detects a newer release, Nowcast opens the release page. The Windows executable is unsigned. If security software blocks it, check where the file came from and include the detection name in your bug report. On Linux, the tray menu indicates when an update is available. Install the new package or replace the AppImage. On first launch from a permanent location, the Linux client sets up autostart. You can turn it off in the tray menu.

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
| `checkUpdates` | check once at launch and automatically open the GitHub release page if a newer version exists; `false` disables this |
| `image` | a picture URL to show when a track has no cover. Easier: pick a picture in the settings window under *Cover art*; it comes before this link, and with *My picture on every track* it stands in for all covers and lives in the `fallback-picture` file next to config.json |
| `own`, `ownType`, `ownTitle`, `ownLine2`, `ownMinutes` | your own status (the *Own status* window): on or off, the type (`listening`, `watching`, `playing`), line 1, line 2, how many minutes it has been going (up to 6000). The picture lives next to it, in the `own-picture` file |
| `ownPicture`, `fallbackPicture` | Linux only: the path to your own status's picture and to the picture for tracks without a cover |
| `hide` | apps never to show: `["chrome", "Telegram"]` |
| `names` | your own source names: `{"chrome": "YouTube"}` |

Manually selected pictures can be animated GIFs: up to 2 MiB, 512 × 512, 200 frames and 40 million total pixels across full frames. GIFs retain their animation. On Windows, the preview shows upload progress and a “Support in Discord” button. Playback in Discord depends on its animation settings.

On Windows, “Discord preview” expands a sample card with the current track or custom status, picture/GIF and button. Text and settings update immediately; the preview does not send activities or upload pictures. Discord's actual layout may differ. The source list updates while settings are open and sizes itself to its contents. Pause, album visibility and lyrics are in “More settings”; the `GIF ⓘ` hint beside the picture picker shows the limits.

Version 1.7.0: Windows adds “Retry upload” and “Copy support ID” beside the picture. Retry after an installation is unbanned; a file block must be lifted separately. Linux prints the public ID with `discord-nowcast --support-id`; restart to retry after an unban. This is an installation ID, not a hardware fingerprint or Discord account. Update the VPS using [server guide](../server/vps/README.md) to enable the new moderation features.

## Maintainer announcements

Version 1.7.2 and later checks [announcement.json](../announcement.json) on `main` ten seconds after startup. To publish a desktop notification, commit a plain-text message (up to 240 characters) and a new, increasing integer ID, for example `{"id": 1, "message": "Your announcement"}`. Clear the message to withdraw it. Clients remember the last ID delivered on each device and only show the current message. GitHub may cache the feed for a few minutes. Desktop notification preferences apply. Disable the feature together with update checks using `"checkUpdates": false`.

## Support the project

Nowcast is free; the author pays for development and hosting. On Windows a dismissible first-run window offers voluntary support via a Support in RUB button, USDT · TRC20 (TRON) and [Telegram](https://t.me/playsin333tgk). All features remain free. Reopen it from the tray menu → Donate: RUB opens the payment page, USDT · TRC20 (TRON) reveals the address and copy button. The first-run preference is local to the Windows profile and survives updates and moving the exe.
