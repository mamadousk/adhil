import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center pt-28 pb-20">
      <div className="container-shell text-center">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
          Erreur 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
          Page introuvable
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-fg-muted">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/suivi"
            className="inline-flex items-center justify-center rounded-lg border border-line bg-white px-5 py-3 text-sm font-medium text-fg transition-colors hover:bg-bg-inverse"
          >
            Suivre un colis
          </Link>
        </div>
      </div>
    </main>
  );
}
