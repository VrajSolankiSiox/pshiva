"use client";

import { useState } from "react";

type SubmitState = "idle" | "submitting" | "sent" | "error";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setStatusMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Unable to send your message.");
      }

      form.reset();
      setSubmitState("sent");
      setStatusMessage("Message sent. We will get back to you soon.");
    } catch (error) {
      setSubmitState("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message right now.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-white/14 bg-white/[0.06] p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-6"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Contact us</h2>
        <p className="mt-2 text-sm leading-6 text-white/55">
          Send your inquiry directly to our inbox.
        </p>
      </div>

      <label className="block text-sm font-medium text-white/75">
        Name
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          className="mt-2 h-12 w-full border border-white/15 bg-black/45 px-4 text-base text-white outline-none transition placeholder:text-white/30 focus:border-white/55"
          placeholder="Your name"
        />
      </label>

      <label className="mt-5 block text-sm font-medium text-white/75">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-2 h-12 w-full border border-white/15 bg-black/45 px-4 text-base text-white outline-none transition placeholder:text-white/30 focus:border-white/55"
          placeholder="you@example.com"
        />
      </label>

      <label className="mt-5 block text-sm font-medium text-white/75">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-none border border-white/15 bg-black/45 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/30 focus:border-white/55"
          placeholder="Tell us how we can help"
        />
      </label>

      <button
        type="submit"
        disabled={submitState === "submitting"}
        className="mt-6 h-12 w-full bg-white px-5 text-sm font-semibold tracking-wide text-black transition hover:bg-white/86 disabled:cursor-not-allowed disabled:bg-white/45"
      >
        {submitState === "submitting" ? "Sending..." : "Send message"}
      </button>

      {statusMessage ? (
        <p
          className={`mt-4 text-sm leading-6 ${
            submitState === "sent" ? "text-emerald-300" : "text-red-300"
          }`}
          role="status"
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
