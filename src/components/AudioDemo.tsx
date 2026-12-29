import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

function fmt(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
}

/** Lecteur audio simple et accessible : lecture/pause + progression. */
export function AudioPlayer({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setTime(a.currentTime);
    const onMeta = () => {
      if (Number.isFinite(a.duration)) setDuration(a.duration);
    };
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("durationchange", onMeta);
    a.addEventListener("ended", onEnd);
    if (a.readyState >= HTMLMediaElement.HAVE_METADATA) onMeta();
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("durationchange", onMeta);
      a.removeEventListener("ended", onEnd);
    };
  }, [src]);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      void a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  const seek = (v: number) => {
    const a = ref.current;
    if (!a) return;
    a.currentTime = v;
    setTime(v);
  };

  const pct = duration ? (time / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-3 rounded-full border border-line bg-surface py-2 pl-2 pr-4">
      <audio ref={ref} src={src} preload="metadata" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Mettre en pause : ${label}` : `Écouter : ${label}`}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-deep text-white transition-colors hover:bg-ink"
      >
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} className="ml-[2px]" aria-hidden="true" />}
      </button>
      <input
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={time}
        onChange={(e) => seek(Number(e.target.value))}
        aria-label={`Progression : ${label}`}
        aria-valuetext={`${fmt(time)} sur ${fmt(duration)}`}
        className="audio-range min-w-0 flex-1"
        style={{ ["--pct" as string]: `${pct}%` }}
      />
      <span className="shrink-0 whitespace-nowrap text-[13px] tabular-nums text-body" aria-hidden="true">
        {fmt(time)} / {fmt(duration)}
      </span>
    </div>
  );
}

export function UnavailableAudio() {
  return (
    <div className="flex items-center gap-3 rounded-full border border-dashed border-line bg-surface py-2 pl-2 pr-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white text-muted" aria-hidden="true">
        <Volume2 size={18} />
      </span>
      <span className="text-[14px] font-bold text-body">Audio bientôt disponible</span>
    </div>
  );
}
