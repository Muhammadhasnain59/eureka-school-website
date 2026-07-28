"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { admissionsSchema, AdmissionsFormValues } from "@/lib/validation/admissionsSchema";
import { submitAdmissionsInquiry, ApiError } from "@/lib/api/client";
import { PROGRAMS } from "@/lib/navigation";
import { TurnstileWidget } from "@/components/shared/TurnstileWidget";

export function AdmissionsForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionsFormValues>({
    resolver: zodResolver(admissionsSchema),
    defaultValues: { program: "Play Group" },
  });

  const onSubmit = async (values: AdmissionsFormValues) => {
    setServerError(null);
    try {
      await submitAdmissionsInquiry(values);
      setStatus("success");
      reset();
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-md border border-gold bg-ivoryWarm p-6">
        <p className="font-display text-lg text-navy">Thank you — we&apos;ve received your inquiry.</p>
        <p className="mt-2 text-sm text-inkSoft">Our admissions team will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field — invisible to real users, silently rejected by the API if filled in */}
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label htmlFor="childName" className="block text-sm font-semibold text-navy">
          Child&apos;s Name
        </label>
        <input
          id="childName"
          type="text"
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("childName")}
        />
        {errors.childName && <p className="mt-1 text-xs text-maroon">{errors.childName.message}</p>}
      </div>

      <div>
        <label htmlFor="parentName" className="block text-sm font-semibold text-navy">
          Parent / Guardian Name
        </label>
        <input
          id="parentName"
          type="text"
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("parentName")}
        />
        {errors.parentName && <p className="mt-1 text-xs text-maroon">{errors.parentName.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
            {...register("phone")}
          />
          {errors.phone && <p className="mt-1 text-xs text-maroon">{errors.phone.message}</p>}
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
      </div>

      <div>
        <label htmlFor="program" className="block text-sm font-semibold text-navy">
          Program
        </label>
        <select
          id="program"
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("program")}
        >
          {PROGRAMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {errors.program && <p className="mt-1 text-xs text-maroon">{errors.program.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy">
          Message <span className="font-normal text-inkSoft">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          className="mt-1 w-full rounded border border-border px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          {...register("message")}
        />
      </div>

      <TurnstileWidget onVerify={(token) => setValue("turnstileToken", token, { shouldValidate: true })} />
      {errors.turnstileToken && <p className="text-xs text-maroon">{errors.turnstileToken.message}</p>}

      {serverError && <p className="text-sm text-maroon">{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-maroon px-6 py-3 text-sm font-bold text-ivory transition hover:bg-maroonDark disabled:opacity-60"
      >
        {isSubmitting ? "Submitting…" : "Submit Inquiry"}
      </button>
    </form>
  );
}
