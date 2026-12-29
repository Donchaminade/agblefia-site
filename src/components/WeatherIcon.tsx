import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Moon,
  Sun,
} from "lucide-react";
import { weatherKind } from "../lib/weather";

export function WeatherIcon({
  code,
  isDay = 1,
  size = 24,
  className = "",
}: {
  code: number;
  isDay?: number;
  size?: number;
  className?: string;
}) {
  const kind = weatherKind(code);
  const props = { size, strokeWidth: 1.7, className, "aria-hidden": true } as const;
  switch (kind) {
    case "clear":
      return isDay ? <Sun {...props} /> : <Moon {...props} />;
    case "partly":
      return isDay ? <CloudSun {...props} /> : <CloudMoon {...props} />;
    case "fog":
      return <CloudFog {...props} />;
    case "drizzle":
      return <CloudDrizzle {...props} />;
    case "rain":
    case "showers":
      return <CloudRain {...props} />;
    case "thunder":
      return <CloudLightning {...props} />;
    default:
      return <Cloud {...props} />;
  }
}
