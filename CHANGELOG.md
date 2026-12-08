**English** · [Русский](CHANGELOG_RU.md)

# Changelog

## 2.0.1

The Windows installer adds Nowcast Community to Start. Local artwork can use your VPS or your personal Cloudflare Worker. Release assets include SHA-256 checksums.

## 1.7.2

Windows and Linux check the announcement feed ten seconds after startup. Each client remembers the last message it displayed. Turning off update checks also turns off announcements. A feed outage does not interrupt playback detection.

## 1.7.1

Windows users can override the activity name or hide it in Settings. Both choices persist across restarts and appear in the preview. Discord controls the surrounding Listening or Watching label.

## 1.7.0

Added animated GIFs for custom and fallback pictures on both platforms. Windows gained a live card preview, a compact source list, upload progress and retry controls. Both clients expose a public installation ID for support. The image service tracks picture slots, deduplicates shared files and supports separate installation and file bans, private previews and moderation history.

## 1.6.0

Custom-status text is sent only to Discord. Removed text filtering and server-side text moderation. Custom activities link to the project’s Discord server. Updated service application IDs and added optional donation controls on Windows.

## 1.5.7

Windows now asks about autostart on first launch. Update checks run once at startup and open the release page for a manual download. Only manually selected image uploads include the Discord username.

## 1.5.6

Both clients now upload artwork directly to the image service. Improved progress updates after repeated seeks.

## 1.5.5

Windows custom-status edits replaced the previous moderation record for the installation. Replacing an image removed its predecessor once no other record needed it.

## 1.5.4

Added Windows custom-status text moderation and linked image records to the administration interface. Version 1.6.0 subsequently removed text collection.

## 1.5.3

Added a backup image service, separate lifetimes for player artwork and manually chosen pictures, and optional timed lyrics from LRCLIB. Updated the community invite.

## 1.5.2

Added an option to use a chosen picture on every track.

## 1.5.1

Added a fallback picture for tracks without artwork and browser detection for Thorium.

## 1.5.0

Introduced the Linux beta with MPRIS playback detection. Added custom Listening, Watching and Playing activities, text filtering for custom activities and a project-operated cover host.

## 1.4.14

Added cover-source selection and elapsed-time display for players that report position without duration. Diagnostics now include position and timestamp data.

## 1.4.13

Changed the Yandex Music button to a YouTube search and reduced duplicate activity updates. Improved player artwork handling, long titles, service labels and album visibility. Added copyable diagnostics, Windows service troubleshooting and automated checks. Thanks to r1nn for the cover-art changes.

## 1.4.12

Added a fallback cover host and reduced redundant tray updates and window-title scans.

## 1.4.11

Improved the Windows diagnostic message for local Discord connections blocked by permissions or antivirus isolation.

## 1.4.10

Improved detection of Firefox installed in custom locations and Firefox-based browsers including Zen, Floorp and LibreWolf.

## 1.4.9

Distinguished an elevated Discord process from a closed client in Windows diagnostics.

## 1.4.8

Added log details when the local Discord client cannot be reached.

## 1.4.7

Changed the cover-host fallback order and shortened display names for recognized services installed as browser apps.

## 1.4.6

Moved artwork retrieval into the background so slow uploads no longer delay track text. Improved recovery from cover-host failures.

## 1.4.5

Added a tray message for Windows installations missing system media support.

## 1.4.4

Retry Windows media-session discovery after a failure and log the underlying error code.

## 1.4.3

Added a settings control for iTunes cover searches and classified YouTube music channels as Listening activities.

## 1.4.2

Improved recognition of SoundCloud in ordinary browser tabs.

## 1.4.1

Made the cover and track title open the same destination as the activity button.

## 1.4.0

Added iTunes cover lookup and links to the support community.

## 1.3.2

Added a fallback for cover uploads and shortened HTML errors in the log.

## 1.3.1

Improved artwork handling for browsers and installed web apps.

## 1.3.0

Added service-specific activity names, Watching activities for video, browser-tab identification and a dark theme. Added executable metadata and an English README.

## 1.2.0

Added the Windows settings window and per-source controls. Improved reconnection when Discord starts after playback begins. The media-session list can copy a player’s application ID.

## 1.1.1

Added a desktop shortcut and removed the small source logo that Discord displayed incorrectly.

## 1.1.0

Packaged the Windows client as a single executable with a tray menu, track search buttons, update checks and per-user settings.

## 1.0.2

Removed duration estimates from Deezer for sources without a reported track length.

## 1.0.1

Added an estimated progress bar for players without duration metadata and removed duplicate source labels.

## 1.0.0

First Windows release. Published system media sessions to Discord with track details, artwork, source names, configurable visibility and automatic reconnection.
