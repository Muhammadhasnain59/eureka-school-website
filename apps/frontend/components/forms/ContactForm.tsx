"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormValues } from "@/lib/validation/contactSchema";
import { submitContactMessage, ApiError } from "@/lib/api/client";
import { TurnstileWidget } from "@/components/shared/TurnstileWidget";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      await submitContactMessage(values);
      setStatus("success");
      reset();
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-md border border-gold bg-ivoryWarm p-6">
        <p className="font-display text-lg text-navy">Thanks for reaching out.</p>
        <p className="mt-2 text-sm text-inkSoft">We&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-navy">
          Name
        </label>
        <input
          id="name"
          type="text"
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("name")}
        />
        {errors.name && <p className="mt-1 text-xs text-maroon">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-navy">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("email")}
        />
        {errors.email && <p className="mt-1 text-xs text-maroon">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-semibold text-navy">
          Subject <span className="font-normal text-inkSoft">(optional)</span>
        </label>
        <input
          id="subject"
          type="text"
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("subject")}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-maroon">{errors.message.message}</p>}
      </div>

      <TurnstileWidget onVerify={(token) => setValue("turnstileToken", token, { shouldValidate: true })} />
      {errors.turnstileToken && <p className="text-xs text-maroon">{errors.turnstileToken.message}</p>}

      {serverError && <p className="text-sm text-maroon">{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-maroon px-6 py-3 text-sm font-bold text-ivory transition hover:bg-maroonDark disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
