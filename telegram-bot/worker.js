/* MLA Diary hearing-sheet bot — a free Cloudflare Worker.
   The munshi sends a photo of the daily hearing sheet to the Telegram bot.
   The bot reads it with Google Gemini (free tier) and replies with:
     - a short list to check,
     - the paste table (tap to copy), and
     - an "Open in diary" button that fills the diary's paste box.
   Nothing is written to the diary by the bot. The diary stays encrypted on the phone,
   and nothing is saved until someone checks the list and taps "Update diary".
   The bot never sees or sends fees.

   Secrets (Cloudflare → Worker → Settings → Variables and Secrets):
     TELEGRAM_TOKEN  from @BotFather
     GEMINI_KEY      from aistudio.google.com (free)
     HOOK_SECRET     any long word you make up (letters/numbers only)
     ALLOWED         Telegram chat ids allowed to use the bot, comma separated
   Optional:
     GEMINI_MODEL    default gemini-flash-latest
     DIARY_URL       default https://diary.mlabwp.com.pk/
   After saving secrets, open https://<your-worker>.workers.dev/setup?s=<HOOK_SECRET> once. */

const TG = (env, m) => 'https://api.telegram.org/bot' + env.TELEGRAM_TOKEN + '/' + m;
const GEM = 'https://generativelanguage.googleapis.com';
const HEAD = ['Case no', 'Case title', 'Court', 'Hearing date', 'Order', 'Next date', 'Next for'];
const KEYS = ['caseNo', 'title', 'court', 'd', 'order', 'next', 'stage'];

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname === '/setup') {
      if (!env.HOOK_SECRET || u.searchParams.get('s') !== env.HOOK_SECRET) return new Response('Wrong or missing secret.', { status: 403 });
      const r = await tg(env, 'setWebhook', { url: u.origin + '/tg', secret_token: env.HOOK_SECRET, allowed_updates: ['message'], drop_pending_updates: true });
      return new Response(r.ok ? 'Done. The bot is connected. Send it /start in Telegram.' : 'Telegram said: ' + (r.description || 'error'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    if (u.pathname === '/tg' && req.method === 'POST') {
      if (!env.HOOK_SECRET || req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== env.HOOK_SECRET) return new Response('no', { status: 403 });
      const upd = await req.json().catch(() => null);
      if (upd && upd.message) ctx.waitUntil(onMessage(env, upd.message).catch(e => console.log('bot error', e && e.stack || e)));
      return new Response('ok');
    }
    return new Response('MLA Diary bot', { status: 200 });
  }
};

async function onMessage(env, msg) {
  const chat = msg.chat.id;
  const allowed = String(env.ALLOWED || '').split(',').map(s => s.trim()).filter(Boolean);
  const ok = allowed.includes(String(chat));
  const text = (msg.text || '').trim();
  if (/^\/(start|id|help)\b/.test(text) || !ok) {
    return say(env, chat, ok
      ? 'Assalam o Alaikum. Send me a clear photo of the daily hearing sheet (one page per photo). I will reply with the next dates to paste into the MLA Diary.\nآج کی پیشیوں کے صفحے کی صاف تصویر بھیجیں۔'
      : 'This bot is private. Ask the advocate to add this chat number: ' + chat + '\nیہ بوٹ نجی ہے۔ ایڈووکیٹ صاحب کو یہ نمبر دیں: ' + chat);
  }
  let fileId = '', mime = 'image/jpeg';
  if (msg.photo && msg.photo.length) fileId = msg.photo[msg.photo.length - 1].file_id;
  else if (msg.document && /^image\//.test(msg.document.mime_type || '')) { fileId = msg.document.file_id; mime = msg.document.mime_type; }
  else if (msg.document && msg.document.mime_type === 'application/pdf') { fileId = msg.document.file_id; mime = 'application/pdf'; }
  if (!fileId) return say(env, chat, 'Please send a photo of the hearing sheet.\nبراہ کرم پیشیوں کے صفحے کی تصویر بھیجیں۔');

  await tg(env, 'sendChatAction', { chat_id: chat, action: 'typing' });
  const f = await tg(env, 'getFile', { file_id: fileId });
  if (!f.ok) return say(env, chat, 'Could not download the photo (it may be over 20 MB). Please send it again.');
  const img = await fetch('https://api.telegram.org/file/bot' + env.TELEGRAM_TOKEN + '/' + f.result.file_path);
  if (!img.ok) return say(env, chat, 'Could not download the photo. Please send it again.');
  const bytes = await img.arrayBuffer();

  let rows;
  try { rows = await readSheet(env, bytes, mime, msg.caption || ''); }
  catch (e) {
    const s = String(e && e.message || e);
    return say(env, chat, /429|quota|RESOURCE_EXHAUSTED/i.test(s)
      ? 'The free daily limit is used up. Please try again later, or send the photo to Claude.'
      : 'Sorry, I could not read this photo. Please send a clearer, straight photo in good light.\n(' + s.slice(0, 150) + ')');
  }
  if (!rows.length) return say(env, chat, 'I could not find any cases in this photo. Please send a clearer photo.');
  await reply(env, chat, rows);
}

async function readSheet(env, bytes, mime, caption) {
  const key = env.GEMINI_KEY;
  // 1) upload the image to Gemini's file store (streams bytes, keeps the Worker within free CPU limits)
  const start = await fetch(GEM + '/upload/v1beta/files', {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'X-Goog-Upload-Protocol': 'resumable', 'X-Goog-Upload-Command': 'start', 'X-Goog-Upload-Header-Content-Length': String(bytes.byteLength), 'X-Goog-Upload-Header-Content-Type': mime, 'content-type': 'application/json' },
    body: JSON.stringify({ file: { display_name: 'hearing-sheet' } })
  });
  const upUrl = start.headers.get('x-goog-upload-url');
  if (!upUrl) throw new Error('upload start ' + start.status + ' ' + (await start.text()).slice(0, 200));
  const up = await fetch(upUrl, { method: 'POST', headers: { 'X-Goog-Upload-Offset': '0', 'X-Goog-Upload-Command': 'upload, finalize', 'content-length': String(bytes.byteLength) }, body: bytes });
  const file = (await up.json()).file;
  if (!file || !file.uri) throw new Error('upload failed ' + up.status);
  try {
    const today = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10); // Pakistan time
    const prompt = `This is a photo of a Pakistani law office's daily hearing sheet (peshi / cause list), in Urdu and/or English, often handwritten, from Bahawalpur courts. Today is ${today}.
List every case row on the sheet. For each row give:
- caseNo: case / suit / FIR / bail number exactly as written (empty if none)
- title: case title in English letters, "Name v. Name" (transliterate Urdu names into English)
- court: court or judge as written, in English (e.g. "Civil Judge Ahmad", "ASJ-II", "Family Court")
- d: hearing date (the sheet's date if the row has none), DD-MM-YYYY
- order: what happened today, short English (empty if not written)
- next: next date of hearing, DD-MM-YYYY (empty if not written)
- stage: what the next date is for (e.g. "Evidence", "Arguments", "Reply"), short English
Use the year from the sheet; if a next date's year is missing, pick the nearest future year. Do not guess numbers you cannot read: leave them empty. Never invent cases.${caption ? '\nNote from the sender: ' + caption : ''}`;
    const body = {
      contents: [{ parts: [{ file_data: { mime_type: mime, file_uri: file.uri } }, { text: prompt }] }],
      generationConfig: {
        temperature: 0,
        responseMimeType: 'application/json',
        responseSchema: { type: 'ARRAY', items: { type: 'OBJECT', properties: Object.fromEntries(KEYS.map(k => [k, { type: 'STRING' }])), required: ['title'] } }
      }
    };
    const models = [env.GEMINI_MODEL || 'gemini-flash-latest', 'gemini-flash-lite-latest'];
    let last = '';
    for (const m of models) {
      const r = await fetch(GEM + '/v1beta/models/' + m + ':generateContent', { method: 'POST', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        const t = (((j.candidates || [])[0] || {}).content || {}).parts || [];
        const txt = t.map(p => p.text || '').join('').replace(/^```[a-z]*\s*|```\s*$/gi, '');
        const arr = JSON.parse(txt || '[]');
        return (Array.isArray(arr) ? arr : []).map(o => Object.fromEntries(KEYS.map(k => [k, clean(o[k])]))).filter(o => o.title || o.caseNo);
      }
      last = r.status + ' ' + JSON.stringify(j.error || j).slice(0, 200);
      if (![404, 429, 500, 503].includes(r.status)) break;
    }
    throw new Error(last);
  } finally {
    fetch(GEM + '/v1beta/' + file.name, { method: 'DELETE', headers: { 'x-goog-api-key': key } }).catch(() => {});
  }
}

const clean = v => String(v == null ? '' : v).replace(/[|\t\r\n]+/g, ' ').trim();
const escH = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function table(rows) {
  const line = a => '| ' + a.join(' | ') + ' |'; // edge pipes keep empty cells in place for the diary's reader
  return [line(HEAD), line(HEAD.map(() => '---')), ...rows.map(r => line(KEYS.map(k => r[k])))].join('\n');
}
function b64url(s) {
  const b = new TextEncoder().encode(s); let bin = '';
  for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function reply(env, chat, rows) {
  const list = rows.map((r, i) => `${i + 1}. ${escH(r.title || r.caseNo)}${r.caseNo && r.title ? ' (' + escH(r.caseNo) + ')' : ''} → ${r.next ? '<b>' + escH(r.next) + '</b>' : 'no next date'}${r.stage ? ', ' + escH(r.stage) : ''}`);
  const tbl = table(rows);
  const url = (env.DIARY_URL || 'https://diary.mlabwp.com.pk/') + '#hear=' + b64url(tbl);
  const head = `<b>${rows.length} case${rows.length === 1 ? '' : 's'} read.</b> Please check against the sheet:\n`;
  const tail = '\n\nTap <b>Open in diary</b>, unlock, tap Read, check, then Update diary. Or copy the table below and paste it in Settings → Hearing updates.';
  // summary (split if long)
  let chunk = head;
  for (const l of list) { if ((chunk + l).length > 3800) { await say(env, chat, chunk, true); chunk = ''; } chunk += l + '\n'; }
  const kb = url.length <= 8000 ? { inline_keyboard: [[{ text: 'Open in diary / ڈائری میں کھولیں', url }]] } : undefined;
  let r = await tg(env, 'sendMessage', { chat_id: chat, text: chunk + tail, parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: kb });
  if (!r.ok && kb) await say(env, chat, chunk + tail, true);
  // paste table, tap to copy (split into pieces that each keep the header)
  const lines = tbl.split('\n'), hdr = lines.slice(0, 2);
  let part = [...hdr];
  for (const l of lines.slice(2)) {
    if ((part.join('\n') + l).length > 3800) { await say(env, chat, '<pre>' + escH(part.join('\n')) + '</pre>', true); part = [...hdr]; }
    part.push(l);
  }
  await say(env, chat, '<pre>' + escH(part.join('\n')) + '</pre>', true);
}

async function say(env, chat, text, html) {
  return tg(env, 'sendMessage', { chat_id: chat, text, ...(html ? { parse_mode: 'HTML' } : {}), disable_web_page_preview: true });
}
async function tg(env, method, body) {
  const r = await fetch(TG(env, method), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return r.json().catch(() => ({ ok: false }));
}
