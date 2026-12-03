"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-[var(--blue)]";

export default function ContactForm({ initialSubject = "" }: { initialSubject?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(
    initialSubject ? "Broken link / update report" : "Listing suggestion"
  );
  const [message, setMessage] = useState(
    initialSubject ? `Regarding listing: ${initialSubject}\n` : ""
  );
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 12) {
      setError("Please include at least a brief description (12+ characters).");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[var(--blue)]" />
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Inquiry prepared
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              Thank you, {name.trim()}. Your {topic.toLowerCase()} note has been validated and logged in this session. Once backend submission routing is enabled in Phase 2, inquiries will dispatch automatically.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setMessage("");
              }}
              className="mt-4 rounded-lg border border-[var(--line)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--blue)]"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6"
    >
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-950/30 px-4 py-3 text-sm text-rose-200"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-200">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-200">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-200">
          Inquiry Type
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={fieldClass}
        >
          <option value="Listing suggestion">Suggest a game or software release</option>
          <option value="Broken link / update report">Broken link or version update report</option>
          <option value="Publisher verification">Publisher verification / takedown</option>
          <option value="General feedback">General feedback</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-200">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include the official HTTPS release URL or details about the listing..."
          className={fieldClass}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-[var(--violet)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9] sm:w-auto"
      >
        Submit inquiry
      </button>
    </form>
  );
}
