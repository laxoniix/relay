<p align="center"><img src="assets/relay.svg" width="76" alt="Relay mark"></p>

<h1 align="center">Relay</h1>
<p align="center"><strong>Run your Telegram channels from your desktop.</strong><br>
Write a post, choose the bot, and decide when it goes out.</p>

<p align="center">
<a href="#get-started">Get started</a> &nbsp; · &nbsp;
<a href="#desktop-builds">Desktop builds</a> &nbsp; · &nbsp;
<a href="cloud/README.md">24/7 scheduling</a> &nbsp; · &nbsp;
<a href="https://github.com/laxoniix/relay/releases">Releases</a>
</p>

![Relay on macOS showing a sample channel](docs/channel.png)

**Early desktop preview.** Relay runs locally by default. You need a Telegram bot and permission to post in your channel. You can explore the sample feed without a token. A cloud account and an AI key are optional.

## Get started

Use Node.js 24 or newer and npm. The first start downloads Electron.

```sh
git clone https://github.com/laxoniix/relay.git
cd relay
npm ci
npm start
```

1. Open **Channels → Explore sample channel** to see the interface, or choose **Connect bot** to get started with your own bot.
2. In [BotFather](https://t.me/BotFather), select an existing bot with `/mybots` or create one with `/newbot`. Paste its token only into the local connection dialog.
3. In Telegram, add the bot as a channel administrator with **Post Messages** permission. In Relay, enter the channel's public handle or numeric ID and verify access.
4. Try a private test channel first. Write a text post and choose **Publish now** or **Schedule**. For a recurring post, open **Automations**.

Already running another bot service? Publishing works without taking over updates. Relay does not replace an existing webhook. Turn on **Settings → Bots → Receive updates** only if no webhook or other polling client is using the bot. Telegram delivers pending updates to one consumer.

## A working day in Relay

| Task | Where |
| --- | --- |
| Read new channel posts, edit, pin or delete permitted posts | Channels |
| Hold a scheduled announcement for approval | Queue |
| Repeat a fixed text daily or weekly | Automations |
| Reply to incoming private messages | Inbox |
| Reuse a message across channels | Templates |
| Ask Gemini for a draft or a schedule to review | Settings → AI usage |
| Choose a language, theme, accent and density | Settings |
| Check stable GitHub releases automatically or on demand | Settings → Updates |

### Where schedules run

| Local · default | 24/7 · optional |
| --- | --- |
| Relay stays open and the computer stays awake. | Your own Cloudflare Worker runs explicitly selected text schedules. |
| No hosting account. Overdue jobs run once on wake. | One bot and channel per deployment. Requires your own credentials. |
| Approval and local-time repeats. | No desktop approval step. Repeats use fixed UTC intervals. |

See the [self-hosting guide](cloud/README.md) before enabling cloud delivery. Closing the window stops local scheduling. Disconnecting the app does not undeploy a Worker.

## Made for three languages

English is the default. Türkçe and right-to-left ئۇيغۇرچە are available in Settings. Translation feedback is welcome.

| Turkish | Uyghur |
| --- | --- |
| ![Turkish channel preview](docs/lang1.png) | ![Uyghur channel preview](docs/lang2.png) |

<details>
<summary>Appearance · laxoniix, Dark, White and Paper</summary>

![Appearance controls](docs/appearance.png)

| Dark | White | Paper |
| --- | --- | --- |
| ![Dark](docs/dark.png) | ![White](docs/white.png) | ![Paper](docs/paper.png) |

</details>

## Desktop builds

Build on the matching operating system. These are build targets, not a guarantee of a signed installer. Check [Releases](https://github.com/laxoniix/relay/releases) for published files. The updater checks once a day by default and never installs code automatically.

| Platform | Command | Output |
| --- | --- | --- |
| macOS · Apple Silicon | `npm run build:mac-arm64` | DMG |
| macOS · Intel | `npm run build:mac-intel` | DMG |
| Windows · x64 | `npm run build:windows` | NSIS installer |
| Linux · x64 | `npm run build:linux` | AppImage |

Run `npm test` for isolated scheduling, Telegram response, language, update and Worker tests. Run `npm run pack` for an unpacked local build. Packaging does not publish a release.

## Privacy and limits

- Bot tokens, optional Gemini keys and Worker access keys use Electron's [OS-backed safe storage](https://www.electronjs.org/docs/latest/api/safe-storage). Linux needs a working secret store. Relay refuses the plaintext fallback. Anyone with access to an unlocked account may still access its data.
- Local message history, jobs and templates are stored as ordinary user data. Protect the device. Never include credentials, real messages or workspace files in a public issue.
- Only explicit Gemini requests use your project. Its local counter limits attempts, separate from Google's provider quotas. Review generated text and times before scheduling.
- Relay retains up to 1,500 local messages. It cannot import full historical channel archives. Check Telegram before resending a failed or interrupted post.
- This version focuses on text. Photo and video publishing, managed-bot provisioning, a full visual workflow editor, local Codex integration and mobile apps are outside this build. The sample photo illustrates the feed.
- The local app has been exercised on Apple Silicon with simulated data. Verify your own channel and cloud setup before relying on it.

The sample photograph is [NASA ISS040-E-090540](https://images-assets.nasa.gov/image/iss040e090540/iss040e090540~medium.jpg). Relay is an independent project by [laxoniix](https://github.com/laxoniix) and is not affiliated with Telegram or NASA.
