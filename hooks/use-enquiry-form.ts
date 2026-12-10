"use client";

import { useRef, useState, type FormEvent } from "react";

export function useEnquiryForm() {
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [succeeded, setSucceeded] = useState(false);
  const [acknowledgementSent, setAcknowledgementSent] = useState(false);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    pending.current = true;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send your enquiry. Please try again.");
      }
      form.reset();
      setAcknowledgementSent(Boolean(result.acknowledgementSent));
      setSucceeded(true);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "We could not submit your enquiry at this time. Please try again or contact us directly at t@negotiationarchitecture.com. Your entered information has been retained.");
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return { sending, status, succeeded, acknowledgementSent, submitEnquiry };
}
