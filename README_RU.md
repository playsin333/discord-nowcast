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

**[Скачать для Windows с сайта](https://app.discord-nowcast.online/)** · **[Скачать с GitHub](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe)** · [Переносная версия](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) · [Linux](#linux)

[Nowcast 2.2.7](https://github.com/playsin333/discord-nowcast/releases/latest) · [Каталог профилей](https://app.discord-nowcast.online/catalog) · [Настройки и диагностика](docs/guide_RU.md) · [История версий](https://github.com/playsin333/discord-nowcast/releases)

## Что изменилось в 2.2.7

На Windows и Linux можно [подключить Spotify с телефона](docs/guide_RU.md#spotify-с-телефона). Вставьте в Nowcast публичный Client ID личного приложения Spotify. В браузере на ПК войдите в тот же аккаунт, что и на телефоне. Оставьте Nowcast и настольный Discord открытыми.

Для музыки с компьютера подключать аккаунт Spotify не нужно.

Если основной адрес недоступен, откройте [сайт .online](https://app.discord-nowcast.online/install) и выберите **Только .online** в приложении. Ваш аккаунт работает с обоими адресами.

## Что увидят в профиле

- Nowcast показывает название и исполнителя из плеера. Альбом, обложка и шкала времени появляются, если есть нужные данные. По умолчанию на паузе статус исчезает.
- Среди распознаваемых источников — Spotify, SoundCloud, Яндекс Музыка, Telegram, YouTube и Twitch. Локальный файл тоже подойдёт, если плеер передаёт системе сведения о треке. Если определить сайт во вкладке не удалось, в статусе может появиться название браузера.
- Кнопка поиска помогает другим найти трек. Вместо альбома можно показывать текущую строку песни. Ещё можно выбрать свой статус «Слушает», «Смотрит» или «Играет» с текстом и картинкой.

## Системные требования

| Платформа | Источник данных | Настройки |
| --- | --- | --- |
| Windows 10 (1809+) / 11 · .NET Framework 4.8 | Медиасессии Windows для музыки с ПК или Spotify с телефона | Предпросмотр и настройки в приложении |
| Linux · x86-64 / ARM64 | Графический сеанс с D-Bus. Для музыки с ПК нужен MPRIS, для Spotify с телефона — браузер | Для окна нужен Python 3 с Tk |

Запустите настольный Discord в том же сеансе пользователя. В Discord откройте **Настройки пользователя → Конфиденциальность активности** и разрешите показывать активность. Веб-версия Discord не принимает локальные обновления Rich Presence.

## Windows

1. Скачайте [Nowcast.exe](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast.exe) и запустите установщик. Для переносной версии распакуйте [ZIP](https://github.com/playsin333/discord-nowcast/releases/latest/download/Nowcast-Windows.zip) целиком и откройте Nowcast.exe из папки Nowcast.
2. Откройте настольный Discord. В Nowcast нажмите «Войти» и завершите вход в браузере. Включите музыку, проверьте трек в предпросмотре и нажмите «Включить показ».
3. Перед ручным обновлением полностью закройте Nowcast через меню в трее. Проверьте версию и [контрольные суммы SHA-256](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt) из того же выпуска.

Для установки Nowcast 2.2.7 выберите готовые файлы в **Assets**. В автоматических архивах **Source code** лежит открытый проект версии 1.7.2. Исходники клиента 2.2.7 в эти архивы не входят.

## Linux

**[Установка на Arch Linux](#arch-linux)** · [Консольные команды](#консольные-команды)

Выполните `uname -m`, чтобы узнать архитектуру процессора. Для DEB, RPM и отдельных файлов сверьте [SHA-256](https://github.com/playsin333/discord-nowcast/releases/latest/download/SHA256SUMS.txt). Команды для проверки PKGBUILD приведены ниже.

| Система | x86-64 | ARM64 |
|---|---|---|
| Arch Linux / Arch Linux ARM | [PKGBUILD](https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD) | [PKGBUILD](https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD) |
| Debian / Ubuntu | [DEB · amd64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast_amd64.deb) | [DEB · arm64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast_arm64.deb) |
| Fedora / RPM | [RPM · x86_64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.x86_64.rpm) | [RPM · aarch64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast.aarch64.rpm) |
| Отдельный файл | [amd64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast-linux-amd64) | [arm64](https://github.com/playsin333/discord-nowcast/releases/latest/download/discord-nowcast-linux-arm64) |

Откройте DEB или RPM в менеджере пакетов. Для отдельного файла разрешите запуск в его свойствах. В GNOME для значка в трее может понадобиться расширение AppIndicator.

В Nowcast 2.2 для Linux предусмотрены графическое окно, каталог, три локальных профиля и три статуса. Для окна нужен Python 3 с Tk. Для музыки с ПК используется MPRIS, для связи с Discord — локальный RPC. В Vesktop включите arRPC.

### Arch Linux

Один [PKGBUILD для Nowcast 2.2.7](https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD) подходит для `x86_64` и `aarch64`. Он скачивает официальный DEB для вашей архитектуры, проверяет SHA-256 и собирает пакет `discord-nowcast-bin` для pacman. В архиве **Source code** лежит версия 1.7.2.

Если старая версия запущена, закройте её через меню в трее. Откройте терминал от обычного пользователя и скачайте PKGBUILD в отдельную папку.

```sh
sudo pacman -S --needed base-devel
mkdir -p ~/nowcast-2.2.7
cd ~/nowcast-2.2.7
curl -fL -o PKGBUILD https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/PKGBUILD &&
curl -fL -o SHA256SUMS.txt https://github.com/playsin333/discord-nowcast/releases/download/v2.2.7/SHA256SUMS.txt &&
grep -E '^[0-9a-f]{64}  PKGBUILD$' SHA256SUMS.txt | sha256sum -c -
```

Продолжайте, только если проверка прошла успешно. Просмотрите файл командой `less PKGBUILD` (выход по `q`). Запустите `makepkg` без `sudo` в той же папке. Ключ `-s` устанавливает недостающие зависимости (`ca-certificates`, `dbus`, `python`, `tk`, `xdg-utils`), а `-i` устанавливает собранный пакет.

```sh
makepkg -si
discord-nowcast --version
discord-nowcast
```

Откройте настольный Discord. В Nowcast нажмите **Войти** и завершите вход в браузере. Включите трек в плеере с поддержкой MPRIS или [подключите Spotify с телефона](docs/guide_RU.md#spotify-с-телефона). Когда трек появится в окне Nowcast, нажмите **Включить показ** и ознакомьтесь с условиями.

После установки русскую справку можно открыть командой `less /usr/share/doc/discord-nowcast-bin/README.ru.txt`. Если окно не открывается, проверьте Tk командой `python3 -m tkinter`. Должно появиться тестовое окно.

### Консольные команды

Команды для Nowcast 2.2.7 в Linux. Если вы скачали отдельный файл, замените `discord-nowcast` на `./discord-nowcast-linux-amd64` или `./discord-nowcast-linux-arm64` в папке загрузки.

| Команда | Действие |
|---|---|
| `discord-nowcast` | Открыть окно Nowcast. |
| `discord-nowcast --help` | Вывести справку в терминале. |
| `discord-nowcast --version` | Показать установленную версию. |
| `discord-nowcast --route=online` | Подключаться к Nowcast через .online. Доступны также `--route=auto` и `--route=ru`. |
| `discord-nowcast --diagnostics` | Проверить, видит ли Nowcast плееры MPRIS и сокеты Discord. |
| `discord-nowcast --support-id` | Показать идентификатор установки для поддержки. |
| `discord-nowcast --background` | Запустить в трее без открытия окна. |
| `discord-nowcast --no-tray` | Запустить без окна и трея. Сначала войдите и включите показ через окно. Для остановки нажмите Ctrl+C. |
| `discord-nowcast --share-activity` | Запустить клиент после входа и дать согласие на показ активности и [модерацию](#приватность). |
| `discord-nowcast --stop-sharing` | Выключить показ и прекратить новые отправки на модерацию. |

Настройки по умолчанию хранятся в `~/.config/discord-nowcast/config.json`. Для проверки соединения с сервисом нажмите **Связь** в окне Nowcast.

## Приватность

На Windows и Linux вход и разрешение на показ действуют отдельно. В модерации своего статуса видны текст, указанное название, обложка и ссылки. Для музыки передаётся только загруженная картинка. Названия песен, исполнители и подробности автоматической активности игр и приложений в эту форму не передаются. Одна картинка у одного пользователя хранится в модерации до шести часов независимо от числа треков. Для блокировок используются аккаунт и идентификатор установки. Черновики остаются на устройстве.

При новом согласии на показ в Windows владелец сервиса может до 30 дней проверить материал, за который запретили показ. Это выбранный статус с текстом, настройкой таймера, ссылками и картинкой или отдельно загруженная музыкальная обложка. Для прежних согласий сохраняется исходный предел в шесть часов. Статус публичного профиля, снятый модератором, доступен владельцу до 30 дней с момента снятия.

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

## Лицензия

До 1.5.x включительно действует MIT. Начиная с 1.6.0 запрещено использовать Nowcast для создания других программ без письменного разрешения playsin333. [Полные условия](LICENSE)
