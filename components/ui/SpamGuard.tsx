"use client";

import { useEffect, useRef } from "react";
import { HONEYPOT_FIELD } from "@/lib/form-security";

/**
 * Hidden honeypot input. Humans never see or fill it; most bots fill every
 * field. Read it with `form.elements.namedItem(HONEYPOT_FIELD)`.
 */
export function HoneypotField() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Timestamp (ms) of when the form became interactive, for the minimum-fill-time check. */
export function useFormStartedAt() {
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  return startedAt;
}

/** Fields to merge into a form's JSON payload. */
export function spamFields(form: HTMLFormElement, startedAt: number) {
  const hp = form.elements.namedItem(HONEYPOT_FIELD) as HTMLInputElement | null;
  return { [HONEYPOT_FIELD]: hp?.value ?? "", startedAt };
}
