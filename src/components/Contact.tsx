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
    <section id="contact" className="py-20 sm:py-28 bg-white border-t border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold text-[#EA580C] uppercase tracking-widest block mb-2">
            Contact
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141210] tracking-tight">
            Let&apos;s build something meaningful.
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2 max-w-2xl">
            Seeking Software Engineer roles &amp; internships (Java, Spring Boot, Python, FastAPI, React, PostgreSQL, Redis).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-[#FAF8F5] border border-[#E7E1D8] p-5">
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#EA580C]" />
                  Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-[#F3EFE9] border border-[#E7E1D8] font-mono text-[11px] text-[#57534E] cursor-pointer transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-700 font-medium">Copied</span>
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
                className="font-display font-bold text-base text-[#141210] hover:text-[#EA580C] transition-colors break-all"
              >
                {profile.email}
              </a>
            </div>

            <div className="rounded-3xl bg-[#FAF8F5] border border-[#E7E1D8] p-5 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-[#292524]">
                <Phone className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span className="font-mono text-xs">{profile.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-[#57534E]">
                <MapPin className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span className="text-xs">{profile.location}</span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#FAF8F5] border border-[#E7E1D8] p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-white hover:bg-[#141210] border border-[#E7E1D8] text-xs font-mono text-[#141210] hover:text-white transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-white hover:bg-[#141210] border border-[#E7E1D8] text-xs font-mono text-[#141210] hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#141210] hover:bg-[#EA580C] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Preview &amp; Download Resume PDF</span>
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="rounded-3xl bg-[#FAF8F5] border border-[#E7E1D8] p-6 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] focus:border-[#EA580C] text-sm text-[#141210] placeholder:text-[#A8A29E] outline-none transition-colors"
                  />
                  {errors.name && <p className="text-[11px] text-[#C2410C] mt-1 font-mono">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] focus:border-[#EA580C] text-sm text-[#141210] placeholder:text-[#A8A29E] outline-none transition-colors"
                  />
                  {errors.email && <p className="text-[11px] text-[#C2410C] mt-1 font-mono">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or technical questions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] focus:border-[#EA580C] text-sm text-[#141210] placeholder:text-[#A8A29E] outline-none transition-colors resize-none"
                />
                {errors.message && <p className="text-[11px] text-[#C2410C] mt-1 font-mono">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="font-mono text-[11px] text-[#78716C]">
                  Opens your mail client pre-filled to {profile.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors cursor-pointer"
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
