import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const isPrivacy = pathname.replace(/\/$/, "") === "/confidentialite";
    document.title = isPrivacy
      ? "Politique de confidentialité — AGBLEFIA"
      : "AGBLEFIA · Météo du champ, conseils agricoles et suivi de campagnes au Togo";
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = isPrivacy ? "https://agblefia.vercel.app/confidentialite" : "https://agblefia.vercel.app/";
  }, [pathname]);

  return null;
}

function NotFound() {
  return (
    <main className="container-x flex min-h-[60vh] flex-col items-center justify-center pt-[120px] text-center">
      <h1 className="text-[36px] font-bold text-ink">Page introuvable</h1>
      <p className="mt-3 text-[17px] text-body">Cette page n'existe pas.</p>
      <a href="/" className="mt-6 rounded-full bg-brand-deep px-6 py-3 font-bold text-white">
        Retour à l'accueil
      </a>
    </main>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only left-4 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <ScrollManager />
      <Navbar />
      <div id="contenu">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/confidentialite" element={<Privacy />} />
          <Route path="/confidentialite/" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
