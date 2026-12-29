import { useState, type FormEvent } from "react";
import { BellRing, Check, Loader2 } from "lucide-react";
import { Reveal } from "./Reveal";

const CITIES = ["Lomé", "Aného", "Tsévié", "Kpalimé", "Atakpamé", "Sokodé", "Bassar", "Kara", "Mango", "Dapaong"];

type State = "idle" | "sending" | "success" | "duplicate" | "error";

/** Normalise un numéro togolais : accepte 8 chiffres, 228 + 8 chiffres ou +228 + 8 chiffres. */
export function normalizeTogoPhone(raw: string): string | null {
  let d = raw.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (d.startsWith("00228")) d = d.slice(5);
  else if (d.startsWith("228") && d.length === 11) d = d.slice(3);
  return /^\d{8}$/.test(d) ? `+228${d}` : null;
}

function isEmail(v: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) && v.length <= 160;
}

export function WaitlistForm() {
  const [contact, setContact] = useState("");
  const [city, setCity] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<State>("idle");
  const [fieldError, setFieldError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldError(null);
    const value = contact.trim();
    if (!value) {
      setFieldError("Indiquez votre numéro de téléphone ou votre e-mail.");
      return;
    }
    const phone = value.includes("@") ? null : normalizeTogoPhone(value);
    const email = value.includes("@") && isEmail(value) ? value.toLowerCase() : null;
    if (!phone && !email) {
      setFieldError("Numéro togolais invalide (8 chiffres, ex. 90 00 00 00) ou e-mail invalide.");
      return;
    }
    if (trap) {
      // Champ piège rempli : robot probable, on n'envoie rien.
      setState("success");
      return;
    }
    const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
    if (!url || !key) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(`${url}/rest/v1/waitlist`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ phone, email, city: city || null }),
      });
      if (res.ok) {
        setState("success");
        setContact("");
        setCity("");
      } else if (res.status === 409) {
        setState("duplicate");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  const done = state === "success" || state === "duplicate";

  return (
    <section id="prevenir" aria-labelledby="titre-prevenir" className="bg-surface py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-[720px] rounded-[24px] border border-line bg-white p-5 sm:p-10">
          <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-soft text-brand-deep">
            <BellRing size={24} aria-hidden="true" />
          </span>
          <h2 id="titre-prevenir" className="mt-5 text-[28px] font-bold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[36px]">
            Me prévenir <span className="text-brand-deep">à la sortie</span>
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-body sm:text-[17px]">
            Laissez votre numéro de téléphone ou votre e-mail pour être averti quand AGBLEFIA sera disponible sur Google Play.
          </p>

          {done ? (
            <div role="status" className="mt-6 flex items-start gap-3 rounded-[16px] border border-line bg-brand-soft p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-deep text-white">
                <Check size={18} aria-hidden="true" />
              </span>
              <p className="text-[16px] font-bold text-ink">
                {state === "duplicate"
                  ? "Vous êtes déjà inscrit. Nous vous préviendrons à la sortie."
                  : "Merci ! Vous serez prévenu dès la sortie d'AGBLEFIA sur Google Play."}
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="relative mt-6 space-y-4">
              <div>
                <label htmlFor="wl-contact" className="block text-[15px] font-bold text-ink">
                  Téléphone (Togo) ou e-mail
                </label>
                <input
                  id="wl-contact"
                  name="contact"
                  type="text"
                  inputMode="text"
                  autoComplete="tel"
                  placeholder="+228 90 00 00 00 ou nom@exemple.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  aria-invalid={fieldError ? true : undefined}
                  aria-describedby={fieldError ? "wl-contact-erreur" : undefined}
                  className="mt-2 h-12 w-full rounded-[14px] border border-line bg-white px-4 text-[16px] text-ink outline-none placeholder:text-muted focus:border-brand-deep"
                />
                {fieldError ? (
                  <p id="wl-contact-erreur" role="alert" className="mt-2 text-[14px] font-bold text-danger">
                    {fieldError}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="wl-city" className="block text-[15px] font-bold text-ink">
                  Ville <span className="font-normal text-muted">(facultatif)</span>
                </label>
                <select
                  id="wl-city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 h-12 w-full rounded-[14px] border border-line bg-white px-4 text-[16px] text-ink outline-none focus:border-brand-deep"
                >
                  <option value="">Choisir une ville</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="wl-site">Ne pas remplir</label>
                <input id="wl-site" name="agblefia_hp" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </div>
              <button
                type="submit"
                disabled={state === "sending"}
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-deep px-6 text-[16px] font-bold text-white transition-colors hover:bg-ink disabled:opacity-70 sm:w-auto"
              >
                {state === "sending" ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : null}
                {state === "sending" ? "Envoi…" : "Me prévenir"}
              </button>
              {state === "error" ? (
                <p role="alert" className="text-[15px] font-bold text-danger">
                  L'inscription n'a pas pu être enregistrée. Réessayez dans un instant.
                </p>
              ) : null}
              <p className="text-[13px] leading-relaxed text-muted">
                Votre contact sert uniquement à vous prévenir de la sortie de l'application.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
