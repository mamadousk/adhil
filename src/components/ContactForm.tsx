"use client";

import { useActionState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { sendContact } from "@/app/contact/actions";
import { useLang } from "@/components/LanguageProvider";

export function ContactForm() {
  const { t } = useLang();
  const [state, action, pending] = useActionState(sendContact, null);

  if (state?.ok) {
    return (
      <div className="rounded-xl border border-accent/25 bg-accent/[0.05] p-8 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent-text">
          <CheckCircle2 className="size-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-fg">
          {t("contact.form.sentTitle")}
        </h3>
        <p className="mt-2 text-sm text-fg-muted">
          {t("contact.form.sentDesc")}
        </p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className="rounded-xl border border-line bg-white p-6 sm:p-8 space-y-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={t("contact.form.name")}
          name="name"
          required
          placeholder={t("contact.form.name")}
        />
        <Field
          label={t("contact.form.email")}
          name="email"
          type="email"
          required
          placeholder="vous@exemple.com"
        />
      </div>
      <Field
        label={t("contact.form.subject")}
        name="subject"
        placeholder={t("contact.form.subject")}
      />
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-fg"
        >
          {t("contact.form.message")}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={t("contact.form.message")}
          className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent resize-y"
        />
      </div>

      {state?.error && (
        <p className="rounded-lg bg-danger/[0.08] px-4 py-3 text-sm text-danger">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong disabled:opacity-60"
      >
        <Send className="size-4" />
        {pending ? t("contact.form.sending") : t("contact.form.send")}
      </button>

      <p className="text-xs text-fg-muted text-center">
        {t("contact.form.direct")}{" "}
        <a
          href="mailto:hello@adhilix.com"
          className="font-medium text-fg underline decoration-line underline-offset-4 hover:text-accent-text"
        >
          hello@adhilix.com
        </a>
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-fg">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}
