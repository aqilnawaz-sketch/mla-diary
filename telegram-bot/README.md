# Hearing sheet bot (free)

You (and later the munshi) send a photo of the day's hearing sheet to a private Telegram bot.
The bot reads it and replies with:

1. a short numbered list to check against the sheet,
2. an **Open in diary** button, and
3. the paste table (tap it to copy).

**Open in diary** opens the MLA Diary with the table already in *Settings → Hearing updates*.
Unlock, tap **Read**, check the list, then tap **Update diary**. Nothing is saved until then.

The bot never touches the diary itself. The diary stays encrypted on the phone, and the bot never sees fees.

## What it costs
Nothing. Telegram bots are free, Cloudflare Workers are free (100,000 requests a day),
and Google Gemini's free tier reads a few hundred photos a day at no charge.

**Privacy note:** on Gemini's free tier Google may use the photos to improve its products,
and people at Google may read them. If that is a concern, turn on billing for the key
(pay per use, roughly a rupee or two per sheet), and Google then does not use the data.

## One-time setup (about 15 minutes)

### 1. Make the bot (Telegram)
1. In Telegram, open **@BotFather** and send `/newbot`.
2. Give it a name (e.g. *MLA Diary Bot*) and a username ending in `bot`.
3. BotFather sends a long **token**. Keep it for step 3. Don't share it in any chat.

### 2. Get a free Gemini key (Google)
1. Open **aistudio.google.com** and sign in with a Google account.
2. Click **Get API key → Create API key**. Keep it for step 3.

### 3. Put the bot online (Cloudflare, the same account as the diary website)
1. Cloudflare dashboard → **Workers & Pages → Create → Create Worker** → name it `mla-bot` → **Deploy**.
2. Click **Edit code**, delete everything, paste all of [`worker.js`](worker.js), click **Deploy**.
3. Go to the worker's **Settings → Variables and Secrets → Add**, type **Secret**, and add:
   - `TELEGRAM_TOKEN` = the BotFather token
   - `GEMINI_KEY` = the Gemini key
   - `HOOK_SECRET` = any long word you make up, letters and numbers only (e.g. `Bwp2026diaryXyz`)
   - `ALLOWED` = leave as `0` for now
4. Open this address once in a browser (your worker address is shown on its page):
   `https://mla-bot.<your-name>.workers.dev/setup?s=<your HOOK_SECRET>`
   It should say **Done. The bot is connected.**

### 4. Allow your own phone
1. On your phone, open the bot in Telegram and send `/start`.
2. The bot replies with a **chat number**.
3. Put that number in `ALLOWED` and save. Now only you can use the bot.

**Adding the munshi later:** the munshi sends `/start` to the bot, gets their own chat number, and you add it to `ALLOWED` after yours with a comma (e.g. `123456789,987654321`). To remove them, delete their number.

Anyone not in `ALLOWED` only gets "This bot is private".

## Daily use
- Send one clear, straight photo per page. Several pages = several photos.
- You can add a caption to help, e.g. `Date 15-12-2026, Civil Courts Bahawalpur`.
- Always check the list against the sheet before tapping **Update diary**.

## Optional settings
- `GEMINI_MODEL`: a different Gemini model id (default `gemini-flash-latest`; it falls back to `gemini-flash-lite-latest` when the daily limit is hit).
- `DIARY_URL`: the diary address (default `https://diary.mlabwp.com.pk/`).
