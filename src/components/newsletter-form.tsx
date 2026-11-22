"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

type SubmissionState = "idle" | "submitting" | "success" | "error";

export function NewsletterForm({ id = "newsletter-email" }: { id?: string }) {
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "");

    setState("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setState("error");
        setMessage(result.message ?? "We couldn’t add you to the list. Please try again.");
        return;
      }

      setState("success");
      setMessage(result.message ?? "You’re on the list.");
      form.reset();
    } catch {
      setState("error");
      setMessage("We couldn’t reach the signup service. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <label className="sr-only" htmlFor={id}>Email address</label>
      <div className="flex border-b border-foreground">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-secondary"
          disabled={state === "submitting" || state === "success"}
        />
        <button
          type="submit"
          className="inline-flex min-h-12 items-center gap-3 pl-4 text-xs font-medium uppercase tracking-[0.14em] disabled:opacity-50"
          disabled={state === "submitting" || state === "success"}
        >
          {state === "submitting" ? "Joining" : "Join"} <ArrowRight size={16} />
        </button>
      </div>
      <p className="mt-3 text-xs leading-5 text-secondary">
        By subscribing, you agree to receive occasional CITY21 updates. Unsubscribe any time.
      </p>
      {message ? (
        <p
          className="mt-3 text-sm"
          role={state === "error" ? "alert" : "status"}
          style={{ color: state === "error" ? "#9b332e" : "var(--foreground)" }}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
