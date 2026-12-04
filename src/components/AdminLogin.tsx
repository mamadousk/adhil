"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { loginAdmin } from "@/app/mamadousk/actions";

export function AdminLogin() {
  const router = useRouter();
  const [state, action, pending] = useActionState(loginAdmin, null);

  useEffect(() => {
    if (state && !state.error) {
      router.refresh();
    }
  }, [state, router]);

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-xl border border-line bg-white p-7 sm:p-8">
        <div className="flex size-10 items-center justify-center rounded-lg bg-bg-inverse text-fg border border-line">
          <Lock className="size-4.5" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Accès administration</h1>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
          Cette page est réservée à l&apos;administration Adhilix.
        </p>

        <form action={action} className="mt-6 space-y-4">
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-fg">
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
              placeholder="Entrez le mot de passe"
            />
          </div>
          {state?.error && (
            <p className="rounded-lg bg-danger/[0.08] px-4 py-3 text-sm text-danger">{state.error}</p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong disabled:opacity-60"
          >
            {pending ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
