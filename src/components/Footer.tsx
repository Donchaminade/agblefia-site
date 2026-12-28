import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { NAV_LINKS } from "./Navbar";

export const CONTACT_EMAIL = "chaminade.dondah.adjolou@gmail.com";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <div className="inline-flex rounded-xl bg-white px-3 py-2">
            <img src="/img/logo-agblefia-sm.png" alt="AGBLEFIA" width={808} height={174} className="h-[30px] w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
            L'application mobile des agriculteurs au Togo : météo du champ, alertes, conseils agricoles et suivi des
            campagnes.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[14px] font-bold text-white transition-colors hover:border-white/50"
          >
            <Mail size={16} aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <nav aria-label="Navigation du pied de page">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-white/60">Le site</p>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="whitespace-nowrap text-[15px] text-white/85 hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informations">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-white/60">Informations</p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link to="/confidentialite" className="whitespace-nowrap text-[15px] text-white/85 hover:text-white">
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="whitespace-nowrap text-[15px] text-white/85 hover:text-white">
                Nous écrire
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[14px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AGBLEFIA · Édité par Glorious Conception</p>
          <p>Disponible bientôt sur Android</p>
        </div>
      </div>
    </footer>
  );
}
