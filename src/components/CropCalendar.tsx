import { useState } from "react";
import { Reveal, SectionHeading } from "./Reveal";

type Zone = "sud" | "nord";

/** Périodes en mois (1 = janvier). Une période peut passer d'une année à l'autre (ex. déc. → mars). */
type Period = { from: number; to: number };
type ZoneData = { sowing: Period[]; harvest: Period[]; note?: string } | null;

type Crop = {
  name: string;
  sud: ZoneData;
  nord: ZoneData;
  source: string;
};

const ZONES: { id: Zone; label: string; detail: string }[] = [
  { id: "sud", label: "Sud", detail: "Maritime et Plateaux · deux saisons des pluies" },
  { id: "nord", label: "Centre / Nord", detail: "Centrale, Kara et Savanes · une saison des pluies" },
];

const MONTHS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
const MONTHS_LONG = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

const p = (from: number, to: number): Period => ({ from, to });

/**
 * Données issues du calendrier cultural FAO (Crop Calendar, Togo, par zone agro-écologique),
 * des calendriers GEOGLAM Crop Monitor et des fiches techniques ICAT / ministère de l'Agriculture du Togo.
 * Zones FAO : Littoral + Forest Area ≈ Sud ; Dry savannahs ≈ Centre/Nord.
 */
const CROPS: Crop[] = [
  {
    name: "Maïs",
    sud: { sowing: [p(3, 5), p(8, 9)], harvest: [p(6, 9), p(10, 11)], note: "Grande saison, puis petite saison." },
    nord: { sowing: [p(5, 7)], harvest: [p(7, 11)] },
    source: "FAO Crop Calendar (maïs)",
  },
  {
    name: "Sorgho",
    sud: { sowing: [p(4, 6)], harvest: [p(9, 12)] },
    nord: { sowing: [p(6, 7)], harvest: [p(10, 12)] },
    source: "FAO Crop Calendar ; ICAT, « Bien cultiver le sorgho »",
  },
  {
    name: "Riz",
    sud: { sowing: [p(3, 4), p(9, 10)], harvest: [p(7, 8), p(1, 3)], note: "Littoral : deux cycles." },
    nord: { sowing: [p(5, 7)], harvest: [p(8, 10)] },
    source: "FAO Crop Calendar (riz)",
  },
  {
    name: "Igname",
    sud: { sowing: [p(3, 4)], harvest: [p(7, 12)] },
    nord: { sowing: [p(12, 6)], harvest: [p(7, 3)] },
    source: "FAO Crop Calendar (igname) ; ICAT, « Bien produire et conserver l'igname »",
  },
  {
    name: "Manioc",
    sud: { sowing: [p(4, 6)], harvest: [p(12, 9)], note: "Récolte étalée selon la variété." },
    nord: { sowing: [p(4, 6)], harvest: [p(12, 6)] },
    source: "FAO Crop Calendar (manioc)",
  },
  {
    name: "Arachide",
    sud: { sowing: [p(3, 4)], harvest: [p(7, 9)], note: "Semis : mars – avril (Maritime et Plateaux)." },
    nord: { sowing: [p(6, 7)], harvest: [p(8, 11)], note: "Semis : mi-juin à mi-juillet (Savanes), juillet (Kara et Centrale)." },
    source: "Ministère de l'Agriculture du Togo, « Bien produire de l'arachide au Togo » ; FAO Crop Calendar",
  },
  {
    name: "Soja",
    sud: {
      sowing: [p(4, 6), p(8, 9)],
      harvest: [p(9, 12)],
      note: "Semis : 10 avril – 10 mai (Maritime) ou début mai – 10 juin (Plateaux), puis 15 août – 10 septembre.",
    },
    nord: { sowing: [p(5, 8)], harvest: [p(10, 12)], note: "Semis : à partir du 20 mai, jusqu'à fin juillet (Savanes) ou août." },
    source: "Ministère de l'Agriculture du Togo / ICAT, « Bien produire et conserver le soja » ; FAO Crop Calendar",
  },
  {
    name: "Niébé",
    sud: { sowing: [p(3, 5), p(7, 9)], harvest: [p(7, 9), p(9, 12)] },
    nord: { sowing: [p(5, 6)], harvest: [p(7, 9)] },
    source: "FAO Crop Calendar (niébé)",
  },
];

function inPeriod(month: number, per: Period): boolean {
  return per.from <= per.to ? month >= per.from && month <= per.to : month >= per.from || month <= per.to;
}

function monthsOf(periods: Period[]): number[] {
  const out: number[] = [];
  for (let m = 1; m <= 12; m++) if (periods.some((per) => inPeriod(m, per))) out.push(m);
  return out;
}

function periodText(periods: Period[]): string {
  return periods
    .map((per) => (per.from === per.to ? MONTHS_LONG[per.from - 1] : `${MONTHS_LONG[per.from - 1]} → ${MONTHS_LONG[per.to - 1]}`))
    .join(", puis ");
}

