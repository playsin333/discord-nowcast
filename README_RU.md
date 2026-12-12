[English](README.md) · **Русский**

<div align="center">

<img src="assets/icon.png" alt="Nowcast" width="96">

# Nowcast

Музыка и видео из плеера в профиле Discord

[![release](https://img.shields.io/github/v/release/playsin333/discord-nowcast?color=5865f2)](https://github.com/playsin333/discord-nowcast/releases/latest)
[![downloads](https://img.shields.io/github/downloads/playsin333/discord-nowcast/total?color=3d3c38)](https://github.com/playsin333/discord-nowcast/releases)
![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011%20%7C%20Linux-3d3c38)
[![discord](https://img.shields.io/badge/discord-%D1%81%D0%B5%D1%80%D0%B2%D0%B5%D1%80-5865f2)](https://discord.gg/udz3TTZgPD)

</div>

Nowcast берёт сведения о воспроизведении из системы и показывает их в вашем профиле Discord. Для трека из AIMP это могут быть название, исполнитель и обложка, а для видео с YouTube — активность «Смотрит». В меню у часов можно выбрать, какие плееры видны в профиле, или скрыть активность на час.

**[Скачать для Windows с сайта](https://discord-nowcast.ru/)** · **[Скачать с GitHub](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe)** · [Переносная версия](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) · [Linux](#linux)

На сайте версия может быть новее. [Выпуски на GitHub](https://github.com/playsin333/discord-nowcast/releases/latest) · [Настройки и диагностика](docs/guide_RU.md) · [История версий](CHANGELOG_RU.md)

## Что увидят в профиле

- Nowcast показывает название и исполнителя из плеера. Альбом, обложка и шкала времени появляются, если есть нужные данные. По умолчанию на паузе статус исчезает.
- Среди распознаваемых источников — Spotify, SoundCloud, Яндекс Музыка, Telegram, YouTube и Twitch. Локальный файл тоже подойдёт, если плеер передаёт системе сведения о треке. Если определить сайт во вкладке не удалось, в статусе может появиться название браузера.
- Кнопка поиска помогает другим найти трек. Вместо альбома можно показывать текущую строку песни. Ещё можно выбрать свой статус «Слушает», «Смотрит» или «Играет» с текстом и картинкой.

## Системные требования

| Платформа | Источник данных | Настройки |
| --- | --- | --- |
| Windows 10 (1809+) / 11 · .NET Framework 4.8 | Плеер или браузер с поддержкой системных медиасессий Windows | Окно настроек и предпросмотр в меню у часов |
| Linux · x86-64 / ARM64 | Графический сеанс с D-Bus и плеер с поддержкой MPRIS | Настройки доступны через меню в трее |

Запустите настольный Discord в том же сеансе пользователя. В Discord откройте **Настройки пользователя → Конфиденциальность активности** и разрешите показывать активность. Веб-версия Discord не принимает локальные обновления Rich Presence. При русском языке системы Nowcast использует русский интерфейс, в остальных случаях — английский.

## Windows

1. Скачайте [Nowcast.exe](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe) и запустите установщик. Для переносной версии распакуйте [ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) целиком и откройте Nowcast.exe из папки Nowcast.
2. Запустите настольный Discord, включите музыку и выберите источник в Nowcast. Проверьте активность в своём профиле Discord.
3. Перед обновлением полностью закройте Nowcast через меню в трее. Проверьте версию и [контрольные суммы SHA-256](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt) из того же выпуска.

Исходники в этом репозитории и готовый выпуск для Windows могут различаться. Для установки используйте файлы из раздела **Assets**.

## Linux

Скачайте пакет из [выпусков Nowcast](https://github.com/playsin333/discord-nowcast/releases). В терминале выполните `uname -m`. Для x86_64 выбирайте amd64 или x86_64, для aarch64 — arm64 или aarch64. Для Debian и Ubuntu нужен DEB, для Fedora — RPM. Сверьте SHA-256 файла с контрольной суммой из того же выпуска.

В Nowcast 2.2 для Linux предусмотрены графическое окно, каталог, три локальных профиля и три статуса. Для окна нужен Python 3 с Tk. Музыка определяется через MPRIS, а Discord подключается через локальный RPC. В Vesktop включите arRPC.

В версии 2.2 для Windows и Linux показ в Discord включается отдельно. При включённом показе Nowcast передаёт серверу текст активности, приложение, обложку и ссылки. Модераторы видят их до шести часов. Для блокировок используется идентификатор установки. Черновики хранятся на компьютере.

<details>
<summary>Архив Linux 1.7.2 и команды установки</summary>

Выберите пакет под свой дистрибутив и процессор на [странице Linux 1.7.2](https://github.com/playsin333/discord-nowcast/releases/tag/v1.7.2). Команды ниже рассчитаны на x86-64. Выполняйте их из папки со скачанным файлом.

| Скачать | Установка или запуск |
| --- | --- |
| [Debian / Ubuntu (.deb)](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast_amd64.deb) | `sudo apt install ./discord-nowcast_amd64.deb` |
| [Fedora / openSUSE (.rpm)](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast.x86_64.rpm) | Fedora · `sudo dnf install ./discord-nowcast.x86_64.rpm` <br> openSUSE · `sudo zypper install ./discord-nowcast.x86_64.rpm` |
| [AppImage](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-x86_64.AppImage) | `chmod +x discord-nowcast-x86_64.AppImage && ./discord-nowcast-x86_64.AppImage` |
| [Отдельный бинарник](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-linux-amd64) | `chmod +x discord-nowcast-linux-amd64 && ./discord-nowcast-linux-amd64` |

Для ARM64 доступны [.deb](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast_arm64.deb), [.rpm](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast.aarch64.rpm) и [отдельный бинарник](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-linux-arm64). После установки пакета запустите Nowcast из меню приложений и включите трек. Чтобы увидеть значок в GNOME, включите [AppIndicator](https://extensions.gnome.org/extension/615/appindicator-support/). Если активность не появилась, выполните `discord-nowcast --diagnostics`.

</details>

## Приватность

Сборка из открытого кода передаёт активность в локальный клиент Discord. Поиск текста песни отправляет данные трека в LRCLIB, поиск обложки — в iTunes. На сервере Nowcast обложки плеера хранятся час с последней загрузки, выбранные вручную картинки — шесть часов. Вместе с выбранной картинкой передаётся имя пользователя Discord для модерации. Пока изображение используется, срок может продлеваться.

## Разработка

Windows-клиент написан на C# и собирается компилятором .NET Framework 4.8. Запустите команды из корня репозитория в Windows PowerShell.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File build.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File tests/run.ps1
```

Для Linux-клиента нужен Go версии 1.22 или новее. Тесты запускаются в Linux с сеансом D-Bus и компилятором C для детектора гонок.

```sh
cd linux
go build -o discord-nowcast .
go vet ./...
LANG=C.UTF-8 dbus-run-session -- go test -race -count=1 ./...
```

[Windows (C#)](src/) · [Linux (Go)](linux/) · [Сервер изображений и его настройка](server/vps/README_RU.md) · [Проверки CI](.github/workflows/check.yml) · [Лицензия](LICENSE)

## Помощь и обратная связь

По вопросам настройки пишите в [GitHub Discussions](https://github.com/playsin333/discord-nowcast/discussions) или в русскоязычный [Discord](https://discord.gg/udz3TTZgPD). Если что-то сломалось, [сообщите об ошибке](https://github.com/playsin333/discord-nowcast/issues/new?template=bug_ru.yml). Если плеер отсутствует или определяется неверно, заполните [форму для плеера](https://github.com/playsin333/discord-nowcast/issues/new?template=player_ru.yml).
