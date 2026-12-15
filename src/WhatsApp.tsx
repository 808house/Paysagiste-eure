import { FormEvent, useRef, useState } from "react";
import { CONTACT_NUMBERS, whatsappLink } from "./contact-links";
import { services } from "./data";
import { Icon } from "./icon";

export default function WhatsApp() {
  const [service, setService] = useState("");
  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [choose, setChoose] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const body = [
    "Bonjour Paysagist’Eure, je souhaite un devis.",
    `Prestation : ${service}`,
    city.trim() && `Commune : ${city.trim()}`,
    details.trim() && `Projet : ${details.trim()}`,
    "Merci !",
  ].filter(Boolean).join("\n");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChoose(true);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return <>
    <button
      type="button"
      ref={opener}
      className="whatsapp-trigger fixed z-[79] inline-flex min-h-12 items-center gap-2 rounded-full border border-[#4b8065] bg-[#115437] px-4 text-sm font-bold text-white shadow-lg hover:bg-[#0b3b27]"
      onClick={() => { dialog.current?.showModal(); select.current?.focus(); }}
      aria-haspopup="dialog"
      aria-label="Préparer un message WhatsApp"
    >
      <img src="/whatsapp.svg" width={28} height={28} alt="" className="shrink-0" />
      <span>WhatsApp</span>
    </button>
    <dialog
      ref={dialog}
      aria-labelledby="whatsapp-heading"
      className="whatsapp-dialog m-auto max-h-[calc(100dvh-2rem)] max-w-full overflow-x-clip overflow-y-auto rounded-2xl bg-[#faf8f2] text-[#17221d] shadow-2xl backdrop:bg-[#09251a]/75"
      onClose={() => { setChoose(false); opener.current?.focus(); }}
    >
      <header className="flex items-center justify-between gap-2 bg-[#123727] px-5 py-4 text-white">
        <h2 className="font-sans text-lg leading-tight" id="whatsapp-heading">Contacter par WhatsApp</h2>
        <button type="button" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/50" aria-label="Fermer WhatsApp" onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
      </header>
      <form hidden={choose} className="space-y-4 p-5" onSubmit={submit}>
        <label className="block min-w-0 text-sm font-bold">Votre prestation
          <select ref={select} required className="mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-[#81978a] bg-white px-3 text-base font-normal" value={service} onChange={(event) => setService(event.target.value)}>
            <option value="">Choisir une prestation</option>
            {services.map((item) => <option key={item.slug}>{item.nav}</option>)}
            <option>Autre projet / plusieurs prestations</option>
          </select>
        </label>
        <label className="block text-sm font-bold">Commune (facultatif)
          <input className="mt-2 block min-h-11 w-full rounded-lg border border-[#81978a] bg-white px-3 text-base font-normal" value={city} onChange={(event) => setCity(event.target.value)} maxLength={100} />
        </label>
        <label className="block text-sm font-bold">Détails du projet (facultatif)
          <textarea className="mt-2 block w-full resize-y rounded-lg border border-[#81978a] bg-white p-3 text-base font-normal" rows={2} value={details} onChange={(event) => setDetails(event.target.value)} maxLength={600} placeholder="Surface, accès, travaux souhaités…" />
        </label>
        <button type="submit" className="flex min-h-11 w-full items-center justify-between rounded-lg bg-[#115437] px-4 text-sm font-bold text-white">Envoyer <Icon name="arrow" /></button>
        <p className="text-sm text-[#45584d]">Vous choisirez le numéro à l’étape suivante. Rien n’est envoyé automatiquement.</p>
      </form>
      {choose && <div className="space-y-3 p-5">
        <h3 ref={heading} tabIndex={-1} className="text-lg font-bold">À quel numéro envoyer la demande ?</h3>
        <p className="break-words text-sm text-[#45584d]">Prestation : {service}</p>
        {CONTACT_NUMBERS.map((number) => <a key={number.value} className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-[#81978a] bg-white px-4 py-2 text-sm text-[#123727] hover:bg-[#e2e9db]" href={whatsappLink(number.value, body)} target="_blank" rel="noreferrer">
          <span><strong>{number.label}</strong><span className="block">{number.name}</span></span>
          <Icon name="arrow" size={18} />
        </a>)}
        <p className="text-sm leading-relaxed text-[#45584d]">Le message s’ouvre dans WhatsApp si le numéro y est enregistré. Vérifiez le brouillon, puis appuyez sur « Envoyer ».</p>
        <div className="flex flex-wrap gap-x-4 text-sm">
          <button type="button" className="min-h-11 underline" onClick={() => { setChoose(false); requestAnimationFrame(() => select.current?.focus()); }}>Modifier la demande</button>
          <a href="/contact#devis" className="inline-flex min-h-11 items-center underline">Utiliser SMS ou Gmail</a>
        </div>
      </div>}
    </dialog>
  </>;
}