function MonthChips({ periods, kind }: { periods: Period[]; kind: "sow" | "harvest" }) {
  const active = new Set(monthsOf(periods));
  return (
    <ol className="grid grid-cols-6 gap-[6px] md:hidden" aria-label={kind === "sow" ? "Mois de semis" : "Mois de récolte"}>
      {MONTHS.map((m, i) => {
        const on = active.has(i + 1);
        return (
          <li
            key={m}
            className={`relative flex h-9 items-center justify-center rounded-[10px] border text-[13px] ${
              on
                ? kind === "sow"
                  ? "border-brand-deep bg-brand-deep font-bold text-white"
                  : "border-accent bg-accent font-bold text-ink"
                : "border-line bg-white text-muted"
            }`}
          >
            <span aria-hidden="true">{m}</span>
            <span className="sr-only">
              {MONTHS_LONG[i]}
              {on ? "" : " : non"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function MonthGrid({ periods, kind }: { periods: Period[]; kind: "sow" | "harvest" }) {
  const active = new Set(monthsOf(periods));
  return (
    <div className="hidden grid-cols-12 gap-1 md:grid" aria-hidden="true">
      {MONTHS.map((m, i) => {
        const on = active.has(i + 1);
        return (
          <span
            key={m}
            className={`h-7 rounded-[6px] ${
              on ? (kind === "sow" ? "bg-brand-deep" : "bg-accent") : "border border-line bg-surface"
            }`}
          />
        );
      })}
    </div>
  );
}

export function CropCalendar() {
  const [zone, setZone] = useState<Zone>("sud");
  const [crop, setCrop] = useState<string>("Toutes");
  const zoneInfo = ZONES.find((z) => z.id === zone)!;
  const list = CROPS.filter((c) => crop === "Toutes" || c.name === crop);

  return (
    <section id="calendrier" aria-labelledby="titre-calendrier" className="break-words bg-surface py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="titre-calendrier"
          eyebrow="Calendrier agricole du Togo"
          title="Quand semer et récolter,"
          accent="selon votre zone"
          text="Les périodes indicatives de semis et de récolte des principales cultures, dans le Sud et dans le Centre / Nord."
        />

        <Reveal className="mt-8 sm:mt-12">
          <div className="rounded-[24px] border border-line bg-white p-3 sm:p-6">
            <div role="tablist" aria-label="Zone agricole" className="grid grid-cols-2 gap-1 rounded-full border border-line bg-surface p-1 sm:inline-grid sm:min-w-[360px]">
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  role="tab"
                  type="button"
                  aria-selected={zone === z.id}
                  onClick={() => setZone(z.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-[10px] text-[15px] font-bold transition-colors ${
                    zone === z.id ? "bg-brand-deep text-white" : "text-body hover:text-ink"
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>
            <p className="mt-3 px-1 text-[14px] text-body">{zoneInfo.detail}</p>

            <div className="carousel-clip -mx-3 mt-4 sm:-mx-6">
            <div className="relative flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filtrer par culture">
              {["Toutes", ...CROPS.map((c) => c.name)].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={crop === c}
                  onClick={() => setCrop(c)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[14px] font-bold transition-colors ${
                    crop === c ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 px-1 text-[14px] text-body">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-[4px] bg-brand-deep" aria-hidden="true" /> Semis / plantation
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-[4px] bg-accent" aria-hidden="true" /> Récolte
              </span>
            </div>

            <div className="mt-4 hidden grid-cols-[120px_1fr] gap-4 px-1 md:grid">
              <span />
              <div className="grid grid-cols-12 gap-1 text-center text-[12px] font-bold text-muted">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>

            <ul className="mt-3 space-y-3 md:mt-2">
              {list.map((c) => {
                const d = c[zone];
                return (
                  <li key={c.name} className="rounded-[18px] border border-line bg-white p-4 md:grid md:grid-cols-[120px_1fr] md:gap-4 md:border-0 md:border-t md:px-1 md:py-4">
                    <h3 className="text-[18px] font-bold text-ink md:pt-1">{c.name}</h3>
                    {d ? (
                      <div className="mt-3 space-y-3 md:mt-0">
                        <div>
                          <p className="mb-2 text-[14px] text-body md:hidden">
                            <span className="font-bold text-brand-deep">Semis</span> : {periodText(d.sowing)}
                          </p>
                          <MonthChips periods={d.sowing} kind="sow" />
                          <MonthGrid periods={d.sowing} kind="sow" />
                        </div>
                        <div>
                          <p className="mb-2 text-[14px] text-body md:hidden">
                            <span className="font-bold text-accent-ink">Récolte</span> : {periodText(d.harvest)}
                          </p>
                          <MonthChips periods={d.harvest} kind="harvest" />
                          <MonthGrid periods={d.harvest} kind="harvest" />
                        </div>
                        <p className="hidden text-[13px] text-body md:block">
                          Semis : {periodText(d.sowing)} · Récolte : {periodText(d.harvest)}
                        </p>
                        {d.note ? <p className="text-[13px] text-muted">{d.note}</p> : null}
                      </div>
                    ) : (
                      <p className="mt-2 text-[15px] text-body">Pas de données fiables pour cette zone.</p>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 px-1 text-[13px] leading-relaxed text-muted">
              Périodes indicatives : elles varient selon la variété, la localité et l'installation des pluies. Le mil et le coton ne
              figurent pas ici, faute de calendrier suffisamment précis par zone.
            </p>
            <p className="mt-2 px-1 text-[13px] leading-relaxed text-muted [overflow-wrap:anywhere]">
              Sources : FAO Crop Calendar (Togo, par zone agro-écologique) ; GEOGLAM Crop Monitor, calendriers sous-nationaux (2026) ;
              ICAT, fiches techniques « Bien cultiver le sorgho », « Bien cultiver et conserver le maïs » et « Bien produire et conserver
              l'igname » ; Ministère de l'Agriculture du Togo, « Bien produire de l'arachide au Togo » et « Bien produire et conserver le
              soja ».
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
