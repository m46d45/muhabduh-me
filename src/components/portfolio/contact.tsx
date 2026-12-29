import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Youtube,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  assembleContactEmail,
  assembleMailtoHref,
} from "@/lib/contact-email";

const ORCID = "https://orcid.org/0000-0001-6926-6665";
const WHATSAPP = "https://api.whatsapp.com/send?phone=62811200142";

/** Primary row — email, LinkedIn, ORCID, ITB staff, Zoom */
const primary = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhamad-abduh-5626666",
    icon: Linkedin,
    value: "linkedin.com/in/muhamad-abduh",
  },
  {
    label: "ORCID",
    href: ORCID,
    icon: ExternalLink,
    value: "0000-0001-6926-6665",
  },
  {
    label: "ITB staff page",
    href: "https://www.itb.ac.id/staff/view/muhamad-abduh-stw",
    icon: ExternalLink,
    value: "itb.ac.id/staff",
  },
  {
    label: "Zoom room",
    href: "https://itb-ac-id.zoom.us/my/abduh",
    icon: ExternalLink,
    value: "itb-ac-id.zoom.us/my/abduh",
  },
];

/** Demoted from primary row */
const socialMore = [
  {
    label: "Instagram",
    href: "https://instagram.com/abduh.muhamad",
    icon: Instagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC4iziTaKqYp_lCNwE-IUiNQ",
    icon: Youtube,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mabdas",
    icon: Facebook,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/mabdas",
    icon: ExternalLink,
  },
];

const moreLinks = [
  { label: "ITB", href: "https://www.itb.ac.id" },
  { label: "IAMKRI", href: "https://iamkri.id" },
  { label: "Linktree", href: "https://linktr.ee/muhabduh" },
  {
    label: "ITB Scholar",
    href: "https://scholar.itb.ac.id/profile/muhamad-abduh_40559",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=DctmufgAAAAJ&hl=en",
  },
  {
    label: "ResearchGate",
    href: "https://www.researchgate.net/profile/Muhamad-Abduh-2",
  },
];

const cardClassName =
  "group flex w-full items-center gap-4 rounded-xl border border-border bg-surface px-4 py-4 text-left shadow-soft transition-colors duration-150 hover:border-accent/30";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);

  function revealEmail() {
    const address = assembleContactEmail();
    setRevealedEmail(address);
    return address;
  }

  async function copyEmail() {
    const address = revealEmail();
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      toast.success("Email copied.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy. The address is shown above.");
    }
  }

  function openMailApp() {
    window.location.href = assembleMailtoHref();
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSending(true);
    const subject = `Message from ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`;
    window.location.href = assembleMailtoHref({ subject, body });
    window.setTimeout(() => {
      setSending(false);
      setName("");
      setEmail("");
      setMessage("");
      toast.success("Opening your email app to send the message.");
    }, 400);
  }

  return (
    <section
      id="contact"
      className="section-pad border-t border-border py-24 sm:py-28"
    >
      <div className="container-narrow">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.08em] uppercase text-accent">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Happy to hear about teaching, research, or collaboration. Email is
            usually the easiest way to reach me. Office: CIBE Building, 6th
            floor, room 0604, Jl. Ganesha No. 10, Bandung 40132. If you cannot
            access one of my papers, you can request a copy on{" "}
            <a
              href="https://www.researchgate.net/profile/Muhamad-Abduh-2"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              ResearchGate
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={revealEmail}
              aria-expanded={revealedEmail !== null}
              aria-controls="contact-email-reveal"
            >
              <Mail className="h-3.5 w-3.5" />
              {revealedEmail ? "Email shown" : "Show email"}
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={copyEmail}>
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? "Copied" : "Copy email"}
            </Button>
            {revealedEmail ? (
              <Button type="button" variant="secondary" size="sm" onClick={openMailApp}>
                <Mail className="h-3.5 w-3.5" />
                Send email
              </Button>
            ) : null}
            <Button asChild variant="secondary" size="sm">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </Button>
          </div>
          <p
            id="contact-email-reveal"
            className="mt-3 min-h-5 text-sm text-ink"
            aria-live="polite"
          >
            {revealedEmail ? (
              <>
                Email:{" "}
                <span className="font-medium">{revealedEmail}</span>
              </>
            ) : (
              <span className="text-subtle">
                The address appears after you choose Show email or Copy email.
              </span>
            )}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="space-y-3">
            <button
              type="button"
              onClick={revealEmail}
              className={cardClassName}
              aria-expanded={revealedEmail !== null}
              aria-controls="contact-email-reveal"
              aria-label={
                revealedEmail
                  ? `Email ${revealedEmail}`
                  : "Show email address"
              }
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-teal-wash text-accent transition-colors">
                <Mail className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wider text-subtle">
                  Email
                </span>
                <span className="block truncate text-sm text-ink">
                  {revealedEmail ?? "Show email address"}
                </span>
              </span>
            </button>

            {primary.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={cardClassName}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-teal-wash text-accent transition-colors">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-wider text-subtle">
                      {item.label}
                    </span>
                    <span className="block truncate text-sm text-ink">
                      {item.value}
                    </span>
                  </span>
                </a>
              );
            })}

            <div className="pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-subtle">
                Also on
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {socialMore.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <Icon className="h-3 w-3" />
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-3">
              {moreLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-xl border border-border bg-surface p-6 shadow-soft sm:p-8"
            noValidate
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="A short note is welcome..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={sending}
              >
                {sending ? "Opening email..." : "Send via email"}
                <Send className="h-4 w-4" />
              </Button>
              <p className="text-xs text-subtle">
                Opens your email app to send the message. If nothing opens, use
                Copy email or WhatsApp above.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
