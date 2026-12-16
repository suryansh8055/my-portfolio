import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  ArrowUp,
  Clock,
  ChevronDown,
  FileText,
  ArrowUpRight,
  MapPin,
  Radio,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { DecryptText, DoomTiltCard } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

const CURRENT_YEAR = new Date().getFullYear();

const INQUIRY_CATEGORIES = [
  { id: "internship", label: "Software / AI Internship Role", tier: "PRIO-01" },
  { id: "engineering", label: "Full-Stack / Systems Engineering", tier: "PRIO-02" },
  { id: "ai-ml", label: "AI, ML & Data Science Collaboration", tier: "PRIO-03" },
  { id: "general", label: "General Technical Inquiry", tier: "PRIO-04" },
];

export const ContactFooter: React.FC = () => {
  const { showToast, triggerDoomBurst, setIsResumeOpen } = useZeroGravity();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [transmitted, setTransmitted] = useState(false);

  const [senderName, setSenderName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(INQUIRY_CATEGORIES[0]);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = () => {
    doomsdayAudio.playClick();
    navigator.clipboard.writeText(resumeData.personal.email);
    setCopiedEmail(true);
    showToast(`EMAIL COPIED // ${resumeData.personal.email}`, "success");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    doomsdayAudio.playClick();
    navigator.clipboard.writeText(resumeData.personal.phone);
    setCopiedPhone(true);
    showToast(`PHONE COPIED // ${resumeData.personal.phone}`, "success");
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const scrollToTop = () => {
    doomsdayAudio.playPowerUp();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("ASCENDED TO TOP // SECTOR 01", "success");
    triggerDoomBurst();
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      doomsdayAudio.playClick();
      showToast("VALIDATION ERROR // Please complete all required transmission fields.", "info");
      return;
    }

    try {
      doomsdayAudio.playPowerUp();
      triggerDoomBurst();
    } catch {
      // Safe sound/confetti fallback
    }

    setTransmitted(true);
    const subject = encodeURIComponent(
      `[${selectedCategory.tier}] ${selectedCategory.label} — ${senderName}`
    );
    const body = encodeURIComponent(
      `From: ${senderName}\nEmail: ${senderEmail}\nPhone: ${senderPhone || "N/A"}\nCategory: ${selectedCategory.label}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${resumeData.personal.email}?subject=${subject}&body=${body}`;
    showToast(`ENCRYPTED UPLINK SENT // ${resumeData.personal.email}`, "success");
    setTimeout(() => setTransmitted(false), 4500);
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-20 px-4 md:px-10 xl:px-16 max-w-7xl mx-auto w-full mt-8 border-t border-white/[0.08] select-none"
    >
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#10b981]/40 bg-[#0f1412]/90 text-[#00ff66] text-[11px] font-mono tracking-widest uppercase">
          <Radio className="w-3.5 h-3.5 text-[#00ff66] animate-pulse" />
          <DecryptText text="SECTOR 06 // ENCRYPTED TRANSMISSION UPLINK" speedMs={18} />
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-[#e2e8f0] font-cinzel tracking-[0.06em] leading-tight doom-text-glow">
          <DecryptText text="ENCRYPTED TRANSMISSION" className="doom-energy-sweep" speedMs={30} />
        </h2>

        <p className="text-[#94a3b8] text-sm sm:text-base font-sans max-w-xl mx-auto">
          Direct quantum-shielded channel for Software Engineering, Artificial Intelligence internships, and technical collaborations.
        </p>
      </div>

      {/* Main Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch mb-16">
        {/* LEFT (7 Cols): Encrypted Terminal Dispatch */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 doom-armor-shell shadow-doom-card flex flex-col"
        >
          <section
            className="doom-armor-inner armor-plate flex flex-col justify-between h-full"
            aria-labelledby="contact-heading"
          >
            <div>
              {/* Terminal Top Bar with Animated Emerald Radar Ping */}
              <header className="flex items-center justify-between border-b border-white/[0.08] bg-black/50 px-5 py-3.5 sm:px-7">
                <div className="flex items-center gap-3">
                  {/* Live Animated Radar SVG */}
                  <div className="relative w-7 h-7 flex items-center justify-center">
                    <svg viewBox="0 0 36 36" className="w-full h-full">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(16,185,129,0.3)" strokeWidth="1" />
                      <circle cx="18" cy="18" r="9" fill="none" stroke="rgba(16,185,129,0.25)" strokeWidth="1" />
                      <motion.line
                        x1="18"
                        y1="18"
                        x2="18"
                        y2="2"
                        stroke="#00ff66"
                        strokeWidth="1.5"
                        style={{ transformOrigin: "18px 18px" }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                      />
                      <circle cx="18" cy="18" r="2.2" fill="#00ff66" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#00ff66] font-mono tracking-wider">
                      LATVERIA_UPLINK // AES-256
                    </p>
                    <p className="text-[10px] font-mono text-[#94a3b8]">SIGNAL LOCK: OPTIMAL</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#94a3b8]">
                  <Clock className="h-3.5 w-3.5 text-[#00ff66]" />
                  <span>ETA: &lt; 24H</span>
                </div>
              </header>

              {/* Form Body */}
              <div className="flex flex-col p-5 sm:p-7 w-full">
                <div className="mb-5 text-left flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3
                      id="contact-heading"
                      className="font-heading text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-[#e2e8f0]"
                    >
                      Transmit Direct Message
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#94a3b8] font-sans">
                      Payload opens pre-authenticated directly to {resumeData.personal.email}.
                    </p>
                  </div>

                  {transmitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#00ff66]/15 border border-[#00ff66] text-[11px] font-mono text-[#00ff66] font-bold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>PAYLOAD ROUTED</span>
                    </motion.div>
                  )}
                </div>

                <form onSubmit={handleSendMessage} className="flex flex-col gap-4 text-left w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#10b981] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                        <span>Operative / Org Name *</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        onFocus={() => doomsdayAudio.playHover()}
                        placeholder="Your Name / Organization"
                        className="w-full rounded-lg border border-[#10b981]/30 bg-[#030504]/90 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#e2e8f0] placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00ff66] focus:bg-[#050d08] focus:shadow-[0_0_18px_rgba(0,255,102,0.28)]"
                      />
                    </div>

                    {/* Priority Selector */}
                    <div className="flex flex-col relative">
                      <label
                        htmlFor="contact-category-btn"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#10b981] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                        <span>Channel Priority *</span>
                      </label>
                      <button
                        id="contact-category-btn"
                        type="button"
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={() => {
                          doomsdayAudio.playClick();
                          setCategoryOpen(!categoryOpen);
                        }}
                        aria-haspopup="listbox"
                        aria-expanded={categoryOpen}
                        className="w-full flex items-center justify-between rounded-lg border border-[#10b981]/30 bg-[#030504]/90 hover:border-[#00ff66]/60 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#e2e8f0] transition-all cursor-pointer text-left"
                      >
                        <span className="truncate font-medium">{selectedCategory.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#00ff66] transition-transform duration-200 shrink-0 ${
                            categoryOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {categoryOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="absolute top-[calc(100%+6px)] inset-x-0 z-30 rounded-lg border border-[#10b981]/45 bg-[#090d0b] shadow-2xl overflow-hidden"
                          >
                            {INQUIRY_CATEGORIES.map((cat) => (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  doomsdayAudio.playClick();
                                  setSelectedCategory(cat);
                                  setCategoryOpen(false);
                                }}
                                className={`w-full px-3.5 py-2.5 text-left text-xs font-sans flex items-center justify-between transition-colors cursor-pointer ${
                                  selectedCategory.id === cat.id
                                    ? "bg-[#10b981]/20 text-[#00ff66] font-semibold"
                                    : "text-[#e2e8f0] hover:bg-white/[0.05]"
                                }`}
                              >
                                <span>{cat.label}</span>
                                <span className="text-[10px] font-mono text-[#10b981]">{cat.tier}</span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label
                        htmlFor="contact-email"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#10b981] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                        <span>Return Address (Email) *</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        onFocus={() => doomsdayAudio.playHover()}
                        placeholder="recruiter@company.com"
                        className="w-full rounded-lg border border-[#10b981]/30 bg-[#030504]/90 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#e2e8f0] placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00ff66] focus:bg-[#050d08] focus:shadow-[0_0_18px_rgba(0,255,102,0.28)]"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label
                        htmlFor="contact-phone"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#10b981] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                        <span>Direct Line (Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        onFocus={() => doomsdayAudio.playHover()}
                        placeholder="+91-XXXXXXXXXX"
                        className="w-full rounded-lg border border-[#10b981]/30 bg-[#030504]/90 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#e2e8f0] placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00ff66] focus:bg-[#050d08] focus:shadow-[0_0_18px_rgba(0,255,102,0.28)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#10b981] uppercase flex items-center gap-1.5 mb-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                      <span>Encrypted Payload *</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onFocus={() => doomsdayAudio.playHover()}
                      placeholder="Outline internship opportunities, project specs, or interview timing..."
                      className="w-full rounded-lg border border-[#10b981]/30 bg-[#030504]/90 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#e2e8f0] placeholder-white/30 outline-none transition-all duration-200 resize-none focus:border-[#00ff66] focus:bg-[#050d08] focus:shadow-[0_0_18px_rgba(0,255,102,0.28)]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#94a3b8]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00ff66]" />
                      <span>END-TO-END VERIFIED DISPATCH</span>
                    </div>

                    <button
                      type="submit"
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#059669] via-[#10b981] to-[#00ff66] hover:from-[#00ff66] hover:via-[#f59e0b] hover:to-[#ef4444] text-[#030504] font-display font-extrabold text-xs uppercase tracking-[0.16em] hover:brightness-110 transition-all shadow-[0_0_24px_rgba(0,255,102,0.38)] hover:shadow-[0_0_26px_rgba(245,158,11,0.38)] flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmit Message</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </motion.div>

        {/* RIGHT (5 Cols): Tactical Direct Access Stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-5 flex flex-col gap-4 justify-between"
        >
          {/* Card 1: Direct Email */}
          <DoomTiltCard onMouseEnter={() => doomsdayAudio.playHover()}>
            <div className="doom-armor-shell shadow-doom-card">
              <div className="doom-armor-inner armor-plate p-5 doom-border-beam flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-[#00ff66] uppercase tracking-widest flex items-center gap-1.5 mb-1">
                    <Mail className="w-3.5 h-3.5" />
                    <span>PRIMARY EMAIL</span>
                  </div>
                  <a
                    href={`mailto:${resumeData.personal.email}`}
                    className="text-sm sm:text-base font-mono font-bold text-[#e2e8f0] hover:text-[#00ff66] transition-colors truncate block"
                  >
                    {resumeData.personal.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2.5 rounded-lg bg-[#030504] border border-[#10b981]/35 hover:border-[#00ff66] text-[#00ff66] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </DoomTiltCard>

          {/* Card 2: Phone Contact */}
          <DoomTiltCard onMouseEnter={() => doomsdayAudio.playHover()}>
            <div className="doom-armor-shell shadow-doom-card">
              <div className="doom-armor-inner armor-plate p-5 doom-border-beam flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-[#00ff66] uppercase tracking-widest flex items-center gap-1.5 mb-1">
                    <Phone className="w-3.5 h-3.5" />
                    <span>PHONE / DIRECT LINE</span>
                  </div>
                  <a
                    href={`tel:${resumeData.personal.phone}`}
                    className="text-sm sm:text-base font-mono font-bold text-[#e2e8f0] hover:text-[#00ff66] transition-colors block"
                  >
                    {resumeData.personal.phone}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={copyPhone}
                  className="p-2.5 rounded-lg bg-[#030504] border border-[#10b981]/35 hover:border-[#00ff66] text-[#00ff66] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </DoomTiltCard>

          {/* Card 3: GitHub & LinkedIn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <DoomTiltCard onMouseEnter={() => doomsdayAudio.playHover()}>
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => doomsdayAudio.playClick()}
                className="block doom-armor-shell shadow-doom-card group"
              >
                <div className="doom-armor-inner armor-plate p-4.5 doom-border-beam flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#030504] border border-[#10b981]/30 text-[#00ff66]">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-[#94a3b8] uppercase">GITHUB ARCHIVE</div>
                      <div className="text-xs font-mono font-bold text-[#e2e8f0] truncate group-hover:text-[#00ff66] transition-colors">
                        {resumeData.personal.githubDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#10b981] group-hover:text-[#00ff66] shrink-0" />
                </div>
              </a>
            </DoomTiltCard>

            <DoomTiltCard onMouseEnter={() => doomsdayAudio.playHover()}>
              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => doomsdayAudio.playClick()}
                className="block doom-armor-shell shadow-doom-card group"
              >
                <div className="doom-armor-inner armor-plate p-4.5 doom-border-beam flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#030504] border border-[#10b981]/30 text-[#00ff66]">
                      <LinkedinIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-[#94a3b8] uppercase">LINKEDIN NETWORK</div>
                      <div className="text-xs font-mono font-bold text-[#e2e8f0] truncate group-hover:text-[#00ff66] transition-colors">
                        {resumeData.personal.linkedinDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#10b981] group-hover:text-[#00ff66] shrink-0" />
                </div>
              </a>
            </DoomTiltCard>
          </div>

          {/* Card 4: Location + Quick Resume Modal */}
          <div className="doom-armor-shell shadow-doom-card">
            <div className="doom-armor-inner armor-plate p-4.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#94a3b8]">
                <MapPin className="w-4 h-4 text-[#00ff66] shrink-0" />
                <span>{resumeData.personal.location}</span>
              </div>

              <button
                type="button"
                onMouseEnter={() => doomsdayAudio.playHover()}
                onClick={() => {
                  doomsdayAudio.playClick();
                  setIsResumeOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#10b981]/15 border border-[#00ff66]/45 text-[11px] font-mono text-[#00ff66] font-bold hover:bg-[#00ff66] hover:text-[#030504] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>RESUME PDF</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Emblem & Orbit Return Bar */}
      <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#94a3b8]">
        <div className="flex items-center gap-3">
          <img
            src="./assets/logo-ss.png"
            alt="Suryansh Sharma Emblem"
            className="w-7 h-7 object-contain rounded drop-shadow-[0_0_10px_rgba(0,255,102,0.4)]"
          />
          <span>
            &copy; {CURRENT_YEAR} {resumeData.personal.name.toUpperCase()} // ALL SYSTEMS OPERATIONAL
          </span>
        </div>

        <button
          type="button"
          onMouseEnter={() => doomsdayAudio.playHover()}
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0f1412] border border-[#10b981]/35 hover:border-[#00ff66] text-[#e2e8f0] hover:text-[#00ff66] transition-all cursor-pointer"
        >
          <span>RETURN TO SECTOR 01</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#00ff66]" />
        </button>
      </div>
    </footer>
  );
};
