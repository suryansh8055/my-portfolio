import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  Check,
  ExternalLink,
  Send,
  ArrowUp,
  Clock,
  ChevronDown,
  FileText,
  ArrowUpRight,
  MapPin,
  Radio
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { DecryptText, DoomTiltCard } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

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
      showToast("VALIDATION ERROR // Please fill all required transmission fields.", "info");
      return;
    }

    doomsdayAudio.playPowerUp();
    const subject = encodeURIComponent(
      `[${selectedCategory.tier}] ${selectedCategory.label} — ${senderName}`
    );
    const body = encodeURIComponent(
      `From: ${senderName}\nEmail: ${senderEmail}\nPhone: ${senderPhone || "N/A"}\nCategory: ${selectedCategory.label}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${resumeData.personal.email}?subject=${subject}&body=${body}`;
    showToast(`TRANSMITTING // Routing payload to ${resumeData.personal.email}...`, "success");
    triggerDoomBurst();
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-20 px-4 md:px-10 xl:px-16 max-w-7xl mx-auto w-full mt-8 border-t border-white/[0.08] select-none"
    >
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-emerald-500/35 bg-[#02130a]/85 text-[#00df81] text-[11px] font-mono tracking-widest uppercase">
          <Radio className="w-3.5 h-3.5 text-[#00ff66] animate-pulse" />
          <DecryptText text="SECTOR 06 // COMMUNICATIONS & DISPATCH" speedMs={18} />
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white font-display tracking-tight leading-tight doom-text-glow">
          <DecryptText text="ESTABLISH" speedMs={28} className="text-white" />{" "}
          <DecryptText text="DIRECT COMMS" delayMs={140} speedMs={32} className="doom-energy-sweep" />
        </h2>

        <p className="text-[#8ea296] text-sm sm:text-base font-sans max-w-xl mx-auto">
          Open to Software Development and Artificial Intelligence engineering internships, collaborative builds, and full-stack opportunities.
        </p>
      </div>

      {/* Main Contact Grid (hacknovate08.tech/contact Chamfered Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch mb-16">
        {/* LEFT (7 Cols): Chamfered COMMS NODE Direct Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 doom-panel-shell shadow-doom-card flex flex-col"
        >
          <section
            className="doom-panel-inner flex flex-col justify-between h-full"
            aria-labelledby="contact-heading"
          >
            <div>
              {/* Top Status Header Bar */}
              <header className="flex items-center justify-between border-b border-white/[0.08] bg-black/30 px-5 py-3 sm:px-7">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00df81] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00df81]" />
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#00df81] font-mono tracking-wider">
                    COMMS NODE
                  </p>
                </div>

                <p className="flex items-center gap-1.5 text-[11px] font-mono text-white/55">
                  <Clock className="h-3.5 w-3.5 text-[#00df81]" />
                  <span>Response:</span>
                  <span className="font-semibold text-white/90">Within 24 hours</span>
                </p>
              </header>

              {/* Form Body */}
              <div className="flex flex-col p-5 sm:p-7 w-full">
                <div className="mb-5 text-left">
                  <h3
                    id="contact-heading"
                    className="font-heading text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-white"
                  >
                    Direct Communications
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#8ea296] font-sans">
                    Transmit internship inquiries, technical collaboration proposals, or direct messages below.
                  </p>
                </div>

                <form onSubmit={handleSendMessage} className="flex flex-col gap-3.5 text-left w-full">
                  {/* Row 1: Name / Org & Category Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#00df81] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                        <span>Name / Org *</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        onFocus={() => doomsdayAudio.playHover()}
                        placeholder="Your Name / Organization"
                        className="w-full rounded-lg border border-emerald-500/30 bg-[#02130a]/80 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00df81] focus:bg-[#041c10] focus:shadow-[0_0_15px_rgba(0,223,129,0.25)]"
                      />
                    </div>

                    {/* Custom Interactive Category Selector */}
                    <div className="flex flex-col relative">
                      <label
                        htmlFor="contact-category-btn"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#00df81] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                        <span>Category *</span>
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
                        className="group relative w-full flex items-center justify-between rounded-lg border px-3.5 py-2.5 font-sans text-xs sm:text-sm transition-all duration-200 cursor-pointer select-none text-left border-emerald-500/30 bg-[#02130a] hover:border-emerald-400/60 hover:bg-[#03180d]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-[#00df81] shrink-0 shadow-[0_0_8px_rgba(0,223,129,0.8)]" />
                          <span className="text-white font-medium truncate">{selectedCategory.label}</span>
                          <span className="hidden sm:inline-block font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-emerald-400/25 bg-emerald-950/60 text-emerald-400/90 shrink-0">
                            {selectedCategory.tier}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 text-[#00df81] transition-transform duration-200 shrink-0 ml-2 ${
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
                            transition={{ duration: 0.15 }}
                            className="absolute top-full left-0 right-0 mt-1.5 z-30 rounded-lg border border-emerald-500/40 bg-[#030d08] shadow-[0_12px_35px_rgba(0,0,0,0.85)] overflow-hidden"
                            role="listbox"
                          >
                            {INQUIRY_CATEGORIES.map((cat) => (
                              <button
                                key={cat.id}
                                type="button"
                                onMouseEnter={() => doomsdayAudio.playHover()}
                                onClick={() => {
                                  doomsdayAudio.playClick();
                                  setSelectedCategory(cat);
                                  setCategoryOpen(false);
                                }}
                                className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  selectedCategory.id === cat.id
                                    ? "bg-[#00df81]/15 text-[#00ff66] font-semibold"
                                    : "text-[#e5e7eb] hover:bg-white/[0.05]"
                                }`}
                              >
                                <span className="truncate">{cat.label}</span>
                                <span className="font-mono text-[9px] text-[#00df81] border border-emerald-500/30 px-1.5 py-0.5 rounded">
                                  {cat.tier}
                                </span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Row 2: Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col">
                      <label
                        htmlFor="contact-email"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#00df81] uppercase flex items-center gap-1.5 mb-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                        <span>Email Address *</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        onFocus={() => doomsdayAudio.playHover()}
                        placeholder="e.g. recruiter@company.com"
                        className="w-full rounded-lg border border-emerald-500/30 bg-[#02130a]/80 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00df81] focus:bg-[#041c10] focus:shadow-[0_0_15px_rgba(0,223,129,0.25)]"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label
                        htmlFor="contact-phone"
                        className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#00df81] uppercase flex items-center justify-between mb-1.5"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                          <span>WhatsApp / Phone</span>
                        </span>
                        <span className="text-[10px] text-white/40 font-mono normal-case tracking-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        onFocus={() => doomsdayAudio.playHover()}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full rounded-lg border border-emerald-500/30 bg-[#02130a]/80 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00df81] focus:bg-[#041c10] focus:shadow-[0_0_15px_rgba(0,223,129,0.25)]"
                      />
                    </div>
                  </div>

                  {/* Row 3: Message Textarea */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#00df81] uppercase flex items-center gap-1.5 mb-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                      <span>Message / Transmission Details *</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onFocus={() => doomsdayAudio.playHover()}
                      placeholder="Share internship role details, project architecture scope, or collaboration inquiry..."
                      className="w-full rounded-lg border border-emerald-500/30 bg-[#02130a]/80 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[#00df81] focus:bg-[#041c10] focus:shadow-[0_0_15px_rgba(0,223,129,0.25)] resize-none"
                    />
                  </div>

                  {/* Primary Submit Button */}
                  <button
                    type="submit"
                    onMouseEnter={() => doomsdayAudio.playHover()}
                    className="group relative flex items-center justify-center gap-2.5 rounded-lg border-2 px-5 py-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 mt-1 overflow-hidden cursor-pointer border-[#00df81] bg-[#00df81] text-[#021008] hover:bg-white hover:border-white hover:text-black shadow-[0_0_22px_rgba(0,223,129,0.32)] active:scale-[0.99] doom-border-beam"
                  >
                    <span>TRANSMIT TRANSMISSION</span>
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-4 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/[0.08]" />
                  </div>
                  <span className="relative bg-[#0d110e] px-3 font-mono text-[10px] uppercase tracking-widest text-white/45">
                    or explore offline credentials
                  </span>
                </div>

                {/* Resume Action Card */}
                <button
                  type="button"
                  onMouseEnter={() => doomsdayAudio.playHover()}
                  onClick={() => {
                    doomsdayAudio.playClick();
                    setIsResumeOpen(true);
                  }}
                  className="group relative w-full flex items-center justify-between rounded-lg border border-emerald-400/30 bg-[#041a0f]/80 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:border-[#00df81] hover:bg-[#00df81]/15 hover:shadow-[0_0_18px_rgba(0,223,129,0.2)] active:scale-[0.99] cursor-pointer doom-border-beam"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#00df81]/40 bg-[#00df81]/15 text-[#00df81] group-hover:border-[#00df81] group-hover:bg-[#00df81] group-hover:text-[#021008] transition-colors">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="flex flex-col text-left">
                      <span className="text-white text-xs font-bold tracking-wider uppercase leading-tight">
                        View &amp; Download Resume
                      </span>
                      <span className="text-[10px] text-white/55 tracking-normal font-sans font-normal leading-tight normal-case">
                        Official Suryansh Sharma Technical Dossier (ATS PDF)
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#00df81] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Bottom Contact Bar Inside Form Panel */}
            <div className="px-5 py-3 sm:px-7 border-t border-white/[0.08] bg-black/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-white/55">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                <span>Email:</span>
                <a
                  href={`mailto:${resumeData.personal.email}`}
                  className="text-emerald-300 hover:text-[#00ff66] hover:underline"
                >
                  {resumeData.personal.email}
                </a>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00df81]" />
                <span>Direct Line:</span>
                <a
                  href={`tel:${resumeData.personal.phone}`}
                  className="text-emerald-300 hover:text-[#00ff66] hover:underline"
                >
                  {resumeData.personal.phone}
                </a>
              </span>
            </div>
          </section>
        </motion.div>

        {/* RIGHT (5 Cols): Chamfered Direct Access Nodes & Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <DoomTiltCard
            onMouseEnter={() => doomsdayAudio.playHover()}
            className="h-full"
          >
            <div className="doom-panel-shell shadow-doom-card flex flex-col h-full">
              <section className="doom-panel-inner p-5 sm:p-7 flex flex-col justify-between h-full doom-border-beam">
                <div className="space-y-5">
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-mono font-semibold text-[#00df81] uppercase tracking-wider">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{resumeData.personal.location}</span>
                    </p>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-white">
                      Direct Channels
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#8ea296] font-sans">
                      Instant one-click endpoints for technical recruiters and collaborators.
                    </p>
                  </div>

                  {/* Email Copy & Mailto Card */}
                  <div className="p-4 rounded-lg bg-[#040705]/90 border border-emerald-500/25 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 rounded-md bg-[#00df81]/15 border border-[#00df81]/35 text-[#00ff66] shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-[#8ea296] uppercase tracking-wider">
                            Primary Email
                          </div>
                          <a
                            href={`mailto:${resumeData.personal.email}`}
                            className="text-xs sm:text-sm font-mono font-bold text-white hover:text-[#00ff66] transition-colors truncate block"
                          >
                            {resumeData.personal.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={copyEmail}
                        className="flex-1 py-1.5 px-3 rounded-md bg-[#02130a] border border-emerald-500/30 hover:border-[#00ff66] text-[11px] font-mono font-bold text-[#e5e7eb] hover:text-[#00ff66] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#00ff66]" />
                            <span className="text-[#00ff66]">COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#00df81]" />
                            <span>COPY EMAIL</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`mailto:${resumeData.personal.email}`}
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={() => doomsdayAudio.playClick()}
                        className="flex-1 py-1.5 px-3 rounded-md border border-[#00df81] bg-[#00df81]/15 hover:bg-[#00df81] hover:text-[#021008] text-[11px] font-mono font-bold text-[#00ff66] flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>OPEN MAIL</span>
                      </a>
                    </div>
                  </div>

                  {/* Phone Copy Card */}
                  <div className="p-4 rounded-lg bg-[#040705]/90 border border-emerald-500/25 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2.5 rounded-md bg-[#00df81]/15 border border-[#00df81]/35 text-[#00ff66] shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-[#8ea296] uppercase tracking-wider">
                          Voice / WhatsApp
                        </div>
                        <span className="text-xs sm:text-sm font-mono font-bold text-white">
                          {resumeData.personal.phone}
                        </span>
                      </div>
                    </div>

                    <button
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      onClick={copyPhone}
                      className="px-3 py-1.5 rounded-md bg-[#02130a] border border-emerald-500/30 hover:border-[#00ff66] text-[11px] font-mono font-bold text-[#e5e7eb] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#00ff66]" />
                          <span className="text-[#00ff66]">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#00df81]" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Social Profiles */}
                  <div className="space-y-2.5">
                    <a
                      href={resumeData.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      onClick={() => doomsdayAudio.playClick()}
                      className="p-3.5 rounded-lg bg-[#040705]/90 border border-emerald-500/25 hover:border-[#00ff66] transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <GithubIcon className="w-5 h-5 text-[#8ea296] group-hover:text-[#00ff66] transition-colors" />
                        <div>
                          <div className="text-xs font-bold font-heading text-white">GitHub Repositories</div>
                          <div className="text-[10px] font-mono text-[#8ea296]">{resumeData.personal.githubDisplay}</div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#00df81] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    <a
                      href={resumeData.personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      onClick={() => doomsdayAudio.playClick()}
                      className="p-3.5 rounded-lg bg-[#040705]/90 border border-emerald-500/25 hover:border-[#00ff66] transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <LinkedinIcon className="w-5 h-5 text-[#00df81] group-hover:text-[#00ff66] transition-colors" />
                        <div>
                          <div className="text-xs font-bold font-heading text-white">LinkedIn Profile</div>
                          <div className="text-[10px] font-mono text-[#8ea296]">{resumeData.personal.linkedinDisplay}</div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#00df81] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Availability Status Strip */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#8ea296]">TIMEZONE: {resumeData.personal.timezone}</span>
                  <span className="text-[#00ff66] font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                    READY FOR DEPLOYMENT
                  </span>
                </div>
              </section>
            </div>
          </DoomTiltCard>
        </motion.div>
      </div>

      {/* Bottom Legal & Return to Apex Control */}
      <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8ea296]">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <img
            src="./assets/logo_ss.png"
            alt="SS Logo"
            className="h-6 w-6 object-contain rounded"
          />
          <span className="text-white font-bold font-display tracking-wider">{resumeData.personal.name.toUpperCase()}</span>
          <span className="text-white/25">//</span>
          <span>B.TECH CSE (AI) · ABESIT</span>
          <span className="text-white/25">//</span>
          <span>© 2026</span>
        </div>

        <button
          onMouseEnter={() => doomsdayAudio.playHover()}
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-md border border-emerald-500/35 bg-[#02130a] text-[#00df81] hover:border-[#00ff66] hover:bg-[#00df81] hover:text-[#021008] transition-all font-bold uppercase tracking-wider cursor-pointer group"
        >
          <span>Return to Apex</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};
