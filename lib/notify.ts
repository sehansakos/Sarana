import { intlPhone } from "./format";

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const r = await fetch(url, {
    method: "POST", signal: AbortSignal.timeout(8000),
    headers: { "Content-Type": "application/json", Accept: "application/json", ...headers }, body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`${new URL(url).host} answered ${r.status}`);
}

// Messages are extras: if one fails, the job itself must still go through.
export async function sms(phone: string, message: string) {
  const key = process.env.TEXTLK_API_KEY, sender = process.env.TEXTLK_SENDER_ID;
  if (!key || !sender) return;
  const type = /^[\x20-\x7e\n]*$/.test(message) ? "plain" : "unicode";
  await post("https://app.text.lk/api/v3/sms/send", { recipient: intlPhone(phone), sender_id: sender, type, message },
    { Authorization: `Bearer ${key}` }).catch((e) => console.error("SMS not sent:", e.message));
}
export async function alertTeam(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  await post(`https://api.telegram.org/bot${token}/sendMessage`, { chat_id: chat, text })
    .catch((e) => console.error("Telegram alert not sent:", String(e.message).replace(token, "***")));
}
