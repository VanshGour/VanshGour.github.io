import React, { useState } from "react";
import { Mail, Send, Check, Copy, MapPin, Phone, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { profile } from "../data/profile";

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!message.trim()) {
      newErrors.message = "Message is required";
    } else if (message.trim().length < 10) {
      newErrors.message = "Please include at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs text-[#E50914] uppercase tracking-widest block mb-2">
            Contact
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Get in touch
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl">
            Seeking Software Engineer roles &amp; internships (Java, Spring Boot, Python, FastAPI, React, PostgreSQL, Redis).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#E50914]" />
                  Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 font-mono text-[11px] text-zinc-300 cursor-pointer transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="font-display font-semibold text-base text-white hover:text-[#E50914] transition-colors break-all"
              >
                {profile.email}
              </a>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-zinc-300">
                <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                <span className="font-mono text-xs">{profile.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <MapPin className="w-4 h-4 text-[#E50914] shrink-0" />
                <span className="text-xs text-zinc-400">{profile.location}</span>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] text-xs font-mono text-zinc-200 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] text-xs font-mono text-zinc-200 transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#E50914]" />
                <span>Preview &amp; Download Resume PDF</span>
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#E50914] text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                  />
                  {errors.name && <p className="text-[11px] text-[#E50914] mt-1 font-mono">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#E50914] text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                  />
                  {errors.email && <p className="text-[11px] text-[#E50914] mt-1 font-mono">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or technical questions..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#E50914] text-sm text-white placeholder:text-zinc-600 outline-none transition-colors resize-none"
                />
                {errors.message && <p className="text-[11px] text-[#E50914] mt-1 font-mono">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="font-mono text-[11px] text-zinc-500">
                  Opens your mail client pre-filled to {profile.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E50914] hover:bg-[#c80812] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {sent ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Draft Opened</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
