[English](README.md) · **Русский**

<div align="center">

<img src="assets/icon.png" alt="Nowcast" width="96">

# Nowcast

Музыка, профили и свои статусы для Discord

[![release](https://img.shields.io/github/v/release/playsin333/discord-nowcast?color=5865f2)](https://github.com/playsin333/discord-nowcast/releases/latest)
[![downloads](https://img.shields.io/github/downloads/playsin333/discord-nowcast/total?color=3d3c38)](https://github.com/playsin333/discord-nowcast/releases)
![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011%20%7C%20Linux-3d3c38)
[![discord](https://img.shields.io/badge/discord-%D1%81%D0%B5%D1%80%D0%B2%D0%B5%D1%80-5865f2)](https://discord.gg/udz3TTZgPD)

</div>

Nowcast показывает в Discord трек из плеера, видео или ваш статус. В каталоге можно выбрать готовое оформление, сохранить баннер и аватар, изменить подпись и посмотреть результат перед показом.

**[Скачать для Windows с сайта](https://discord-nowcast.ru/)** · **[Скачать с GitHub](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe)** · [Переносная версия](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) · [Linux](#linux)

[Nowcast 2.2.5](https://github.com/playsin333/discord-nowcast/releases/latest) · [Каталог профилей](https://discord-nowcast.ru/catalog) · [Настройки и диагностика](docs/guide_RU.md) · [История версий](https://github.com/playsin333/discord-nowcast/releases)

## Что изменилось в 2.2.5

Если интернет пропал, пока Nowcast продлевал вход, приложение может повторно получить ответ сервера. В Windows проверка сохранённого входа занимает до 30 секунд. После выхода из сна или восстановления сети Nowcast пробует подключиться снова.

В Windows откройте «Настройки» → «Диагностика подключения» → «Проверить связь». В Linux выберите «Связь». Там можно повторить подключение и скопировать отчёт для поддержки.

Для показа активности, загрузки изображений и доступа к каталогу войдите в Nowcast. Гостям доступны локальный предпросмотр музыки и базовые настройки. Профили, статусы и наборы появляются в каталоге сразу. На аккаунт доступно пять публикаций. Повторный клик не создаёт копию.

Уведомления выключены по умолчанию. Включить их можно в настройках. [Как проходит обновление](docs/guide_RU.md#обновление-nowcast-225)

## Что увидят в профиле

- Nowcast показывает название и исполнителя из плеера. Альбом, обложка и шкала времени появляются, если есть нужные данные. По умолчанию на паузе статус исчезает.
- Среди распознаваемых источников — Spotify, SoundCloud, Яндекс Музыка, Telegram, YouTube и Twitch. Локальный файл тоже подойдёт, если плеер передаёт системе сведения о треке. Если определить сайт во вкладке не удалось, в статусе может появиться название браузера.
- Кнопка поиска помогает другим найти трек. Вместо альбома можно показывать текущую строку песни. Ещё можно выбрать свой статус «Слушает», «Смотрит» или «Играет» с текстом и картинкой.

## Системные требования

| Платформа | Источник данных | Настройки |
| --- | --- | --- |
| Windows 10 (1809+) / 11 · .NET Framework 4.8 | Плеер или браузер с поддержкой системных медиасессий Windows | Предпросмотр и настройки в приложении |
| Linux · x86-64 / ARM64 | Графический сеанс с D-Bus и плеер с поддержкой MPRIS | Для окна нужен Python 3 с Tk |

Запустите настольный Discord в том же сеансе пользователя. В Discord откройте **Настройки пользователя → Конфиденциальность активности** и разрешите показывать активность. Веб-версия Discord не принимает локальные обновления Rich Presence.

## Windows

1. Скачайте [Nowcast.exe](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe) и запустите установщик. Для переносной версии распакуйте [ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) целиком и откройте Nowcast.exe из папки Nowcast.
2. Откройте настольный Discord. В Nowcast нажмите «Войти» и завершите вход в браузере. Включите музыку, проверьте трек в предпросмотре и нажмите «Включить показ».
3. Перед ручным обновлением полностью закройте Nowcast через меню в трее. Проверьте версию и [контрольные суммы SHA-256](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt) из того же выпуска.

Для установки Nowcast 2.2.5 выберите готовые файлы в **Assets**. В автоматических архивах **Source code** лежит открытый проект версии 1.7.2. Исходники клиента 2.2.5 в эти архивы не входят.

## Linux

Выполните `uname -m`, чтобы узнать архитектуру процессора. Скачайте файл из нужного столбца и сверьте его [SHA-256](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt).

| Система | x86-64 | ARM64 |
|---|---|---|
| Debian / Ubuntu | [DEB · amd64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast_amd64.deb) | [DEB · arm64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast_arm64.deb) |
| Fedora / RPM | [RPM · x86_64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.x86_64.rpm) | [RPM · aarch64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.aarch64.rpm) |
| Отдельный файл | [amd64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast-linux-amd64) | [arm64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast-linux-arm64) |

Откройте DEB или RPM в менеджере пакетов. Для отдельного файла разрешите запуск в его свойствах. В GNOME для значка в трее может понадобиться расширение AppIndicator.

В Nowcast 2.2 для Linux предусмотрены графическое окно, каталог, три локальных профиля и три статуса. Для окна нужен Python 3 с Tk. Музыка определяется через MPRIS, а Discord подключается через локальный RPC. В Vesktop включите arRPC.

## Приватность

На Windows и Linux вход и разрешение на показ действуют отдельно. В модерации своего статуса видны текст, указанное название, обложка и ссылки. Для музыки передаётся только загруженная картинка. Названия песен, исполнители и подробности автоматической активности игр и приложений в эту форму не передаются. Одна картинка у одного пользователя хранится в модерации до шести часов независимо от числа треков. Для блокировок используются аккаунт и идентификатор установки. Черновики остаются на устройстве.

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

[Windows (C#)](src/) · [Linux (Go)](linux/) · [Сервер изображений и его настройка](server/vps/README_RU.md) · [Проверки CI](.github/workflows/check.yml)

## Помощь и обратная связь

По вопросам настройки пишите в [GitHub Discussions](https://github.com/playsin333/discord-nowcast/discussions) или в русскоязычный [Discord](https://discord.gg/udz3TTZgPD). Если что-то сломалось, [сообщите об ошибке](https://github.com/playsin333/discord-nowcast/issues/new?template=bug_ru.yml). Если плеер отсутствует или определяется неверно, заполните [форму для плеера](https://github.com/playsin333/discord-nowcast/issues/new?template=player_ru.yml).
