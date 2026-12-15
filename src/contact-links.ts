export const EMAIL = "contact.paysagisteure@gmail.com";
export const PHONE = "0779118775";
export const PHONE_DISPLAY = "07 79 11 87 75";
export const PHONE_SECONDARY = "06 20 12 05 49";
export const PHONE_SECONDARY_NUMBER = "0620120549";
export const CONTACT_NUMBERS = [
  { value: PHONE, label: PHONE_DISPLAY, name: "Ligne principale" },
  { value: PHONE_SECONDARY_NUMBER, label: PHONE_SECONDARY, name: "Ligne secondaire" },
] as const;

export function whatsappLink(phone: (typeof CONTACT_NUMBERS)[number]["value"], body: string) {
  const target = new URL(`https://wa.me/33${phone.slice(1)}`);
  target.searchParams.set("text", body);
  return target.href;
}

export function smsLink(phone: string, body: string, agent: string, touch = false) {
  const apple = /iPhone|iPad|iPod/i.test(agent) || (touch && /Macintosh/.test(agent));
  return `sms:+33${phone.slice(1)}${apple ? "&" : "?"}body=${encodeURIComponent(body)}`;
}

export function callbackMessage(value: string) {
  const phone = value.trim();
  if (!/^\+?[\d .()-]+$/.test(phone)) return null;
  const digits = phone.replace(/\D/g, "");
  if (!(phone.startsWith("+") || phone.startsWith("00")
    ? /^[1-9]\d{7,14}$/.test(digits.replace(/^00/, ""))
    : /^0[1-9]\d{8}$/.test(digits))) return null;
  return `Bonjour Paysagist’Eure, je souhaiterais être rappelé(e) pour parler de mon projet. Vous pouvez me joindre au ${phone}. Merci !`;
}

export function messageLinks(subject: string, body: string, phone: string, agent: string, touch = false) {
  const apple = /iPhone|iPad|iPod/i.test(agent) || (touch && /Macintosh/.test(agent));
  const android = /Android/i.test(agent);
  const emailQuery = new URLSearchParams({ to: EMAIL, su: subject, body });
  const gmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&${emailQuery}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmail = apple
    ? `googlegmail:///co?to=${encodeURIComponent(EMAIL)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : android
      ? `intent:${mail.slice("mailto:".length)}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(gmailWeb)};end`
      : gmailWeb;
  return { gmail, gmailWeb, mail, sms: smsLink(phone, body, agent, touch) };
}
