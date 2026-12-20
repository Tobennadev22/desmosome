"use client";

import { useState } from "react";
import { buildMailto } from "@/lib/mailto";

/** Opens the visitor's email app with a prefilled subscription request. */
export default function NewsletterForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email").trim();
    if (!email) return;

    setMessage("Opening your email app…");
    window.location.href = buildMailto(
      "Newsletter subscription",
      `Please add ${email} to the Desmosome newsletter.`,
    );
  }

  return (
    <form className="newsletter" onSubmit={handleSubmit}>
      <label htmlFor="news-email">Field notes, twice a month</label>
      <div className="newsletter-row">
        <input
          id="news-email"
          name="email"
          type="email"
          required
          placeholder="Email address"
          autoComplete="email"
        />
        <button type="submit">Subscribe</button>
      </div>
      {message && <p className="newsletter-note">{message}</p>}
    </form>
  );
}
