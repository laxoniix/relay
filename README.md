<p align="center"><img src="assets/teleforge.svg" width="76" alt="Teleforge mark"></p>

<h1 align="center">Teleforge</h1>
<p align="center"><strong>Run your Telegram channels from your desktop.</strong><br>
Write a post, choose the bot, and decide when it goes out.</p>

<p align="center">
<a href="#download">Download</a> &nbsp; · &nbsp;
<a href="#desktop-builds">Desktop builds</a> &nbsp; · &nbsp;
<a href="cloud/README.md">24/7 scheduling</a> &nbsp; · &nbsp;
<a href="https://github.com/laxoniix/teleforge/releases">Releases</a>
</p>

![Teleforge on macOS showing a sample channel](docs/channel.png)

**Formerly Relay.** Quit the old app before launching Teleforge. Your existing local profile stays in place. macOS may ask for Keychain access after the upgrade. The repository is now [laxoniix/teleforge](https://github.com/laxoniix/teleforge). If you use 0.3.1 or earlier, download the new installer manually once to switch the updater to the new address.

**Desktop preview.** Teleforge runs locally by default. You need a Telegram bot and permission to post in your channel. You can explore the sample feed without a token. A cloud account and an AI key are optional.

## Download

[macOS Apple Silicon](https://github.com/laxoniix/teleforge/releases/latest/download/Teleforge-mac-arm64.dmg) · [macOS Intel](https://github.com/laxoniix/teleforge/releases/latest/download/Teleforge-mac-x64.dmg) · [Windows x64](https://github.com/laxoniix/teleforge/releases/latest/download/Teleforge-windows-x64.exe) · [Linux x64](https://github.com/laxoniix/teleforge/releases/latest/download/Teleforge-linux-x64.AppImage)

[Release notes](https://github.com/laxoniix/teleforge/releases/latest) · [SHA-256 checksums](https://github.com/laxoniix/teleforge/releases/latest/download/SHA256SUMS.txt)

The Mac apps are ad hoc signed and not notarized. The Windows installer does not have a publisher signature. On Linux, mark the AppImage executable. You can also build locally from the tagged source.

## Get started

<details>
<summary>Build from source with Node.js 24 or newer and npm</summary>

The first start downloads Electron.

```sh
git clone https://github.com/laxoniix/teleforge.git
cd teleforge
npm ci
npm start
```

</details>

1. Open **Channels → Explore sample channel** to see the interface, or choose **Connect bot** to get started with your own bot.
2. In [BotFather](https://t.me/BotFather), select an existing bot with `/mybots` or create one with `/newbot`. Paste its token only into the local connection dialog.
3. In Telegram, add the bot as a channel administrator with **Post Messages** permission. In Teleforge, paste a public or private post link, a public handle or a numeric ID and verify access.
4. Try a private test channel first. Write a text post and choose **Publish now** or **Schedule**. For a recurring post, open **Automations**.

Already running another bot service? Publishing works without taking over updates. Teleforge does not replace an existing webhook. Turn on **Settings → Bots → Receive updates** only if no webhook or other polling client is using the bot. Telegram delivers pending updates to one consumer.

## Conversations

The Inbox keeps a separate thread for each combination of bot and Telegram chat. Search names, messages or handles, or select a single bot. Press Enter to send and Shift+Enter to start a new line. Use **+** for attachments or AI drafting. Switching conversations keeps unsent text in memory until you close the app. Unread badges are local to Teleforge.

![Teleforge Inbox with fictional conversations](docs/inbox.png)

## Start with a template

Open **Templates** or **Automations → Browse templates**. No bot is required to explore the library, edit a copy or save a paused workflow.

![Teleforge template library](docs/templates.png)

- **Workflows** includes a news roundup, feed translation, morning digest draft, student resources, welcomes, support replies, launch alerts and website updates. Feed examples use NASA’s public RSS feed. Change the source, estimate and destination before enabling.
- **Messages** includes six editable starters for news, classes, events, releases, questions and schedule changes.
- **My messages** keeps your own saved text separate. Choosing a built-in template never overwrites it or publishes a post.

## Build an automation

![Automation studio with Codex, cost estimate and editable steps](docs/builder.png)

Open **Automations → Build with AI**. Try “Check AI sources for news”. Select **Use suggested sources** for a link-only starting point or **Generate workflow** for a model-assisted draft. The source chooser offers eight preset feeds and accepts your own public RSS or Atom URLs. The app only uses URLs from this catalog, your existing settings or your prompt. Check live headlines to preview the first available story. This check contacts the selected sites without sending their headlines to your AI provider.

Click a Translate step to choose from 22 languages or enter another language and script. Add a **Custom AI step** for text instructions such as “Explain one technical term in plain language”. Drag these steps into the desired order in Visual. Custom instruction text stays out of exported templates.

For a more specific workflow, try:

> Check https://www.nasa.gov/feed/ every 30 minutes. Keep stories about space, skip duplicates, summarize each in Turkish and send the original link with it. Hold every post for review.

1. Pick your destination. Generate a workflow, review the proposed changes and refine it with another prompt. A model cannot choose a different bot or destination.
2. Switch to **Simple** to edit every setting, or **Visual** to reorder AI operations and add a delivery branch. The three modes share a draft. Save it paused before leaving the editor.
3. Select **Test run** to preview a sample, filter, duplicate, withdrawal or quota failure. Tests do not publish. Running real AI steps is a separate opt-in.
4. Review the bot, destination and delivery rule, then choose **Enable**. Pausing or replacing a workflow discards pending unprocessed events. Existing reviews remain in Queue.

| Trigger | Behavior |
| --- | --- |
| RSS or Atom | Up to six public HTTPS feeds. First sync considers only the newest entry for review. A delay rechecks that the item is still in the feed. |
| Daily schedule | Local wall clock. Use the ordinary Schedule command for a one-time or weekly post. |
| Keyword | Replies in the originating private chat. Requires incoming updates. |
| Welcome | Responds to private `/start` or new group members visible to the bot. |
| Local webhook | Enable the flow, then open Webhook details. POST JSON with `title`, `body`, `link` and an optional unique `key` using the displayed Authorization header. Binds only to 127.0.0.1 on port 47825. |

Filters run before AI. Use `{title}`, `{body}`, `{name}`, `{link}` and `{date}` in the message. AI output replaces `{body}`. If you omit it with AI steps enabled, Teleforge uses the generated text alone. A branch matches text and changes delivery to draft, review or immediate publishing. Treat feed and incoming text as untrusted. Keep approval enabled for public or sensitive channels.

### Choose a provider

![AI providers and example activity](docs/providers.png)

Use **Settings → AI usage** to set a default, then choose a different provider for any workflow. The CLI programs are optional and installed separately.

| Provider | Setup |
| --- | --- |
| [Codex CLI](https://developers.openai.com/codex/cli/) | Run `codex login` |
| [Claude Code CLI](https://code.claude.com/docs/en/setup) | Run `claude auth login` |
| [Antigravity CLI](https://antigravity.google/docs/cli/) | Run `agy login` |
| Gemini API | Enter your own Google AI Studio key in Settings |

Use a current CLI version with structured output support. Restart Teleforge after installing a CLI, then select **Check sign-in**. A provider can keep its own history and apply usage limits. Teleforge runs CLI requests in temporary directories and passes prompts on standard input.


Gemini fallback is opt-in. All four providers process the data sent to them remotely. Local CLI sign-in does not mean offline inference. A workflow prompt includes its current draft. Automatic AI steps send the event text and your instructions to the selected provider. Never include secrets in prompts or feed URLs.

Teleforge counts requests for information only, with no daily cutoff. The display resets at midnight UTC. Your provider’s own usage limits and pricing apply. Usage counts provider attempts separately from cache hits. For example, 500 incoming articles filtered to 20 with two combined tasks cost an estimated 20 calls per day before cache hits. Actual use depends on matching events and fallback. Failed AI jobs stay held for manual editing in Queue. Fixed rules can continue with zero AI calls. Template export includes only trigger and step types, ordering, flags and counts.

### Managed bots

Connect your own manager under **Settings → Bots**. Enable Bot Management Mode through BotFather and incoming updates in Teleforge. Choose **Create a managed bot**, enter a name and username, and verify the manager before confirming in Telegram. Back in Teleforge, refresh, verify the owner and import the child bot. Teleforge retrieves the token and checks the child identity before storing it. No shared manager is operated by this project. See [Telegram’s managed bot documentation](https://core.telegram.org/bots/features#managed-bots).

### Publish media

Use **Attach media** in New post, Schedule or Reply. Select up to ten files together. Photos (JPEG or PNG) and MP4 videos can share an album. Send MP3/M4A audio and documents in separate groups, and GIFs individually. Limits are 10 MB per photo, 50 MB per other file and 1,024 characters per caption. Photos have thumbnail previews. Scheduled attachments are copied into local app data. Single sends release those copies after success. Failed or repeating jobs retain their files until removed.

| Create through Telegram | Compose a photo post |
| --- | --- |
| ![Managed bot setup](docs/managed.png) | ![Photo preview](docs/media.png) |

## A working day in Teleforge

| Task | Where |
| --- | --- |
| Read new channel posts, edit, pin or delete permitted posts | Channels |
| Hold a scheduled announcement for approval | Queue |
| Repeat a fixed text daily or weekly | Automations |
| Reply to incoming private messages | Inbox |
| Reuse a message across channels | Templates |
| Configure Codex, Claude Code, AGY or Gemini for drafting and workflows | Settings → AI usage |
| Choose a language, theme, accent and density | Settings |
| Check stable GitHub releases automatically or on demand | Settings → Updates |

### Where schedules run

| Local · default | 24/7 · optional |
| --- | --- |
| Teleforge stays open and the computer stays awake. | Your own Cloudflare Worker runs explicitly selected text schedules. |
| No hosting account. Overdue jobs run once on wake. | One bot and channel per deployment. Requires your own credentials. |
| Approval and local-time repeats. | No desktop approval step. Repeats use fixed UTC intervals. |

Use **Settings → Hosting → Setup guide** to export the required Worker files and follow the instructions in the app. A [reference copy](cloud/README.md) is available here. Closing the window stops local scheduling. Disconnecting the app does not undeploy a Worker.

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

Build on the matching operating system. With automatic checks enabled, Teleforge checks at launch and daily. A new version shows an alert. Later hides that alert for 24 hours. Downloads and installation are manual.

| Platform | Command | Output |
| --- | --- | --- |
| macOS · Apple Silicon | `npm run build:mac-arm64` | DMG |
| macOS · Intel | `npm run build:mac-intel` | DMG |
| Windows · x64 | `npm run build:windows` | NSIS installer |
| Linux · x64 | `npm run build:linux` | AppImage |

Run `npm test` for isolated scheduling, Telegram response, language, update and Worker tests. Run `npm run pack` for an unpacked local build. Packaging does not publish a release.

### Publishing a version

On a reviewed commit, update the version in both npm files. Optionally add release notes in `.github/notes/vX.Y.Z.md`. Push a matching `vX.Y.Z` tag to run [Publish Teleforge](.github/workflows/release.yml). Normal branch pushes produce test builds only. The release workflow verifies the tag, tests the code, builds all four packages and publishes their SHA-256 checksums together. A failed build blocks publication.

## Privacy and limits

- Bot tokens, optional Gemini keys and Worker access keys use Electron's [OS-backed safe storage](https://www.electronjs.org/docs/latest/api/safe-storage). Linux needs a working secret store. Teleforge refuses the plaintext fallback. Anyone with access to an unlocked account may still access its data.
- Local message history, jobs and templates are stored as ordinary user data. Protect the device. Never include credentials, real messages or workspace files in a public issue.
- AI cache entries, queued content and drafts are ordinary local data. Disable caching to clear cached responses. Provider rate limits apply separately.
- Teleforge retains up to 1,500 local messages. It cannot import full historical channel archives. Check Telegram before resending a failed or interrupted post.
- Media scheduling and automation workflows run on the desktop. The optional Worker only handles explicitly scheduled text. Teleforge does not mirror incoming media files or provide a mobile app.
- The Apple Silicon build was exercised with real Codex prompts and simulated Telegram responses. Verify delivery on a private test channel before relying on it.

The sample photograph is [NASA ISS040-E-090540](https://images-assets.nasa.gov/image/iss040e090540/iss040e090540~medium.jpg). Teleforge is an independent project by [laxoniix](https://github.com/laxoniix) and is not affiliated with Telegram or NASA.

## License

Teleforge is available under the [MIT License](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.txt) for bundled dependencies and the sample photograph.
