import { useEffect, useState } from "react";
import logo from "@/assets/gta-vi-mark.png.asset.json";
import { gtaCountdown } from "@/lib/gta-countdown";

export function GtaCountdown() {
  const [remaining, setRemaining] = useState<ReturnType<typeof gtaCountdown> | null>(null);
  useEffect(() => {
    const tick = () => setRemaining(gtaCountdown(Date.now()));
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <a
      href="https://www.rockstargames.com/VI"
      target="_blank"
      rel="noreferrer"
      aria-label="GTA VI release countdown — November 19, 2026"
      title="Official release date: 19 November 2026. Countdown to 00:00 UTC; regional unlock times may differ."
      className="flex shrink-0 items-center gap-2 rounded-sm text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <img src={logo.url} alt="Grand Theft Auto VI official logo" width={48} height={38} className="h-9 w-11 object-contain md:h-10 md:w-12" />
      <div>
        <p className="text-[9px] leading-4 text-muted-foreground">19 NOV 2026</p>
        {remaining?.reached ? (
          <p className="text-xs font-semibold">Release day reached</p>
        ) : (
          <div role="timer" aria-live="off" className="flex gap-1.5 font-mono text-xs tabular-nums md:text-sm">
            {(["days", "hours", "minutes", "seconds"] as const).map((unit, i) => (
              <span key={unit} className="inline-flex min-w-5 items-baseline gap-0.5">
                {remaining ? String(remaining[unit]).padStart(2, "0") : "--"}
                <span className="font-sans text-[9px] text-muted-foreground">{["d", "h", "m", "s"][i]}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}