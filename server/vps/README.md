**English** · [Русский](README_RU.md)

# Image service

The desktop clients upload player artwork to `POST /upload` and manually chosen images to `POST /upload?kind=own`. Both routes store the image in SQLite. The moderation gallery at `/admin` lists manually chosen pictures, 60 per page. Custom-status text stays on the client and Discord.

| Image | Time since last upload | Renewal while in use |
| --- | --- | --- |
| Player artwork | 1 hour | 48 minutes |
| Custom activity or fallback picture | 6 hours | 4 hours 48 minutes |

Identical images share storage. Choosing an existing cover manually gives it the longer lifetime. The server checks expiry on retrieval and cleans up once a minute. Previously cached Discord copies may outlive deletion.

## Running the service

On Ubuntu 24.04, install Python 3, `python3-pil`, nginx and Certbot. Configure a dedicated service account, a writable database directory and a TLS reverse proxy for your hostname. From this directory run `python3 app.py`. The process listens on `127.0.0.1:18761`.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_ORIGIN` | External HTTPS origin used to construct image URLs |
| `NOWCAST_DB` | Database file, default `/var/lib/nowcast-covers/covers.db` |
| `ADMIN_KEY` | Administrator credential |
| `BRIDGE_KEY` | Separate shared credential for the compatibility Worker |
| `IP_SALT` | Secret used to hash addresses for rate limiting and legacy bans |

Keep random secrets outside Git. The reference deployment loads `/etc/nowcast-covers/service.env` with root-only permissions (0600) and runs as the `nowcast-covers` service. Configure nginx to accept 2 MiB request bodies and forward GIF image routes. Configure certificate renewal and nginx reloads for your domain.

JPEG and PNG uploads must decode successfully and fit within 256 KiB and 16 megapixels. GIF limits are 2 MiB, 512 × 512 pixels, 200 frames and 40 million full-frame pixels in total. The store has a 5 GiB limit and accepts up to 120 successful uploads per hour per hashed IP. Raw addresses are not stored in the database.

## Moderation and recovery

Manually selected pictures carry an installation token and a status or fallback slot. The service stores the token’s SHA-256 digest. Users can copy that public ID in the Windows client or run `discord-nowcast --support-id` on Linux. Keep the local `status-installation` token private.

Search by full ID or a prefix of at least four characters. Installation bans persist across IP changes. Unbanning an installation and allowing a blocked file are separate actions. Once both are allowed, the client can upload the original again. Replacing a picture preserves files still referenced by another slot. The admin interface retains up to 1,000 private previews and 10,000 moderation events. A shared admin login cannot identify individual moderators.

Before an upgrade, take a consistent SQLite backup with `sqlite3.Connection.backup` and test `setup()` on a copy. Copying the database file alone can miss writes in the WAL. Keep the secrets separately and retain `IP_SALT` across restores so existing IP bans still match. Restart the configured service after updating its code.

## Legacy Cloudflare Worker

Current clients upload directly to the VPS. The [Worker](../worker.js) proxies older upload and image URLs and redirects its admin page to the VPS. Keep its D1 binding named `DB` for historical images missing from the VPS. Set the same `BRIDGE_KEY` on both services. Deploy the Worker separately. When the upstream uses port 10443, use compatibility date 2024-09-02 or later, or enable `allow_custom_ports`. Check that `ignore_custom_ports` is disabled. See the [Cloudflare fetch compatibility flags](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#allow-specifying-a-custom-port-when-making-a-subrequest-with-the-fetch-api).

## Tests

From this directory, run `python3 -m unittest -v test_app` with Pillow installed. From the repository root, run `node --test server/worker.test.mjs` for the bridge. The [CI workflow](../../.github/workflows/check.yml) also builds and tests both desktop clients.
