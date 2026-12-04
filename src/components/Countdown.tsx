"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
};

function getTimeLeft(target: string): TimeLeft {
  const total = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
    total,
  };
}

const units: { key: keyof Omit<TimeLeft, "total">; label: string }[] = [
  { key: "days", label: "Jours" },
  { key: "hours", label: "Heures" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Secondes" },
];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

const emptySubscribe = () => () => {};

export function Countdown({ target }: { target: string }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    total: 1,
  });

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(target));
    const timeout = window.setTimeout(update, 0);
    const id = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(id);
    };
  }, [target]);

  const display = mounted
    ? timeLeft
    : { days: 0, hours: 0, minutes: 0, seconds: 0, total: 1 };

  if (mounted && timeLeft.total <= 0) {
    return (
      <div className="rounded-xl border border-line bg-bg-inverse px-8 py-10 text-center">
        <p className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
          La boutique est ouverte !
        </p>
        <p className="mt-2 text-sm text-fg-muted">
          Découvrez nos produits dès maintenant.
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-xl border border-line bg-bg-inverse sm:grid-cols-4 sm:divide-y-0"
      role="timer"
      aria-live="polite"
      aria-label="Compte à rebours avant l'ouverture de la boutique"
    >
      {units.map(({ key, label }) => (
        <div key={key} className="px-4 py-6 text-center sm:py-7">
          <div className="font-mono text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {key === "days" ? display[key] : pad(display[key])}
          </div>
          <div className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
