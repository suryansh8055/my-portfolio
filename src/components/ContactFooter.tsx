import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  ExternalLink, 
  Send, 
  ArrowUp,
  Flame
} from "lucide-react";
import { LeafVillageIcon, GithubIcon, LinkedinIcon } from "./Icons";
import { HokageMountainSvg } from "./ShinobiCharacters";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";

export const ContactFooter: React.FC = () => {
  const { showToast, triggerChakraConfetti } = useZeroGravity();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [message, setMessage] = useState("");
  const [senderEmail, setSenderEmail] = useState("");

  const copyEmail = () => {
    navigator.clipboard.writeText(resumeData.personal.email);
    setCopiedEmail(true);
    showToast(`Summoned email to clipboard: ${resumeData.personal.email}`, "chakra");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(resumeData.personal.phone);
    setCopiedPhone(true);
    showToast(`Summoned phone contact to clipboard: ${resumeData.personal.phone}`, "chakra");
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Leaped back to the Hokage Monument!", "chakra");
    triggerChakraConfetti();
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderEmail || !message) {
      showToast("Please provide both your email and a message.", "info");
      return;
    }
    const subject = encodeURIComponent(`Shinobi Collaboration Inquiry from ${senderEmail}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${resumeData.personal.email}?subject=${subject}&body=${body}`;
    showToast("Dispatching transmission to Suryansh0006@gmail.com...", "chakra");
  };

  return (
    <footer id="contact" className="relative pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto mt-12 select-none border-t border-wood-light/30">
      {/* Atmospheric Hokage Monument Horizon Silhouette */}
      <div className="absolute top-0 left-0 right-0 h-44 opacity-25 pointer-events-none overflow-hidden flex items-start">
        <HokageMountainSvg className="w-full h-full object-cover object-top filter drop-shadow-[0_4px_15px_rgba(139,86,40,0.25)]" />
      </div>

      {/* Main Closing Header in Sumi Calligraphy */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md washi-parchment border border-wood-light/60 text-ink-deep text-xs font-serif shadow-xs">
          <HankoStamp kanji="口" size="sm" variant="circle" />
          <span className="font-calligraphy text-hanko font-bold">木ノ葉口寄せの陣 · SUMMONING CIRCLE</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-ink-950 font-calligraphy tracking-tight leading-tight">
          Ready to forge the{" "}
          <span className="text-hanko underline decoration-wood-cap/60">
            next legendary breakthrough?
          </span>
        </h2>

        <p className="text-ink-wash text-sm sm:text-base font-serif max-w-xl mx-auto">
          Currently open to Software Development and Artificial Intelligence engineering internships, full-stack projects, and innovative technical teams.
        </p>
      </div>

      {/* Contact Interactive Bento Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 relative z-10">
        
        {/* Left Column: Direct Communication Nodes Scroll (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Top Wooden Roller Spindle */}
          <div className="flex items-center justify-between -mb-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <div className="washi-parchment border-x border-wood-light/50 p-6 sm:p-8 space-y-6 shadow-scroll rounded-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-serif text-ink-deep flex items-center gap-2">
                <Flame className="w-5 h-5 text-hanko" />
                <span>Direct Summoning Nodes (連絡口)</span>
              </h3>
              <HankoStamp kanji="信" size="sm" />
            </div>

            {/* Email Card with 1-click copy & mailto */}
            <div className="p-4 rounded-lg bg-[#FAF4E8] border border-wood-light/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md wooden-plaque text-amber-200 border border-wood-cap">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-calligraphy text-hanko uppercase tracking-wider font-bold">電子書状 (Email Node)</div>
                  <a
                    href={`mailto:${resumeData.personal.email}`}
                    className="text-sm sm:text-base font-mono font-bold text-ink-deep hover:text-hanko transition-colors"
                  >
                    {resumeData.personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyEmail}
                  className="wooden-plaque-light px-3.5 py-1.5 rounded-md text-xs font-serif text-ink-deep hover:brightness-105 transition-colors flex items-center gap-1.5 border border-wood-light/60 shadow-2xs font-bold"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-konoha-moss" /> : <Copy className="w-3.5 h-3.5 text-ink-wash" />}
                  <span>{copiedEmail ? "Summoned" : "Copy"}</span>
                </button>
                <a
                  href={`mailto:${resumeData.personal.email}`}
                  className="wooden-plaque px-3.5 py-1.5 rounded-md text-xs font-serif text-amber-100 border border-wood-cap hover:brightness-110 transition-colors flex items-center gap-1.5 font-bold shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-amber-300" />
                  <span className="font-calligraphy">Mailto</span>
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-4 rounded-lg bg-[#FAF4E8] border border-wood-light/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md wooden-plaque text-amber-200 border border-wood-cap">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-calligraphy text-hanko uppercase tracking-wider font-bold">忍伝声 (Voice / WhatsApp)</div>
                  <span className="text-sm sm:text-base font-mono font-bold text-ink-deep">
                    {resumeData.personal.phone}
                  </span>
                </div>
              </div>

              <button
                onClick={copyPhone}
                className="wooden-plaque-light px-3.5 py-1.5 rounded-md text-xs font-serif text-ink-deep hover:brightness-105 transition-colors flex items-center gap-1.5 border border-wood-light/60 shadow-2xs font-bold self-start sm:self-center"
              >
                {copiedPhone ? <Check className="w-3.5 h-3.5 text-konoha-moss" /> : <Copy className="w-3.5 h-3.5 text-ink-wash" />}
                <span>{copiedPhone ? "Summoned" : "Copy Number"}</span>
              </button>
            </div>

            {/* Social Channels Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-lg bg-[#FAF4E8] border border-wood-light/40 hover:border-hanko transition-all flex items-center justify-between group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-5 h-5 text-ink-wash group-hover:text-hanko" />
                  <div>
                    <div className="text-xs font-bold font-serif text-ink-deep">GitHub Repository</div>
                    <div className="text-[10px] font-mono text-ink-wash">{resumeData.personal.githubDisplay}</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-ink-wash group-hover:text-hanko transition-all" />
              </a>

              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-lg bg-[#FAF4E8] border border-wood-light/40 hover:border-hanko transition-all flex items-center justify-between group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-5 h-5 text-hanko" />
                  <div>
                    <div className="text-xs font-bold font-serif text-ink-deep">LinkedIn Network</div>
                    <div className="text-[10px] font-mono text-ink-wash">{resumeData.personal.linkedinDisplay}</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-ink-wash group-hover:text-hanko transition-all" />
              </a>
            </div>
          </div>

          {/* Bottom Wooden Roller Spindle */}
          <div className="flex items-center justify-between -mt-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </div>

        {/* Right Column: Direct Pigeon Message Dispatcher Scroll (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col">
          {/* Top Wooden Roller Spindle */}
          <div className="flex items-center justify-between -mb-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <form
            onSubmit={handleSendMessage}
            className="washi-parchment border-x border-wood-light/50 p-6 sm:p-8 space-y-4 shadow-scroll rounded-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-calligraphy text-hanko uppercase tracking-wider flex items-center gap-1.5 font-bold">
                  <Send className="w-3.5 h-3.5 text-hanko" /> 伝書鳩 (Message Dispatch)
                </span>
                <h3 className="text-xl font-bold font-serif text-ink-deep mt-1">
                  Dispatch Ninja Scroll
                </h3>
              </div>
              <HankoStamp kanji="急" size="sm" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-serif text-ink-charcoal font-bold">Your Email / Village Clan</label>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="recruiter@company.com"
                className="w-full px-3.5 py-2.5 rounded-md bg-[#FAF4E8] border border-wood-light/60 text-xs font-mono text-ink-deep placeholder-ink-wash/60 focus:outline-none focus:border-hanko transition-colors shadow-2xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-serif text-ink-charcoal font-bold">Mission Scope / Transmission</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Suryansh, we reviewed your work on AI systems & Python and would love to connect..."
                className="w-full px-3.5 py-2.5 rounded-md bg-[#FAF4E8] border border-wood-light/60 text-xs font-mono text-ink-deep placeholder-ink-wash/60 focus:outline-none focus:border-hanko transition-colors resize-none shadow-2xs"
              />
            </div>

            <button
              type="submit"
              className="wooden-plaque w-full py-3 rounded-md text-parchment-100 font-serif text-xs font-bold border-2 border-wood-cap hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <Send className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-calligraphy text-sm">Launch Carrier Transmission</span>
            </button>

            <div className="text-[10px] font-serif text-ink-wash text-center pt-1">
              Direct carrier pigeon transmission to Suryansh0006@gmail.com
            </div>
          </form>

          {/* Bottom Wooden Roller Spindle */}
          <div className="flex items-center justify-between -mt-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </div>

      </div>

      {/* Bottom Legal / Shinobi Ascent Button */}
      <div className="pt-8 border-t border-wood-light/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-serif text-ink-wash relative z-10">
        <div className="flex items-center gap-2">
          <LeafVillageIcon className="w-4 h-4 text-konoha-moss" />
          <span className="text-ink-deep font-bold font-calligraphy">{resumeData.personal.name}</span>
          <span>·</span>
          <span>B.Tech CSE (AI) · ABESIT</span>
          <span>·</span>
          <span>© 2026 木ノ葉隠れ</span>
        </div>

        {/* Back to Top Hokage Monument Leap Button as Wooden Plaque */}
        <button
          onClick={scrollToTop}
          className="wooden-plaque-light flex items-center gap-2 px-4 py-2 rounded-md border border-wood-light/60 text-ink-deep hover:brightness-105 transition-all shadow-sm group"
        >
          <Flame className="w-3.5 h-3.5 text-hanko group-hover:-translate-y-0.5 transition-transform" />
          <span className="font-calligraphy text-xs font-bold">Ascend to Hokage Monument (頂上へ)</span>
          <ArrowUp className="w-3 h-3 text-hanko" />
        </button>
      </div>
    </footer>
  );
};
