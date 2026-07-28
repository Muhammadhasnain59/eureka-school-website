"use client";

import { useEffect, useId } from "react";
import Script from "next/script";

declare global {
  interface Window {
    [callback: string]: unknown;
  }
}

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
}

/**
 * Renders a Cloudflare Turnstile challenge and forwards the resulting
 * token to the parent form via onVerify. Each instance gets a unique
 * global callback name (via useId) so multiple forms can coexist on
 * one page without clobbering each other.
 */
export function TurnstileWidget({ onVerify }: TurnstileWidgetProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const callbackName = `onTurnstileVerify_${id}`;

  useEffect(() => {
    window[callbackName] = onVerify;
    return () => {
      delete window[callbackName];
    };
  }, [callbackName, onVerify]);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  if (!siteKey) {
    // Fails loudly in dev so you notice the env var is missing, rather than
    // silently blocking every form submission.
    return (
      <p className="text-xs text-maroon">
        NEXT_PUBLIC_TURNSTILE_SITE_KEY is not set — verification widget hidden.
      </p>
    );
  }

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="cf-turnstile" data-sitekey={siteKey} data-callback={callbackName} />
    </>
  );
}
