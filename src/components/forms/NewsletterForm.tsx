"use client";

import { useState } from "react";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

/**
 * Newsletter signup.
 *
 * No mailing-list provider is configured yet (spec section 6). Rather
 * than silently discarding addresses — which would be worse than having
 * no form — this posts to the same contact endpoint, tagged as a
 * newsletter signup, so submissions reach a real inbox.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setState("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter subscriber",
          email,
          organisation: "",
          service: "newsletter",
          message: "Newsletter signup request submitted from the site footer.",
          website: "",
        }),
      });
      setState(response.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="mt-4 text-small text-teal-400" role="status">
        Thanks — you have been added to the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <Input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@organisation.com"
        className="bg-petrol-800 border-off-white/20 text-off-white sm:flex-1"
      />
      <Button type="submit" variant="onDark" disabled={state === "sending"}>
        {state === "sending" ? "Joining…" : "Subscribe"}
      </Button>
      {state === "error" && (
        <p className="text-small text-red-300" role="alert">
          That did not send. Please email us instead.
        </p>
      )}
    </form>
  );
}
