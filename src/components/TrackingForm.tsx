"use client";

import { useMemo, useState, useTransition } from "react";
import {
  Search,
  PackageCheck,
  Clock,
  Plane,
  Warehouse,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { publicGetTracking } from "@/app/mamadousk/actions";
import { TRACKING_STATUSES, type TrackingRecord } from "@/lib/tracking-types";
import { useLang } from "@/components/LanguageProvider";

const ICONS = [CheckCircle2, Warehouse, PackageCheck, Plane, MapPin, Clock];

function normalizeCode(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

export function TrackingForm() {
  const { t, lang } = useLang();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<
    | null
    | { kind: "invalid"; code: string }
    | { kind: "notfound"; code: string }
    | { kind: "found"; record: TrackingRecord }
  >(null);
  const [pending, startTransition] = useTransition();

  const normalized = normalizeCode(input);
  const statusLabels =
    lang === "en"
      ? [
          "Order confirmed",
          "Received at warehouse",
          "Check & packaging",
          "In flight to Kinshasa",
          "Arrived in Kinshasa",
          "Ready for pickup",
        ]
      : [...TRACKING_STATUSES];

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = normalizeCode(input);
    if (!/^ADH-[A-Z0-9]{5}$/.test(code)) {
      setResult({ kind: "invalid", code });
      return;
    }
    startTransition(async () => {
      const record = await publicGetTracking(code);
      if (record) setResult({ kind: "found", record });
      else setResult({ kind: "notfound", code });
    });
  };

  const progress = useMemo(() => {
    if (result?.kind !== "found") return -1;
    return TRACKING_STATUSES.indexOf(result.record.status);
  }, [result]);

  return (
    <div className="mx-auto max-w-2xl">
      <form
        className="rounded-xl border border-line bg-bg-inverse p-3 sm:p-4"
        onSubmit={onSubmit}
      >
        <label htmlFor="tracking-code" className="sr-only">
          {t("tracking.kicker")}
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
            <input
              id="tracking-code"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("tracking.placeholder")}
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-lg border border-line bg-white py-3 pl-10 pr-4 font-mono text-sm text-fg outline-none transition-colors placeholder:text-fg-muted/70 focus:border-accent"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong disabled:opacity-50"
            disabled={normalized.length === 0 || pending}
          >
            {pending ? t("tracking.loading") : t("tracking.btn")}
          </button>
        </div>
        <p className="mt-2.5 px-1 text-xs text-fg-muted">
          {t("tracking.format")} <span className="font-mono">ADH-XXXXX</span>.{" "}
          {t("tracking.formatNote")}
        </p>
      </form>

      {result?.kind === "invalid" && (
        <div className="mt-6 rounded-xl border border-danger/25 bg-danger/[0.04] p-5">
          <p className="font-display text-base font-semibold text-fg">
            {t("tracking.invalidTitle")}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
            <span className="font-mono">{result.code || "—"}</span>{" "}
            {t("tracking.invalidDesc")}{" "}
            <span className="font-mono">ADH-XXXXX</span>.
          </p>
        </div>
      )}

      {result?.kind === "notfound" && (
        <div className="mt-6 rounded-xl border border-line bg-white p-5">
          <p className="font-display text-base font-semibold text-fg">
            {t("tracking.notfoundTitle")}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
            {t("tracking.notfoundDesc")}{" "}
            <span className="font-mono">{result.code}</span>.{" "}
            {t("tracking.notfoundHelp")}
          </p>
        </div>
      )}

      {result?.kind === "found" && (
        <div className="mt-6 rounded-xl border border-line bg-white p-6 sm:p-7">
          <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.12em] text-fg-muted uppercase">
                {t("tracking.kicker")}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-fg">
                {result.record.code}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-md border border-accent/25 bg-accent/[0.07] px-3 py-1.5 text-xs font-medium text-accent-text">
              <span className="size-1.5 rounded-full bg-accent" />
              {statusLabels[progress] || result.record.status}
            </div>
          </div>

          {result.record.note && (
            <p className="mt-5 rounded-lg bg-bg-inverse px-4 py-3 text-sm text-fg-muted">
              <span className="font-medium text-fg">{t("tracking.note")}</span>{" "}
              {result.record.note}
            </p>
          )}

          <div className="mt-7 space-y-0">
            {statusLabels.map((status, i) => {
              const done = i <= progress;
              const current = i === progress;
              const Icon = ICONS[i];
              return (
                <div key={status} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border ${
                        done
                          ? "border-accent/40 bg-accent/[0.08] text-accent-text"
                          : "border-line bg-bg-inverse text-fg-muted/50"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>
                    {i < statusLabels.length - 1 && (
                      <div
                        className={`my-1 w-px flex-1 min-h-7 ${
                          done && !current ? "bg-accent/40" : "bg-line"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-6 pt-1.5">
                    <p
                      className={`font-display text-sm font-semibold ${
                        done ? "text-fg" : "text-fg-muted"
                      }`}
                    >
                      {status}
                      {current && (
                        <span className="ml-2 text-xs font-medium text-accent-text">
                          {t("tracking.current")}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-2 border-t border-line pt-4 text-xs text-fg-muted">
            {t("tracking.updated")}{" "}
            {new Date(result.record.updatedAt).toLocaleString(
              lang === "en" ? "en-US" : "fr-CD",
              { dateStyle: "medium", timeStyle: "short" }
            )}
          </p>
        </div>
      )}
    </div>
  );
}
