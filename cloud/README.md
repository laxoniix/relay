# Optional 24/7 scheduling

Skip this directory to run Teleforge locally. This Worker handles **scheduled text for one channel per deployment**. It does not poll Telegram, replace an existing webhook or run an AI service. No shared Teleforge server exists.

## Set up a private scheduler

1. Connect a bot in Teleforge and verify that it can publish to the channel. Note its numeric channel ID. If you connected using a public handle, the ID is shown in the hosting settings.
2. Install Node 24, create your own Cloudflare account and open a terminal in this folder. Use the [D1 guide](https://developers.cloudflare.com/d1/get-started/) if this is your first Worker.
3. Sign in and create the database.

```sh
npx wrangler@4 login
npx wrangler@4 d1 create teleforge-scheduler
```

Copy the resulting database ID into the existing binding in `wrangler.toml`. Keep the binding name `DB`. Do not commit personal configuration. Apply the schema and deploy.

```sh
npx wrangler@4 d1 execute teleforge-scheduler --remote --file=schema.sql
npx wrangler@4 deploy
npx wrangler@4 secret put CHANNEL_ID
npx wrangler@4 secret put BOT_TOKEN
npx wrangler@4 secret put ACCESS_KEY
```

Enter values at the private prompts. Use the numeric channel ID including its minus sign, the same BotFather token and a unique random access key of at least 32 characters from a password manager. Keep the access key private. Anyone with it can schedule or cancel posts for this deployment. Never put secrets in source, screenshots or support issues.

4. In **Settings → Hosting**, select the matching bot and channel, enter your own HTTPS workers.dev origin and the same access key. Select **Connect Worker**. Teleforge verifies the bot and channel before saving the connection.
5. Schedule a test post in a private channel. Explicitly select **24/7 cloud**. Leave approval off. In Queue, refresh cloud status to see the outcome.

## Limits and recovery

The trigger runs once per minute and processes up to eight due jobs per run. Repeats use 24-hour or seven-day intervals in UTC. Local schedules follow the computer's clock. The remote database stores queued text in plain form and clears the body of a completed single send. Repeating posts retain their content. Status queries return up to 1,000 jobs.

A timeout can leave delivery uncertain. Inspect Telegram before resending. An interrupted Worker can leave a job in the sending state. Check it manually in D1. Automatic retries are deliberately disabled. Cancel remote schedules before disconnecting or uninstalling. Removing the app does not stop a deployed Worker.

Check [Cloudflare's usage limits](https://developers.cloudflare.com/workers/platform/limits/) for your own account. No hosting plan is included.
