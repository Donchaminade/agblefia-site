import type { ReactNode } from "react";
import {
  Bell,
  BookOpen,
  CalendarDays,
  CloudRain,
  Droplets,
  MapPin,
  Mic,
  Search,
  Send,
  Sprout,
  Sun,
  User,
  Volume2,
  Wind,
} from "lucide-react";

/** Cadre de téléphone dessiné en code, rempli avec le contenu réel des écrans de l'application. */
export function Phone({ children, label, className = "", compact = false }: { children: ReactNode; label: string; className?: string; compact?: boolean }) {
  return (
    <figure className={`relative m-0 ${className}`} aria-label={label}>
      <div className={`@container relative mx-auto w-full max-w-[290px] border border-line bg-ink shadow-[0_24px_48px_-28px_rgba(20,32,27,0.35)] ${compact ? "rounded-[28px] p-[6px] sm:rounded-[42px] sm:p-[9px]" : "rounded-[42px] p-[9px]"}`}>
        <div className={`relative overflow-hidden bg-surface ${compact ? "rounded-[22px] sm:aspect-[9/19] sm:rounded-[34px]" : "aspect-[9/19] rounded-[34px]"}`}>
          <div className={`absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-ink ${compact ? "top-[6px] h-[12px] w-[48px] sm:top-[9px] sm:h-[18px] sm:w-[72px]" : "top-[9px] h-[18px] w-[72px]"}`} aria-hidden="true" />
          <div className={`flex h-full flex-col text-ink ${compact ? "pt-[24px] sm:pt-[34px]" : "pt-[34px]"}`} aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
      <figcaption className="sr-only left-0 top-0">{label}</figcaption>
    </figure>
  );
}

