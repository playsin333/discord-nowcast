[English](README.md) · **Русский**

<div align="center">

<img src="assets/icon.png" alt="Nowcast" width="96">

# Nowcast

**Nowcast 2.0 для Windows** · [Установка и возможности](https://discord-nowcast.ru/install.html) · [Скачать](https://github.com/playsin333/discord-nowcast/releases/tag/v2.0.0)

Музыка и видео из плеера в профиле Discord

[![release](https://img.shields.io/github/v/release/playsin333/discord-nowcast?color=5865f2)](https://github.com/playsin333/discord-nowcast/releases/latest)
[![downloads](https://img.shields.io/github/downloads/playsin333/discord-nowcast/total?color=3d3c38)](https://github.com/playsin333/discord-nowcast/releases)
![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011%20%7C%20Linux%20%28beta%29-3d3c38)
[![discord](https://img.shields.io/badge/discord-%D1%81%D0%B5%D1%80%D0%B2%D0%B5%D1%80-5865f2)](https://discord.gg/udz3TTZgPD)
[![license](https://img.shields.io/badge/license-MIT-3d3c38)](LICENSE)

</div>

Nowcast берёт сведения о воспроизведении из системы и показывает их в вашем профиле Discord. Для трека из AIMP это могут быть название, исполнитель и обложка, а для видео с YouTube — активность «Смотрит». В меню у часов можно выбрать, какие плееры видны в профиле, или скрыть активность на час.

**[Скачать для Windows](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.exe)** · [Пакеты Linux](#linux) · [Настройки и диагностика](docs/guide_RU.md) · [История версий](CHANGELOG_RU.md)

## Что увидят в профиле

- Nowcast показывает название и исполнителя из плеера. Альбом, обложка и шкала времени появляются, если есть нужные данные. По умолчанию на паузе статус исчезает.
- Среди распознаваемых источников — Spotify, SoundCloud, Яндекс Музыка, Telegram, YouTube и Twitch. Локальный файл тоже подойдёт, если плеер передаёт системе сведения о треке. Если определить сайт во вкладке не удалось, в статусе может появиться название браузера.
- Кнопка поиска помогает другим найти трек. Вместо альбома можно показывать текущую строку песни. Ещё можно выбрать свой статус «Слушает», «Смотрит» или «Играет» с текстом и картинкой.

## Системные требования

| Платформа | Источник данных | Настройки |
| --- | --- | --- |
| Windows 10 (1809+) / 11 · .NET Framework 4.8 | Плеер или браузер с поддержкой системных медиасессий Windows | Окно настроек и предпросмотр в меню у часов |
| Linux (бета) · x86-64 / ARM64 | Графический сеанс с D-Bus и плеер с поддержкой MPRIS | Меню в трее открывает файл настроек JSON |

Запустите настольный Discord в том же сеансе пользователя. В Discord откройте **Настройки пользователя → Конфиденциальность активности** и разрешите показывать активность. Веб-версия Discord не принимает локальные обновления Rich Presence. При русском языке системы Nowcast использует русский интерфейс, в остальных случаях — английский.

## Windows

1. Скачайте [discord-nowcast.exe](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.exe) в постоянную папку.
2. Запустите файл и выберите, нужен ли автозапуск. Настройки открываются через значок ворона у часов.
3. Включите трек. Откройте «Что видит Windows» в меню у часов и убедитесь, что плеер передаёт данные. Затем откройте свой профиль Discord.

Чтобы обновиться, закройте Nowcast через меню у часов, замените EXE файлом из нового релиза и снова запустите программу. Настройки сохраняются в `%APPDATA%\discord-nowcast`.

## Linux

Выберите пакет под свой дистрибутив и процессор на [странице релиза](https://github.com/playsin333/discord-nowcast/releases/latest). Команды ниже рассчитаны на x86-64. Выполняйте их из папки со скачанным файлом.

| Скачать | Установка или запуск |
| --- | --- |
| [Debian / Ubuntu (.deb)](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast_amd64.deb) | `sudo apt install ./discord-nowcast_amd64.deb` |
| [Fedora / openSUSE (.rpm)](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast.x86_64.rpm) | Fedora · `sudo dnf install ./discord-nowcast.x86_64.rpm` <br> openSUSE · `sudo zypper install ./discord-nowcast.x86_64.rpm` |
| [AppImage](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-x86_64.AppImage) | `chmod +x discord-nowcast-x86_64.AppImage && ./discord-nowcast-x86_64.AppImage` |
| [Отдельный бинарник](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-linux-amd64) | `chmod +x discord-nowcast-linux-amd64 && ./discord-nowcast-linux-amd64` |

Для ARM64 доступны [.deb](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast_arm64.deb), [.rpm](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast.aarch64.rpm) и [отдельный бинарник](https://github.com/playsin333/discord-nowcast/releases/download/v1.7.2/discord-nowcast-linux-arm64). После установки пакета запустите Nowcast из меню приложений и включите трек. Чтобы увидеть значок в GNOME, включите [AppIndicator](https://extensions.gnome.org/extension/615/appindicator-support/). Если активность не появилась, выполните `discord-nowcast --diagnostics`.

## Приватность

Nowcast передаёт активность в локальный клиент Discord. Поиск текста песни отправляет данные трека в LRCLIB, поиск обложки — в iTunes. На сервере Nowcast обложки плеера хранятся час с последней загрузки, выбранные вручную картинки — шесть часов. Вместе с выбранной картинкой передаётся имя пользователя Discord для модерации. Пока изображение используется, срок может продлеваться. Текст своего статуса передаётся только в Discord.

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

[Windows (C#)](src/) · [Linux (Go)](linux/) · [Сервер изображений и его настройка](server/vps/README_RU.md) · [Проверки CI](.github/workflows/check.yml) · [Лицензия MIT](LICENSE)

## Помощь и обратная связь

По вопросам настройки пишите в [GitHub Discussions](https://github.com/playsin333/discord-nowcast/discussions) или в русскоязычный [Discord](https://discord.gg/udz3TTZgPD). Если что-то сломалось, [сообщите об ошибке](https://github.com/playsin333/discord-nowcast/issues/new?template=bug_ru.yml). Если плеер отсутствует или определяется неверно, заполните [форму для плеера](https://github.com/playsin333/discord-nowcast/issues/new?template=player_ru.yml).
