import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink, Loader2, Mail, Phone, Send } from "lucide-react";
import { isPlaceholder, profile } from "../../data/portfolio";
import { useIsland } from "../../context/IslandContext";
import { GlassCard } from "../ui/GlassCard";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Txt } from "../ui/Txt";
import { MagneticButton } from "../ui/MagneticButton";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

interface ContactRow {
  key: string;
  label: string;
  value: string;
  display: string;
  href?: string;
  icon: ReactNode;
}

function CopyRow({ row }: { row: ContactRow }) {
  const { notify } = useIsland();
  const [copied, setCopied] = useState(false);
  const unavailable = isPlaceholder(row.value) || !row.value;

  const copy = async () => {
    if (unavailable) {
      notify({
        title: `${row.label} not added yet`,
        message: "Set it in src/data/portfolio.ts to enable copying.",
        tone: "info",
      });
      return;
    }
    try {
      await navigator.clipboard.writeText(row.value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = row.value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    notify({ title: "Copied to clipboard", message: row.value, tone: "success", duration: 2400 });
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <li>
      <GlassCard tilt={false} className="flex items-center gap-4 rounded-3xl p-4 sm:p-5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          {row.icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">{row.label}</p>
          <p className="truncate text-[15px] font-medium">
            <Txt>{row.display}</Txt>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={copy}
            aria-label={`Copy ${row.label}`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-[color-mix(in_srgb,var(--fg)_8%,transparent)] hover:text-fg active:scale-90"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "ok" : "copy"}
                initial={{ scale: 0.4, opacity: 0, rotate: -40 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="flex"
              >
                {copied ? <Check className="h-[18px] w-[18px] text-emerald-400" /> : <Copy className="h-[18px] w-[18px]" />}
              </motion.span>
            </AnimatePresence>
          </button>
          {row.href && !unavailable && (
            <a
              href={row.href}
              target={row.href.startsWith("mailto:") || row.href.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={`Open ${row.label}`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-[color-mix(in_srgb,var(--fg)_8%,transparent)] hover:text-fg active:scale-90"
            >
              <ExternalLink className="h-[18px] w-[18px]" />
            </a>
          )}
        </div>
      </GlassCard>
    </li>
  );
}

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const inputCls =
  "w-full rounded-2xl border border-line bg-[color-mix(in_srgb,var(--fg)_4%,transparent)] px-4 py-3.5 text-[15px] text-fg outline-none transition placeholder:text-subtle focus:border-accent focus:bg-[color-mix(in_srgb,var(--fg)_6%,transparent)] focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-red-400/70";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-[13px] text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactForm() {
  const { notify } = useIsland();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Your message should be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      notify({ title: "Check the form", message: "Some fields need your attention.", tone: "error", duration: 2800 });
      (form.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    try {
      if (profile.formEndpoint) {
        const res = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("Request failed");
        notify({ title: "Message sent", message: "Thanks for reaching out — I'll reply soon.", tone: "success" });
      } else if (!isPlaceholder(profile.email)) {
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        notify({ title: "Opening your email app", message: "Your message is pre-filled and ready to send.", tone: "success" });
      } else {
        notify({
          title: "Form not connected yet",
          message: "Set profile.email or profile.formEndpoint in src/data/portfolio.ts.",
          tone: "info",
          duration: 5200,
        });
        setStatus("idle");
        return;
      }
      setStatus("sent");
      form.reset();
      window.setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("idle");
      notify({ title: "Couldn't send message", message: "Please try again or use the email link.", tone: "error" });
    }
  };

  const describe = (k: keyof Errors) => (errors[k] ? `${k}-error` : undefined);

  return (
    <GlassCard tilt={false} className="p-6 sm:p-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Name" error={errors.name}>
            <input id="name" name="name" autoComplete="name" placeholder="Your name" required className={inputCls}
              aria-invalid={!!errors.name} aria-describedby={describe("name")} />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required className={inputCls}
              aria-invalid={!!errors.email} aria-describedby={describe("email")} />
          </Field>
        </div>
        <Field id="message" label="Message" error={errors.message}>
          <textarea id="message" name="message" rows={6} placeholder="Tell me about your project or opportunity…" required
            className={`${inputCls} resize-none`} aria-invalid={!!errors.message} aria-describedby={describe("message")} />
        </Field>
        {/* Honeypot — hidden from people, tempting for bots */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

        <MagneticButton variant="primary" type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              {status === "sending" && <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>}
              {status === "sent" && <><Check className="h-4 w-4" /> Sent</>}
              {status === "idle" && <><Send className="h-4 w-4" /> Send message</>}
            </motion.span>
          </AnimatePresence>
        </MagneticButton>
      </form>
    </GlassCard>
  );
}

export function Contact() {
  const rows: ContactRow[] = [
    {
      key: "email",
      label: "Email",
      value: profile.email,
      display: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail className="h-5 w-5" />,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: profile.linkedin,
      display: profile.linkedin ? profile.linkedin.replace(/^https?:\/\/(www\.)?/, "") : "[LinkedIn profile URL]",
      href: profile.linkedin,
      icon: <LinkedinIcon className="h-5 w-5" />,
    },
    {
      key: "github",
      label: "GitHub",
      value: profile.github,
      display: profile.github ? profile.github.replace(/^https?:\/\/(www\.)?/, "") : "[GitHub profile URL]",
      href: profile.github,
      icon: <GithubIcon className="h-5 w-5" />,
    },
    {
      key: "phone",
      label: "Phone",
      value: profile.phone,
      display: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      icon: <Phone className="h-5 w-5" />,
    },
  ];

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title="Let's talk."
        description="Have a role, project or idea in mind? Send a message or use any channel below."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <Reveal>
          <ul className="space-y-3">
            {rows.map((r) => (
              <CopyRow key={r.key} row={r} />
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
