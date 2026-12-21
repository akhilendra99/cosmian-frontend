"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

export function EnquiryForm({ subject }: { subject: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const result = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, subject }),
      });
      setStatus(result.ok ? "sent" : "failed");
    } catch { setStatus("failed"); }
  }

  if (status === "sent") return <div className="form-success" role="status">
    <Check size={24}/><div><strong>Enquiry received</strong><p>Thank you for sharing your details with COSMIAN.</p></div>
  </div>;

  return <form className="enquiry" onSubmit={submit}>
    <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
    <label>{subject === "Request a call" ? "Your phone number and preferred time" : subject === "Careers" ? "Tell us about your interests" : "How can we help?"}
      <textarea name="message" required rows={4} maxLength={2000}/></label>
    {status === "failed" && <p className="form-error" role="alert">Your enquiry could not be saved. Please check your details and try again.</p>}
    <button className="btn btn-primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight size={18}/></button>
  </form>;
}
