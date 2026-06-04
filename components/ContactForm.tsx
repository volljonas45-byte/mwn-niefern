"use client";

import { useState } from "react";
import { Check } from "./icons";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-line bg-mist p-12 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
          <Check width={28} height={28} />
        </span>
        <h3 className="mt-5 text-xl font-bold text-ink">Vielen Dank für Ihre Nachricht!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Wir haben Ihre Anfrage erhalten und melden uns schnellstmöglich bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name *" name="name" required />
        <Field label="Firma" name="firma" />
        <Field label="E-Mail *" name="email" type="email" required />
        <Field label="Telefon" name="telefon" type="tel" />
      </div>
      <div className="mt-5">
        <label className="mb-1.5 block text-sm font-medium text-ink">Ihre Nachricht *</label>
        <textarea
          name="nachricht"
          required
          rows={5}
          className="w-full rounded-xl border border-line bg-mist/40 px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:bg-white"
          placeholder="Beschreiben Sie kurz Ihre Anfrage – z. B. Walzentyp, Maße oder gewünschten Service."
        />
      </div>
      <label className="mt-4 flex items-start gap-3 text-xs text-muted">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-brand" />
        <span>
          Ich habe die <a href="/datenschutz" className="text-brand hover:underline">Datenschutzerklärung</a> gelesen
          und bin mit der Verarbeitung meiner Daten zur Bearbeitung der Anfrage einverstanden.
        </span>
      </label>
      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        Nachricht senden
      </button>
      <p className="mt-3 text-xs text-muted">* Pflichtfelder</p>
    </form>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-line bg-mist/40 px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:bg-white"
      />
    </div>
  );
}
