# Личный сервер обложек / Personal artwork Worker

**Русский.** В папке `server/personal-worker` выполните `npx wrangler login`, затем `npx wrangler kv namespace create IMAGES`. Добавьте в `wrangler.toml` привязку из примера ниже, подставив выданный ID. Выполните `npx wrangler deploy`, затем `npx wrangler secret put UPLOAD_TOKEN` и введите длинный случайный секрет. До задания секрета загрузки закрыты. Скопируйте адрес `https://….workers.dev` и задайте его и секрет [в клиенте](../../docs/guide_RU.md#image-host).

**English.** From this directory run `npx wrangler login` and `npx wrangler kv namespace create IMAGES`. Add the binding below to `wrangler.toml` using the returned ID. Run `npx wrangler deploy`, then `npx wrangler secret put UPLOAD_TOKEN` and enter a long random secret. Uploads require that secret. Configure the resulting HTTPS origin and token [in the client](../../docs/guide.md#image-host).

```toml
[[kv_namespaces]]
binding = "IMAGES"
id = "<namespace ID>"
```

Ссылку на картинку может открыть любой, у кого она есть. Обложки хранятся час, выбранные вручную картинки — шесть часов после загрузки. У личного Worker один ключ владельца. Для общего сервиса с модерацией используйте VPS.

Anyone with an image URL can read it. Player artwork expires after one hour and custom pictures after six hours. The Worker uses one owner's upload key. Use the VPS service for a moderated multi-user deployment. [Cloudflare KV free limits](https://developers.cloudflare.com/kv/platform/pricing/)
