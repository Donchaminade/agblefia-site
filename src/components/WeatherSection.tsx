import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CloudRain,
  Droplets,
  LocateFixed,
  MapPin,
  RefreshCw,
  Sprout,
  Thermometer,
  Umbrella,
  Wind,
} from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { WeatherIcon } from "./WeatherIcon";
import {
  CITIES,
  currentHourIndex,
  farmingHint,
  fetchForecast,
  fmtDay,
  fmtHour,
  fmtUpdated,
  weatherLabel,
  type Forecast,
} from "../lib/weather";

type Target = { name: string; lat: number; lon: number; gps?: boolean };

const selectCls =
  "h-12 w-full appearance-none rounded-full border border-line bg-white pl-11 pr-10 text-[16px] font-bold text-ink outline-none focus:border-brand-deep";

export function WeatherSection() {
  const [target, setTarget] = useState<Target>({ ...CITIES[0] });
  const [data, setData] = useState<Forecast | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [locating, setLocating] = useState(false);
  const [geoMsg, setGeoMsg] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const locateGen = useRef(0);

  const load = useCallback(async (t: Target) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setStatus("loading");
    try {
      const f = await fetchForecast(t.lat, t.lon, ctrl.signal);
      if (ctrl.signal.aborted) return;
      setData(f);
      setStatus("ready");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load(target);
  }, [target, load]);

  const locate = () => {
    setGeoMsg(null);
    if (!("geolocation" in navigator)) {
      setGeoMsg("La géolocalisation n'est pas disponible sur ce navigateur. Choisissez une ville.");
      return;
    }
    const gen = ++locateGen.current;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (gen !== locateGen.current) return;
        setLocating(false);
        setTarget({ name: "Ma position", lat: pos.coords.latitude, lon: pos.coords.longitude, gps: true });
      },
      (err) => {
        if (gen !== locateGen.current) return;
        setLocating(false);
        setGeoMsg(
          err.code === err.PERMISSION_DENIED
            ? "Position refusée. Choisissez une ville dans la liste."
            : "Impossible d'obtenir votre position. Choisissez une ville dans la liste.",
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };

  const hours = useMemo(() => {
    if (!data) return [];
    const s = currentHourIndex(data);
    return data.hourly.time.slice(s, s + 24).map((t, i) => ({
      t,
      temp: data.hourly.temperature_2m[s + i],
      prob: data.hourly.precipitation_probability[s + i] ?? 0,
      code: data.hourly.weather_code[s + i],
      isDay: data.hourly.is_day[s + i],
    }));
  }, [data]);

  const hint = data ? farmingHint(data) : null;
  const rainNow = hours[0]?.prob ?? 0;
  const selectedCity = target.gps ? "" : target.name;

  return (
    <section id="meteo" aria-labelledby="titre-meteo" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="titre-meteo"
          eyebrow="Météo en direct"
          title="La météo de votre région,"
          accent="en temps réel"
          text="Conditions actuelles, prochaines heures et 7 prochains jours pour les villes du Togo ou votre position."
        />

        <Reveal className="mt-8 sm:mt-12">
          <div className="rounded-[24px] border border-line bg-surface p-3 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-0 flex-1 sm:max-w-[320px]">
                <label htmlFor="ville-meteo" className="sr-only">
                  Choisir une ville
                </label>
                <MapPin size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark" aria-hidden="true" />
                <select
                  id="ville-meteo"
                  className={selectCls}
                  value={selectedCity}
                  onChange={(e) => {
                    const c = CITIES.find((x) => x.name === e.target.value);
                    if (c) {
                      locateGen.current += 1;
                      setLocating(false);
                      setGeoMsg(null);
                      setTarget({ ...c });
                    }
                  }}
                >
                  {target.gps ? <option value="">Ma position</option> : null}
                  {CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-body" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <button
                type="button"
                onClick={locate}
                disabled={locating}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-5 text-[15px] font-bold text-ink transition-colors hover:border-ink disabled:opacity-60 sm:w-auto"
              >
                <LocateFixed size={18} className="text-brand-dark" aria-hidden="true" />
                {locating ? "Localisation…" : "Ma position"}
              </button>
            </div>
            {geoMsg ? (
              <p role="status" className="mt-3 px-1 text-[14px] text-body">
                {geoMsg}
              </p>
            ) : null}

            <div className="mt-3 sm:mt-5" aria-live="polite" aria-busy={status === "loading"}>
              {status === "loading" ? <WeatherSkeleton /> : null}
              {status === "error" ? (
                <div className="rounded-[20px] border border-line bg-white p-6 text-center">
                  <CloudRain size={32} className="mx-auto text-muted" aria-hidden="true" />
                  <p className="mt-3 text-[17px] font-bold text-ink">La météo n'a pas pu être chargée</p>
                  <p className="mt-1 text-[15px] text-body">Vérifiez votre connexion, puis réessayez.</p>
                  <button
                    type="button"
                    onClick={() => void load(target)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-3 text-[15px] font-bold text-white"
                  >
                    <RefreshCw size={16} aria-hidden="true" />
                    Réessayer
                  </button>
                </div>
              ) : null}

              {status === "ready" && data ? (
                <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5">
                  <div className="rounded-[20px] bg-brand-deep p-5 text-white sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="inline-flex min-w-0 items-center gap-2 text-[15px] font-bold">
                        {target.gps ? <LocateFixed size={16} aria-hidden="true" /> : <MapPin size={16} aria-hidden="true" />}
                        <span className="truncate">{target.name}</span>
                      </p>
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-[10px] py-1 text-[12px] font-bold">
                        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                        En direct
                      </span>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[60px] font-bold leading-none tracking-[-0.03em] sm:text-[72px]">
                          {Math.round(data.current.temperature_2m)}°
                        </p>
                        <p className="mt-2 text-[17px] text-white/90">{weatherLabel(data.current.weather_code)}</p>
                      </div>
                      <WeatherIcon code={data.current.weather_code} isDay={data.current.is_day} size={64} className="shrink-0 text-accent" />
                    </div>
                    <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[16px] bg-white/20 sm:grid-cols-4">
                      {[
                        { Icon: Thermometer, l: "Ressenti", v: `${Math.round(data.current.apparent_temperature)} °C` },
                        { Icon: Droplets, l: "Humidité", v: `${Math.round(data.current.relative_humidity_2m)} %` },
                        { Icon: Wind, l: "Vent", v: `${Math.round(data.current.wind_speed_10m)} km/h` },
                        { Icon: Umbrella, l: "Pluie", v: `${rainNow} %` },
                      ].map(({ Icon, l, v }) => (
                        <div key={l} className="bg-brand-deep px-3 py-3">
                          <dt className="flex items-center gap-[6px] text-[13px] text-white/80">
                            <Icon size={14} aria-hidden="true" />
                            {l}
                          </dt>
                          <dd className="mt-1 text-[17px] font-bold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 text-[13px] text-white/75">
                      Mis à jour à {fmtUpdated(data.current.time)} ·{" "}
                      <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        Données Open-Meteo
                      </a>
                    </p>
                  </div>

                  {hint ? (
                    <div className="flex flex-col rounded-[20px] border border-line bg-white p-5 sm:p-7">
                      <p className="eyebrow">Conseil du jour</p>
                      <span
                        className={`mt-5 flex h-12 w-12 items-center justify-center rounded-[14px] ${
                          hint.tone === "ok" ? "bg-brand-soft text-brand-deep" : "bg-accent-soft text-accent-ink"
                        }`}
                      >
                        {hint.tone === "rain" ? (
                          <CloudRain size={24} aria-hidden="true" />
                        ) : hint.tone === "heat" ? (
                          <Thermometer size={24} aria-hidden="true" />
                        ) : hint.tone === "wind" ? (
                          <Wind size={24} aria-hidden="true" />
                        ) : (
                          <Sprout size={24} aria-hidden="true" />
                        )}
                      </span>
                      <h3 className="mt-4 text-[21px] font-bold leading-snug text-ink">{hint.title}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-body">{hint.text}</p>
                      <p className="mt-auto pt-5 text-[13px] leading-relaxed text-muted">
                        Indication générale calculée à partir des prévisions. Suivez aussi les conseils de votre conseiller agricole.
                      </p>
                    </div>
                  ) : null}

                  <div className="min-w-0 rounded-[20px] border border-line bg-white p-4 sm:p-6 lg:col-span-2">
                    <p className="text-[16px] font-bold text-ink">Prochaines heures</p>
                    <div className="carousel-clip -mx-4 mt-3 sm:-mx-6">
                    <ul className="relative flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
                      {hours.map((h, i) => (
                        <li
                          key={h.t}
                          className="flex w-[68px] shrink-0 snap-start flex-col items-center rounded-[14px] border border-line bg-white py-3"
                        >
                          <span className="whitespace-nowrap text-[13px] text-muted">{i === 0 ? "Maint." : fmtHour(h.t)}</span>
                          <WeatherIcon code={h.code} isDay={h.isDay} size={22} className="my-2 text-brand-dark" />
                          <span className="text-[16px] font-bold text-ink">{Math.round(h.temp)}°</span>
                          <span className="mt-1 text-[12px] text-body">{h.prob} %</span>
                        </li>
                      ))}
                    </ul>
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-line bg-white px-4 sm:px-6 lg:col-span-2">
                    <p className="pt-4 text-[16px] font-bold text-ink sm:pt-6">7 prochains jours</p>
                    <ul className="mt-1 divide-y divide-line">
                      {data.daily.time.map((d, i) => (
                        <li key={d} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-3 py-3 sm:gap-6">
                          <span className="truncate text-[15px] font-bold text-ink sm:text-[16px]">{fmtDay(d, i)}</span>
                          <span className="inline-flex w-[58px] items-center justify-end gap-1 text-[13px] text-body sm:w-[70px]">
                            <Droplets size={14} className="text-brand-dark" aria-hidden="true" />
                            {data.daily.precipitation_probability_max[i] ?? 0} %
                          </span>
                          <WeatherIcon code={data.daily.weather_code[i]} size={22} className="text-brand-dark" />
                          <span className="w-[74px] whitespace-nowrap text-right text-[15px] sm:text-[16px]">
                            <span className="font-bold text-ink">{Math.round(data.daily.temperature_2m_max[i])}°</span>
                            <span className="text-muted"> / {Math.round(data.daily.temperature_2m_min[i])}°</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WeatherSkeleton() {
  return (
    <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5" aria-label="Chargement de la météo">
      <div className="h-[280px] animate-pulse rounded-[20px] bg-line" />
      <div className="h-[220px] animate-pulse rounded-[20px] bg-white lg:h-auto" />
      <div className="h-[150px] animate-pulse rounded-[20px] bg-white lg:col-span-2" />
      <div className="h-[320px] animate-pulse rounded-[20px] bg-white lg:col-span-2" />
    </div>
  );
}
