import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export const NAV_LINKS = [
  { href: "/#fonctionnalites", label: "Fonctionnalités" },
  { href: "/#meteo", label: "Météo" },
  { href: "/#calendrier", label: "Calendrier" },
  { href: "/#comment-ca-marche", label: "Comment ça marche" },
  { href: "/#langues", label: "Langues" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <Link to="/" className="flex shrink-0 items-center" aria-label="AGBLEFIA, accueil">
          <img
            src="/img/logo-agblefia-sm.png"
            alt="AGBLEFIA"
            width={808}
            height={174}
            className="h-[30px] w-auto sm:h-[34px]"
          />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="whitespace-nowrap rounded-full px-2 py-2 text-[15px] font-bold text-body transition-colors hover:bg-surface hover:text-ink xl:px-[14px]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#telecharger"
            className="hidden whitespace-nowrap rounded-full bg-brand-deep px-5 py-[10px] text-[15px] font-bold text-white transition-colors hover:bg-ink sm:inline-flex"
          >
            Bientôt sur Google Play
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-line bg-white lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block whitespace-nowrap rounded-xl px-3 py-3 text-[17px] font-bold text-ink hover:bg-surface"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="px-3 pb-3 pt-2 sm:hidden">
              <a
                href="/#telecharger"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center whitespace-nowrap rounded-full bg-brand-deep px-5 py-3 text-[16px] font-bold text-white"
              >
                Bientôt sur Google Play
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