function TabBar({ active, compact = false }: { active: "Météo" | "Campagnes" | "Conseiller" | "Conseils" | "Profil"; compact?: boolean }) {
  const tabs = [
    { label: "Météo", Icon: Sun },
    { label: "Campagnes", Icon: Sprout },
    { label: "Conseiller", Icon: Mic },
    { label: "Conseils", Icon: BookOpen },
    { label: "Profil", Icon: User },
  ] as const;
  return (
    <div className={`mt-auto grid grid-cols-5 border-t border-line bg-white px-1 ${compact ? "py-[5px] sm:pb-3 sm:pt-2" : "pb-3 pt-2"}`}>
      {tabs.map(({ label, Icon }) => {
        const on = label === active;
        return (
          <div key={label} className="flex flex-col items-center gap-[3px]">
            <span className={`flex h-[22px] w-[38px] items-center justify-center rounded-full ${on ? "bg-brand-soft" : ""}`}>
              <Icon size={15} strokeWidth={2} className={on ? "text-brand-dark" : "text-muted"} />
            </span>
            <span className={`hidden whitespace-nowrap text-[8.5px] leading-none @min-[225px]:block ${on ? "font-bold text-brand-deep" : "text-muted"}`}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function CompactWeatherScreen() {
  const stats = [
    { label: "Humidité", value: "68 %" },
    { label: "Vent", value: "12 km/h" },
    { label: "Pluie", value: "20 %" },
  ];
  const hours = [
    { h: "14 h", Icon: Sun },
    { h: "15 h", Icon: CloudRain },
    { h: "16 h", Icon: CloudRain },
  ];
  return (
    <div className="px-2 pb-2 sm:hidden">
      <div className="flex items-center justify-between gap-1">
        <p className="whitespace-nowrap text-[12px] font-bold leading-tight">Bonjour 👋</p>
        <span className="inline-flex shrink-0 items-center gap-[2px] whitespace-nowrap rounded-full border border-line bg-white px-[5px] py-[3px] text-[9.5px] font-bold leading-none">
          <MapPin size={9} className="shrink-0 text-brand-dark" />
          Kpalimé
        </span>
      </div>

      <div className="mt-2 rounded-[14px] bg-brand-deep px-2 py-2 text-white">
        <div className="flex items-center justify-between gap-1">
          <div className="flex min-w-0 items-baseline gap-[6px] whitespace-nowrap">
            <p className="text-[30px] font-bold leading-none">29°</p>
            <p className="text-[10px] text-white/90">32° / 23°</p>
          </div>
          <Sun size={23} strokeWidth={1.6} className="shrink-0 text-accent" />
        </div>
        <div className="mt-2 grid grid-cols-[1fr_1.2fr_0.85fr] border-t border-white/20 pt-[6px] text-center">
          {stats.map(({ label, value }) => (
            <div key={label} className="min-w-0 whitespace-nowrap">
              <p className="text-[8.5px] leading-tight text-white/80">{label}</p>
              <p className="mt-[1px] text-[10px] font-bold leading-tight">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-[6px] rounded-[12px] border border-line bg-warning-soft px-2 py-[6px]">
        <Bell size={12} className="shrink-0 text-warning" />
        <div className="min-w-0">
          <p className="text-[10px] font-bold leading-tight">Alertes météo</p>
          <p className="mt-[1px] text-[9px] leading-tight text-body">Fortes pluies demain</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1">
        {hours.map(({ h, Icon }) => (
          <div key={h} className="flex items-center justify-center gap-1 whitespace-nowrap rounded-[10px] border border-line bg-white py-[5px] text-[9px] leading-none">
            <span className="text-muted">{h}</span>
            <Icon size={12} className="shrink-0 text-brand-dark" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WeatherScreen({ compact = false }: { compact?: boolean }) {
  const hours = [
    { h: "Maint.", Icon: Sun, r: "10 %" },
    { h: "14 h", Icon: Sun, r: "10 %" },
    { h: "15 h", Icon: CloudRain, r: "40 %" },
    { h: "16 h", Icon: CloudRain, r: "60 %" },
    { h: "17 h", Icon: CloudRain, r: "55 %" },
  ];
  const days = [
    { d: "Aujourd'hui", Icon: Sun, r: "20 %" },
    { d: "Demain", Icon: CloudRain, r: "60 %" },
    { d: "Mercredi", Icon: CloudRain, r: "45 %" },
    { d: "Jeudi", Icon: Sun, r: "15 %" },
  ];
  return (
    <>
      {compact && <CompactWeatherScreen />}
      <div className={`flex-1 overflow-hidden px-[14px] ${compact ? "hidden sm:block" : ""}`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="whitespace-nowrap text-[15px] font-bold leading-tight @max-[225px]:text-[13px]">Bonjour 👋</p>
            <p className="mt-[2px] whitespace-nowrap text-[10px] text-muted">Météo de votre champ</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-line bg-white px-2 py-1 text-[10px] font-bold @max-[225px]:px-1.5 @max-[225px]:text-[9px]">
            <MapPin size={11} className="text-brand-dark" /> Kpalimé
          </span>
        </div>

        <div className="mt-3 rounded-[18px] bg-brand-deep p-[14px] text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[38px] font-bold leading-none">29°</p>
              <p className="mt-[6px] text-[11px] text-white/90">Max 32° · Min 23° · Ressenti 31°</p>
            </div>
            <Sun size={40} strokeWidth={1.6} className="text-accent" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 border-t border-white/20 pt-[10px] text-center">
            <div>
              <Droplets size={13} className="mx-auto text-white/90" />
              <p className="mt-[2px] text-[9px] text-white/80">Humidité</p>
              <p className="text-[11px] font-bold">68 %</p>
            </div>
            <div>
              <Wind size={13} className="mx-auto text-white/90" />
              <p className="mt-[2px] text-[9px] text-white/80">Vent</p>
              <p className="text-[11px] font-bold">12 km/h</p>
            </div>
            <div>
              <CloudRain size={13} className="mx-auto text-white/90" />
              <p className="mt-[2px] text-[9px] text-white/80">Pluie</p>
              <p className="text-[11px] font-bold">20 %</p>
            </div>
          </div>
        </div>

        <div className="mt-[10px] flex items-start gap-2 rounded-[14px] border border-line bg-warning-soft px-[10px] py-2">
          <Bell size={14} className="mt-[1px] shrink-0 text-warning" />
          <div>
            <p className="text-[11px] font-bold leading-tight">Alertes météo</p>
            <p className="text-[10px] leading-snug text-body">Fortes pluies attendues demain</p>
          </div>
        </div>

        <p className="mt-3 text-[12px] font-bold">Prochaines heures</p>
        <div className="mt-[6px] flex gap-[6px]">
          {hours.map(({ h, Icon, r }) => (
            <div key={h} className="flex flex-1 flex-col items-center rounded-[12px] border border-line bg-white py-[6px]">
              <span className="text-[9px] text-muted">{h}</span>
              <Icon size={14} className="my-[3px] text-brand-dark" />
              <span className="text-[9px] text-info">{r}</span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[12px] font-bold">Conseils pour vos champs</p>
        <p className="text-[10px] text-muted">Selon la météo et vos cultures</p>
        <div className="mt-[6px] rounded-[14px] border border-line bg-white px-[10px] py-2">
          <p className="text-[11px] font-bold leading-tight">Pluie probable — Maïs</p>
          <p className="mt-[2px] text-[10px] leading-snug text-body">
            Fort risque de pluie. Reportez le semis et le traitement phytosanitaire.
          </p>
        </div>

        <p className="mt-3 text-[12px] font-bold">7 prochains jours</p>
        <div className="mt-[4px] rounded-[14px] border border-line bg-white px-[10px]">
          {days.map(({ d, Icon, r }, i) => (
            <div key={d} className={`flex items-center justify-between py-[6px] ${i ? "border-t border-line" : ""}`}>
              <span className="w-[70px] text-[10.5px]">{d}</span>
              <Icon size={13} className="text-brand-dark" />
              <span className="w-[34px] text-right text-[10px] text-info">{r}</span>
              <span className="w-[52px] text-right text-[10.5px] font-bold">23° / 32°</span>
            </div>
          ))}
        </div>
      </div>
      <TabBar active="Météo" />
    </>
  );
}

export function CampaignScreen() {
  const stages = [
    { label: "Semis / levée", state: "done" },
    { label: "Croissance végétative", state: "done" },
    { label: "Floraison", state: "current" },
    { label: "Remplissage des grains", state: "next" },
    { label: "Maturité / récolte", state: "next" },
  ] as const;
  return (
    <>
      <div className="flex-1 overflow-hidden px-[14px]">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-bold">Mes campagnes</p>
          <span className="rounded-full bg-brand-deep px-[9px] py-[5px] text-[10px] font-bold text-white">Nouvelle campagne</span>
        </div>
        <div className="mt-[10px] flex gap-[6px]">
          {["Toutes", "En cours", "Terminées"].map((t, i) => (
            <span
              key={t}
              className={`rounded-full border px-[9px] py-[4px] text-[10px] ${
                i === 0 ? "border-brand-soft bg-brand-soft font-bold text-brand-deep" : "border-line bg-white text-body"
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-[10px] rounded-[18px] border border-line bg-white p-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[14px] font-bold leading-tight">Maïs · Grande saison</p>
              <p className="mt-[2px] text-[10px] text-muted">Variété Obatanpa</p>
            </div>
            <span className="rounded-full bg-brand-soft px-2 py-[3px] text-[9.5px] font-bold text-brand-deep">En cours</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px]">
            <span className="text-body">Avancement</span>
            <span className="font-bold">Floraison</span>
          </div>
          <div className="mt-[5px] h-[6px] overflow-hidden rounded-full bg-surface">
            <div className="h-full w-[55%] rounded-full bg-brand" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 border-t border-line pt-[9px]">
            <div>
              <p className="text-[9px] text-muted">Début</p>
              <p className="text-[10.5px] font-bold">Avril</p>
            </div>
            <div>
              <p className="text-[9px] text-muted">Fin prévue</p>
              <p className="text-[10.5px] font-bold">Juillet</p>
            </div>
            <div>
              <p className="text-[9px] text-muted">Surface</p>
              <p className="text-[10.5px] font-bold">1,5 ha</p>
            </div>
          </div>
        </div>

        <div className="mt-[10px] rounded-[18px] border border-line bg-white p-3">
          <p className="text-[12px] font-bold">Suivi des stades</p>
          <p className="text-[10px] text-muted">Estimé selon le cycle de votre campagne</p>
          <ol className="mt-[8px] space-y-[7px]">
            {stages.map((s) => (
              <li key={s.label} className="flex items-center gap-2">
                <span
                  className={`flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border ${
                    s.state === "done"
                      ? "border-brand bg-brand"
                      : s.state === "current"
                        ? "border-brand bg-white"
                        : "border-line bg-white"
                  }`}
                >
                  {s.state === "current" ? <span className="h-[6px] w-[6px] rounded-full bg-brand" /> : null}
                </span>
                <span className={`text-[11px] ${s.state === "current" ? "font-bold text-ink" : s.state === "done" ? "text-body" : "text-muted"}`}>
                  {s.label}
                </span>
                {s.state === "current" ? (
                  <span className="ml-auto rounded-full bg-accent-soft px-[6px] py-[2px] text-[9px] font-bold text-accent-ink">En cours</span>
                ) : null}
              </li>
            ))}
          </ol>
          <div className="mt-[10px] rounded-[12px] bg-accent-soft px-[10px] py-[7px]">
            <p className="text-[10px] leading-snug text-ink">Eau critique, éviter le stress hydrique</p>
          </div>
        </div>

        <div className="mt-[10px] rounded-[18px] border border-line bg-white p-3">
          <p className="text-[12px] font-bold">Mes notes</p>
          <p className="mt-[3px] text-[10.5px] leading-snug text-body">Sarclage fait la semaine dernière.</p>
        </div>
      </div>
      <TabBar active="Campagnes" />
    </>
  );
}

export function AdvisorScreen() {
  return (
    <>
      <div className="flex flex-1 flex-col overflow-hidden px-[14px]">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-bold">Conseiller</p>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2 py-1 text-[10px] font-bold">
            Langue · Éwé
          </span>
        </div>
        <div className="mt-[8px] flex gap-[6px]">
          {["Français", "Éwé", "Kabiyè"].map((l) => (
            <span
              key={l}
              className={`rounded-full border px-[9px] py-[4px] text-[10px] ${
                l === "Éwé" ? "border-brand-soft bg-brand-soft font-bold text-brand-deep" : "border-line bg-white text-body"
              }`}
            >
              {l}
            </span>
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-brand-soft">
            <Sprout size={14} className="text-brand-deep" />
          </span>
          <div className="rounded-[16px] rounded-tl-[4px] border border-line bg-white px-[10px] py-2">
            <p className="text-[11px] leading-snug">Ŋdi! Nye nye AGBLEFIA nutinyaɖola. Bia asɔme alo zi micro ɖe.</p>
            <span className="mt-[5px] inline-flex items-center gap-1 text-[9.5px] font-bold text-brand-deep">
              <Volume2 size={11} /> Écouter
            </span>
          </div>
        </div>

        <div className="mt-[10px] flex justify-end">
          <div className="max-w-[80%] rounded-[16px] rounded-tr-[4px] bg-brand-deep px-[10px] py-2 text-white">
            <p className="text-[11px] leading-snug">Quand semer le maïs ?</p>
          </div>
        </div>

        <div className="mt-[10px] flex gap-2">
          <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-brand-soft">
            <Sprout size={14} className="text-brand-deep" />
          </span>
          <div className="rounded-[16px] rounded-tl-[4px] border border-line bg-white px-[10px] py-2">
            <p className="text-[11px] font-bold leading-tight">Réussir le semis du maïs</p>
            <p className="mt-[3px] text-[10.5px] leading-snug text-body">
              Date, densité, fumure : les règles simples qui font la différence entre une récolte moyenne et une belle récolte de maïs.
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-[5px] pb-[8px] pt-3">
          {["Conseil de la semaine", "Pluie ?", "Mes campagnes", "Alertes"].map((c) => (
            <span key={c} className="rounded-full border border-line bg-white px-[8px] py-[4px] text-[9.5px] text-body">
              {c}
            </span>
          ))}
        </div>

        <div className="mb-3 flex items-center gap-[6px]">
          <div className="flex h-[36px] flex-1 items-center rounded-full border border-line bg-white px-3 text-[10.5px] text-muted">
            Votre question…
          </div>
          <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-accent text-ink">
            <Mic size={16} />
          </span>
          <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-brand-deep text-white">
            <Send size={15} />
          </span>
        </div>
      </div>
      <TabBar active="Conseiller" />
    </>
  );
}

export function AdviceScreen() {
  const items = [
    {
      crop: "Maïs",
      title: "Chenille légionnaire d'automne : reconnaître et réagir",
      time: "4 min de lecture",
      img: "/img/champ-coucher-soleil.webp",
    },
    {
      crop: "Manioc",
      title: "Planter le manioc : des boutures saines pour un bon rendement",
      time: "3 min de lecture",
      img: "/img/agricultrice-recolte.webp",
    },
    {
      crop: "Tomate",
      title: "Produire de belles tomates : de la pépinière à la récolte",
      time: "5 min de lecture",
      img: "/img/agricultrice-panier.webp",
    },
  ];
  return (
    <>
      <div className="flex-1 overflow-hidden px-[14px]">
        <p className="text-[17px] font-bold">Conseils</p>
        <div className="mt-[8px] flex h-[34px] items-center gap-2 rounded-full border border-line bg-white px-3 text-[10.5px] text-muted">
          <Search size={13} /> Rechercher un conseil…
        </div>
        <div className="mt-[8px] flex gap-[6px] overflow-hidden">
          {["Mes cultures", "Tout", "Maïs", "Manioc"].map((t, i) => (
            <span
              key={t}
              className={`whitespace-nowrap rounded-full border px-[9px] py-[4px] text-[10px] ${
                i === 0 ? "border-brand-soft bg-brand-soft font-bold text-brand-deep" : "border-line bg-white text-body"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-[10px] space-y-[8px]">
          {items.map((it) => (
            <div key={it.title} className="flex gap-[10px] rounded-[16px] border border-line bg-white p-[8px]">
              <img src={it.img} alt="" className="h-[62px] w-[62px] shrink-0 rounded-[12px] object-cover" loading="lazy" />
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-brand-soft px-[6px] py-[1px] text-[9px] font-bold text-brand-deep">{it.crop}</span>
                <p className="mt-[3px] text-[11px] font-bold leading-tight">{it.title}</p>
                <p className="mt-[3px] text-[9.5px] text-muted">{it.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-[10px] flex items-center gap-2 rounded-[14px] border border-line bg-white px-[10px] py-2">
          <CalendarDays size={14} className="text-brand-dark" />
          <p className="text-[10.5px] text-body">Fiches lisibles hors ligne</p>
        </div>
      </div>
      <TabBar active="Conseils" />
    </>
  );
}
