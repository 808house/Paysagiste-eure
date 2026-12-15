import { FormEvent, useId, useRef, useState } from "react";
import { callbackMessage, PHONE, PHONE_DISPLAY, smsLink } from "./contact-links";
import { Icon } from "./icon";

export default function CallbackButton({ className = "" }: { className?: string }) {
  const titleId = useId();
  const hintId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<{ body: string; href: string }>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = input.current;
    if (!field) return;
    const body = callbackMessage(field.value);
    if (!body) {
      field.setCustomValidity("Saisissez un numéro français à 10 chiffres ou un numéro au format international.");
      field.reportValidity();
      return;
    }
    const href = smsLink(PHONE, body, navigator.userAgent, navigator.maxTouchPoints > 1);
    setDraft({ body, href });
    window.location.href = href;
  }

  return <>
    <button ref={opener} type="button" aria-haspopup="dialog" className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-white/55 px-4 py-2 text-sm font-bold text-white hover:bg-white/15 ${className}`} onClick={() => {
      setDraft(undefined);
      if (input.current) {
        input.current.value = "";
        input.current.setCustomValidity("");
      }
      dialog.current?.showModal();
      input.current?.focus();
    }}>
      <Icon name="phone" size={18} /> Être rappelé
    </button>
    <dialog ref={dialog} aria-labelledby={titleId} onClose={() => opener.current?.focus()} className="m-auto max-h-[calc(100dvh-2rem)] w-[min(27rem,calc(100%_-_2rem))] overflow-y-auto rounded-2xl bg-[#faf8f2] text-[#17221d] shadow-2xl backdrop:bg-[#09251a]/75">
      <header className="flex items-center justify-between gap-3 bg-[#123727] px-5 py-4 text-white">
        <h2 className="font-sans text-lg leading-tight" id={titleId}>Être rappelé</h2>
        <button type="button" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/50" aria-label="Fermer la demande de rappel" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
      </header>
      <form className="grid gap-4 p-5 text-sm" onSubmit={submit}>
        <label className="grid gap-2 font-bold">Votre numéro de téléphone
          <input ref={input} type="tel" inputMode="tel" autoComplete="tel" required maxLength={26} aria-describedby={hintId} placeholder="Ex. 06 12 34 56 78" onChange={(event) => {
            event.currentTarget.setCustomValidity("");
            setDraft(undefined);
          }} className="min-h-12 w-full rounded-lg border border-[#81978a] bg-white px-3 text-base font-normal focus-visible:outline-[#123727]" />
        </label>
        <p id={hintId} className="leading-relaxed text-[#45584d]">Votre demande sera préparée dans Messages à destination du {PHONE_DISPLAY}. Vous confirmez l’envoi depuis votre application.</p>
        <button type="submit" className="flex min-h-12 items-center justify-between gap-2 rounded-lg bg-[#123727] px-4 font-bold text-white">Ouvrir Messages <Icon name="arrow" /></button>
        {draft && <div className="grid gap-2 rounded-lg border border-[#81978a] p-3">
          <p role="status">Brouillon prêt. Si Messages ne s’ouvre pas, vous pouvez copier le texte ci-dessous ou réessayer.</p>
          <textarea readOnly aria-label="SMS de rappel à copier" rows={3} className="w-full resize-y rounded border border-[#81978a] bg-white p-2 text-base" value={draft.body} />
          <a className="inline-flex min-h-11 items-center font-bold underline" href={draft.href}>Réessayer d’ouvrir Messages</a>
        </div>}
      </form>
    </dialog>
  </>;
}
