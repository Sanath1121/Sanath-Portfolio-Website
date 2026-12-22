"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { FadeInChapter } from "@/components/motion/FadeInChapter";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { portfolio } from "@/data/portfolio";

export function ContactChapter() {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = portfolio.profile.email;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    toast.success("Email copied to clipboard", {
      description: portfolio.profile.email,
    });

    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      toast.error("Please fill out all fields", {
        description: "Name, email, and a short message are required.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      toast.error("Enter a valid email address");
      return;
    }

    const endpoint = portfolio.contact.formEndpoint.trim();

    if (endpoint) {
      setSubmitting(true);
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        toast.success("Message sent!", {
          description: "Thanks for reaching out—I'll get back to you soon.",
        });
        setName("");
        setEmail("");
        setMessage("");
      } catch {
        toast.error("Could not send directly", {
          description: "Please copy my email or use the direct mail link.",
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Default static-export fallback: open pre-filled mailto: draft + toast
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${portfolio.profile.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoHref;

    toast.success("Email draft opened", {
      description: `Ready to send to ${portfolio.profile.email}`,
    });

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="chapter-05" className="relative pt-24 pb-10 sm:pt-32 sm:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left direct outreach column */}
          <FadeInChapter className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              CH 05 // THE NEXT CHAPTER
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              {portfolio.contact.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {portfolio.contact.description}
            </p>

            {/* One-Click Email Copy Button */}
            <div className="mt-8">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                Direct Email (One-Click Copy)
              </p>
              <button
                type="button"
                onClick={copyEmail}
                className="group flex w-full items-center justify-between gap-3 rounded-lg border border-[#282828] bg-[#141414] px-4 py-3.5 text-left transition-colors hover:border-[#10B981]/60 hover:bg-[#181818]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate font-mono text-xs text-foreground sm:text-sm">
                    {portfolio.profile.email}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#262626] bg-[#0D0D0D] px-2 py-1 font-mono text-[10px] text-muted transition-colors group-hover:text-accent">
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </span>
              </button>
            </div>

            {/* Social & Resume Links */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-lg border border-[#222222] bg-[#111111] px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-[#3A3A3A] hover:text-accent"
              >
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-dim" />
              </a>

              <a
                href={portfolio.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-lg border border-[#222222] bg-[#111111] px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-[#3A3A3A] hover:text-accent"
              >
                <span className="inline-flex items-center gap-2">
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-dim" />
              </a>

              <a
                href={portfolio.profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-lg border border-[#222222] bg-[#111111] px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-[#3A3A3A] hover:text-accent"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5" />
                  Resume
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-dim" />
              </a>
            </div>
          </FadeInChapter>

          {/* Right Lightweight Contact Form */}
          <FadeInChapter delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#222222] bg-[#141414] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                    Send a quick note
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-dim">
                    {portfolio.contact.formEndpoint
                      ? "Delivers directly to my inbox."
                      : "Opens a pre-filled email draft via your mail client."}
                  </p>
                </div>
                <span className="hidden rounded-full border border-emerald-500/20 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 sm:inline-flex">
                  Replies &lt; 24h
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or founder name"
                    className="w-full rounded-lg border border-[#262626] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-foreground placeholder:text-[#525252] transition-colors focus:border-[#10B981] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-[#262626] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-foreground placeholder:text-[#525252] transition-colors focus:border-[#10B981] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the role, team, or technical problem you're hiring for..."
                  className="w-full resize-y rounded-lg border border-[#262626] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-foreground placeholder:text-[#525252] transition-colors focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] text-dim">
                  {portfolio.profile.location} · IST (UTC+5:30)
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-medium text-[#05140E] transition-colors hover:bg-[#34D399] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </FadeInChapter>
        </div>

        {/* Minimalist Editorial Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#1E1E1E] pt-8 sm:flex-row sm:items-center">
          <div className="font-mono text-xs text-dim">
            © 2026 {portfolio.profile.name}. Built with Next.js, Tailwind CSS,
            Framer Motion &amp; Lenis.
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#chapter-01")}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
