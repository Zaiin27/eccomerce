"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StarIcon, CheckIcon } from "@/components/icons";

export function ReviewForm({ productSlug }: { productSlug: string }) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug,
          rating,
          author,
          location,
          title,
          body,
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Something went wrong");
      setStatus("done");
      setMessage("Thank you — your review is live.");
      setAuthor("");
      setLocation("");
      setTitle("");
      setBody("");
      router.refresh();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-sand-200 bg-sand-100 p-6">
      <p className="font-display text-xl">Write a review</p>
      <p className="mt-1 text-[13px] text-ink-muted">
        Owned this piece for a while? Tell the next person what to expect.
      </p>

      <div className="mt-5 flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = (hover || rating) >= star;
          return (
            <button
              key={star}
              type="button"
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
              aria-label={`${star} star${star === 1 ? "" : "s"}`}
              className={`transition ${filled ? "text-clay-500" : "text-sand-400"} hover:scale-110`}
            >
              <StarIcon filled={filled} className="h-6 w-6" />
            </button>
          );
        })}
        <span className="ml-2 text-[13px] text-ink-soft">{rating}.0</span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">Name</span>
          <input
            required
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
            placeholder="Alex Morgan"
          />
        </label>
        <label className="block">
          <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
            Location (optional)
          </span>
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
            placeholder="Seattle, US"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">Headline</span>
        <input
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="mt-1.5 w-full rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
          placeholder="Better than the photos"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
          Your review
        </span>
        <textarea
          required
          rows={4}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          className="mt-1.5 w-full resize-none rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
          placeholder="How does it live in your home?"
        />
      </label>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-espresso px-7 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600 disabled:opacity-60"
        >
          {status === "sending" ? "Posting…" : "Post review"}
        </button>
        {status === "done" && (
          <span className="flex items-center gap-2 text-[13px] text-sage-600 animate-fade-in">
            <CheckIcon className="h-4 w-4" /> {message}
          </span>
        )}
        {status === "error" && (
          <span className="text-[13px] text-clay-600">{message}</span>
        )}
      </div>
    </form>
  );
}
