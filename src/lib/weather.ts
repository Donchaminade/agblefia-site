export type Place = { name: string; lat: number; lon: number };

/** Villes du Togo et coordonnées réelles (chef-lieu). */
export const CITIES: Place[] = [
  { name: "Lomé", lat: 6.1375, lon: 1.2123 },
  { name: "Aného", lat: 6.2279, lon: 1.5919 },
  { name: "Tsévié", lat: 6.4261, lon: 1.2133 },
  { name: "Kpalimé", lat: 6.9, lon: 0.6333 },
  { name: "Atakpamé", lat: 7.5333, lon: 1.1333 },
  { name: "Sokodé", lat: 8.9833, lon: 1.1333 },
  { name: "Bassar", lat: 9.25, lon: 0.7833 },
  { name: "Kara", lat: 9.5511, lon: 1.1861 },
  { name: "Mango", lat: 10.3592, lon: 0.4708 },
  { name: "Dapaong", lat: 10.8623, lon: 0.2076 },
];

export type Forecast = {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: (number | null)[];
    weather_code: number[];
    is_day: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: (number | null)[];
    precipitation_sum: number[];
  };
};

export async function fetchForecast(lat: number, lon: number, signal?: AbortSignal): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day",
    hourly: "temperature_2m,precipitation_probability,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum",
    timezone: "Africa/Lome",
    forecast_days: "7",
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  return (await res.json()) as Forecast;
}

export type WeatherKind =
  | "clear"
  | "partly"
  | "cloud"
  | "fog"
  | "drizzle"
  | "rain"
  | "showers"
  | "thunder";

export function weatherKind(code: number): WeatherKind {
  if (code === 0) return "clear";
  if (code === 1 || code === 2) return "partly";
  if (code === 3) return "cloud";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if ((code >= 61 && code <= 67) || code === 82) return "rain";
  if (code >= 80 && code <= 81) return "showers";
  if (code >= 95) return "thunder";
  if (code >= 71 && code <= 77) return "rain";
  return "cloud";
}

export function weatherLabel(code: number): string {
  const map: Record<number, string> = {
    0: "Ciel dégagé",
    1: "Peu nuageux",
    2: "Partiellement nuageux",
    3: "Couvert",
    45: "Brouillard",
    48: "Brouillard givrant",
    51: "Bruine légère",
    53: "Bruine",
    55: "Bruine forte",
    56: "Bruine verglaçante",
    57: "Bruine verglaçante forte",
    61: "Pluie faible",
    63: "Pluie",
    65: "Forte pluie",
    66: "Pluie verglaçante",
    67: "Pluie verglaçante forte",
    80: "Averses faibles",
    81: "Averses",
    82: "Fortes averses",
    95: "Orage",
    96: "Orage avec grêle",
    99: "Orage avec forte grêle",
  };
  return map[code] ?? "Conditions variables";
}

/** Index de la première heure >= heure courante (heure locale du lieu). */
export function currentHourIndex(f: Forecast): number {
  const now = f.current.time.slice(0, 13);
  const i = f.hourly.time.findIndex((t) => t.slice(0, 13) >= now);
  return i < 0 ? 0 : i;
}

export type Hint = { tone: "rain" | "heat" | "wind" | "ok"; title: string; text: string };

/** Conseil du jour calculé à partir des prévisions réelles des prochaines 24 h. */
export function farmingHint(f: Forecast): Hint {
  const start = currentHourIndex(f);
  const probs = f.hourly.precipitation_probability.slice(start, start + 24).map((p) => p ?? 0);
  const maxRain = probs.length ? Math.max(...probs) : 0;
  const rainIn = probs.findIndex((p) => p > 60);
  const maxTemp = Math.max(...f.hourly.temperature_2m.slice(start, start + 24));
  const wind = f.current.wind_speed_10m;

  if (maxRain > 60) {
    const when = rainIn <= 1 ? "dans les prochaines heures" : `dans environ ${rainIn} h`;
    return {
      tone: "rain",
      title: "Pluie probable : reportez les traitements",
      text: `La probabilité de pluie atteint ${maxRain} % ${when}. Un traitement ou un épandage d'engrais risquerait d'être lessivé.`,
    };
  }
  if (maxTemp >= 35 || f.current.apparent_temperature >= 38) {
    return {
      tone: "heat",
      title: "Forte chaleur : pensez à l'irrigation",
      text: `Jusqu'à ${Math.round(maxTemp)} °C prévus dans les prochaines 24 h. Arrosez tôt le matin ou en fin de journée et surveillez les jeunes plants.`,
    };
  }
  if (wind >= 30) {
    return {
      tone: "wind",
      title: "Vent soutenu : évitez les pulvérisations",
      text: `Vent de ${Math.round(wind)} km/h en ce moment. Attendez qu'il faiblisse avant de traiter pour limiter la dérive des produits.`,
    };
  }
  if (maxRain >= 35) {
    return {
      tone: "rain",
      title: "Risque de pluie modéré",
      text: `Probabilité de pluie jusqu'à ${maxRain} % dans les prochaines 24 h. Surveillez le ciel avant de traiter ou de sécher une récolte.`,
    };
  }
  return {
    tone: "ok",
    title: "Conditions favorables aux travaux des champs",
    text: `Pas de pluie importante attendue dans les prochaines 24 h (probabilité maximale ${maxRain} %), température jusqu'à ${Math.round(maxTemp)} °C.`,
  };
}

export function fmtHour(iso: string): string {
  return `${Number(iso.slice(11, 13))} h`;
}

export function fmtDay(iso: string, index: number): string {
  if (index === 0) return "Aujourd'hui";
  if (index === 1) return "Demain";
  const d = new Date(`${iso}T12:00:00Z`);
  const s = new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: "UTC" }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function fmtUpdated(iso: string): string {
  return `${iso.slice(11, 13)} h ${iso.slice(14, 16)}`;
}
