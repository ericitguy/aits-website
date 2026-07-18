"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/field";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: "", organisation: "", service: "" },
  });

  async function onSubmit(values: ContactInput) {
    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setStatus({
          kind: "error",
          message: data.error ?? "Something went wrong. Please email us directly.",
        });
        return;
      }

      setStatus({ kind: "sent" });
      reset();
    } catch {
      setStatus({
        kind: "error",
        message: "We could not reach the server. Please check your connection or email us directly.",
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div
        role="status"
        className="rounded-xl border border-green-700/30 bg-green-700/5 p-8 dark:border-teal-400/30 dark:bg-teal-400/5"
      >
        <p className="font-heading text-h3 font-bold">Message sent</p>
        <p className="mt-3 text-gray-500 dark:text-off-white/75">
          Thank you — we have your enquiry and will reply from {siteConfig.contact.email}, usually
          within one working day.
        </p>
        <Button className="mt-6" variant="ghost" onClick={() => setStatus({ kind: "idle" })}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="name-error">{errors.name?.message}</FieldError>
        </div>

        <div>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error">{errors.email?.message}</FieldError>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="organisation">Organisation (optional)</Label>
          <Input id="organisation" autoComplete="organization" {...register("organisation")} />
        </div>

        <div>
          <Label htmlFor="service">What can we help with?</Label>
          <Select
            id="service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
          >
            <option value="">Select a service…</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </Select>
          <FieldError id="service-error">{errors.service?.message}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          rows={6}
          placeholder="Tell us what you are trying to change, and any deadline you are working to."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        <FieldError id="message-error">{errors.message?.message}</FieldError>
      </div>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div aria-live="polite">
        {status.kind === "error" && (
          <p className="rounded-lg border border-red-600/30 bg-red-50 p-4 text-small text-red-700 dark:bg-red-950/30 dark:text-red-300">
            {status.message} You can always reach us at{" "}
            <a className="underline" href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            .
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
