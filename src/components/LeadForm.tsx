import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { trackLead } from "../utils/analytics";

export default function LeadForm({
  id, source, projectName, title = "Get Details & Price", subtitle = "Free site visit · No obligation",
}: {
  id?: string; source: string; projectName: string; title?: string; subtitle?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const busy = useRef(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const digits = phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(digits)) return setError("Enter a valid 10-digit mobile number.");
    const mail = email.trim();
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return setError("Please enter a valid email address.");
    setError("");
    busy.current = true;
    setStatus("loading");
    try {
      const qs = new URLSearchParams(window.location.search);
      const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"]
        .filter((k) => qs.get(k))
        .map((k) => `${k}=${qs.get(k)}`)
        .join(", ");
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: name.trim(),
          phone: digits,
          email: mail,
          propertyType: `${projectName} (Landing page)`,
          message: `${mail ? `Email: ${mail} | ` : ""}Source: ${source}${utm ? ` | ${utm}` : ""}`,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      window.gtag?.("event", "generate_lead");
      window.gtag_report_conversion?.();
      trackLead({ method: "form", source: `landing_${source}` });
      setStatus("done");
    } catch (err) {
      console.error("Lead submit failed:", err);
      setError("Something went wrong. Please try again or call us.");
      setStatus("idle");
      busy.current = false;
    }
  };

  if (status === "done") {
    return (
      <div className="lp-form lp-form--done" id={id} role="status">
        <div className="lp-done-icon">✓</div>
        <h3>Thank you, {name.split(" ")[0]}!</h3>
        <p>Our property expert will call you shortly with plot details and pricing.</p>
      </div>
    );
  }

  return (
    <form className="lp-form" id={id} onSubmit={submit} noValidate>
      <h3>{title}</h3>
      <p className="lp-form-sub">{subtitle}</p>
      <label>
        <span>Your Name</span>
        <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
      </label>
      <label>
        <span>Mobile Number</span>
        <input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number" />
      </label>
      <label>
        <span>Email <em>(optional)</em></span>
        <input type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
      </label>
      {error && <p className="lp-error" role="alert">{error}</p>}
      <button type="submit" className="lp-btn lp-btn--primary lp-btn--full" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Enquire Now"}
      </button>
      <p className="lp-consent">By submitting, you agree to be contacted about this project.</p>
    </form>
  );
}
