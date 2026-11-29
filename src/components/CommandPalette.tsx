import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Mail, 
  Phone, 
  FileText, 
  ArrowRight, 
  Code2, 
  Database,
  Flame,
  Scroll
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";

export const CommandPalette: React.FC = () => {
  const { isCmdKOpen, setIsCmdKOpen, setIsResumeOpen, toggleZeroG, showToast } = useZeroGravity();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCmdKOpen(!isCmdKOpen);
      }
      if (e.key === "Escape" && isCmdKOpen) {
        setIsCmdKOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCmdKOpen, setIsCmdKOpen]);

  if (!isCmdKOpen) return null;

  const actions = [
    {
      id: "copy-email",
      title: "Dispatch Carrier Pigeon (Copy Email)",
      subtitle: resumeData.personal.email,
      icon: Mail,
      category: "Summon Actions",
      perform: () => {
        navigator.clipboard.writeText(resumeData.personal.email);
        showToast("Summoned email to clipboard: " + resumeData.personal.email, "chakra");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "copy-phone",
      title: "Copy Voice / WhatsApp Contact",
      subtitle: resumeData.personal.phone,
      icon: Phone,
      category: "Summon Actions",
      perform: () => {
        navigator.clipboard.writeText(resumeData.personal.phone);
        showToast("Phone number copied to clipboard: " + resumeData.personal.phone, "chakra");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "open-github",
      title: "Open Ninja GitHub Profile",
      subtitle: resumeData.personal.githubDisplay,
      icon: GithubIcon,
      category: "External Scrolls",
      perform: () => {
        window.open(resumeData.personal.github, "_blank");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "open-linkedin",
      title: "Open Professional LinkedIn Profile",
      subtitle: resumeData.personal.linkedinDisplay,
      icon: LinkedinIcon,
      category: "External Scrolls",
      perform: () => {
        window.open(resumeData.personal.linkedin, "_blank");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "view-resume",
      title: "Summon Official Resume Scroll (PDF / Print)",
      subtitle: "Verified ATS-compliant credential export",
      icon: FileText,
      category: "Ninja Credentials",
      perform: () => {
        setIsCmdKOpen(false);
        setIsResumeOpen(true);
      }
    },
    {
      id: "toggle-zerog",
      title: "Toggle Sage Chakra Mode (Throwable Badges)",
      subtitle: "Awaken physical inertia & interactive gravity",
      icon: Flame,
      category: "Senjutsu Physics",
      perform: () => {
        toggleZeroG();
        setIsCmdKOpen(false);
      }
    },
    {
      id: "nav-missions",
      title: "Jump to Classified Engineering Missions",
      subtitle: "Typing Speed Test, Weather App, Health Tracker",
      icon: Code2,
      category: "Navigation",
      perform: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        setIsCmdKOpen(false);
      }
    },
    {
      id: "nav-tech",
      title: "Jump to Elemental Jutsu Arsenal & Bento",
      subtitle: "Python, Java, SQL, AWS, Deep Learning, DBMS",
      icon: Database,
      category: "Navigation",
      perform: () => {
        document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" });
        setIsCmdKOpen(false);
      }
    },
    {
      id: "nav-vault",
      title: "Jump to Mastered Scrolls Vault",
      subtitle: "AWS Solutions Architecture & 5x Infosys Specializations",
      icon: Scroll,
      category: "Navigation",
      perform: () => {
        document.getElementById("vault")?.scrollIntoView({ behavior: "smooth" });
        setIsCmdKOpen(false);
      }
    }
  ];

  const filteredActions = actions.filter((act) =>
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-xl flex flex-col relative"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          {/* Top Wooden Roller Spindle */}
          <div className="relative z-20 flex items-center justify-between -mb-1 px-2">
            <div className="w-5 h-6 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-4 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-6 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <div className="washi-parchment border-x-2 border-wood-light/60 rounded-sm shadow-2xl overflow-hidden">
            {/* Search Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-wood-light/40 bg-[#EFE3CD]">
              <Search className="w-5 h-5 text-hanko shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jutsu, missions, or trigger shinobi commands..."
                className="w-full bg-transparent border-none outline-none text-sm font-serif text-ink-deep placeholder-ink-wash/60"
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#E8D8BD] border border-wood-light/60 text-ink-charcoal">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[380px] overflow-y-auto p-2 space-y-1 bg-[#FAF4E8]">
              {filteredActions.length === 0 ? (
                <div className="py-8 text-center text-xs font-serif text-ink-wash">
                  No matching shinobi scrolls or commands found for "{query}".
                </div>
              ) : (
                filteredActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onClick={action.perform}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md hover:bg-[#EFE3CC] group text-left transition-colors font-serif border border-transparent hover:border-wood-light/40"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded wooden-plaque-light text-ink-deep group-hover:border-hanko transition-colors">
                          <Icon className="w-4 h-4 text-hanko" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-ink-deep font-serif group-hover:text-hanko transition-colors">
                            {action.title}
                          </div>
                          <div className="text-[11px] font-serif text-ink-wash truncate max-w-xs sm:max-w-md">
                            {action.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-calligraphy text-hanko bg-hanko/10 px-2 py-0.5 rounded border border-hanko/20 hidden sm:inline">
                          {action.category}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-wood-light group-hover:text-hanko group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Modal Footer Bar */}
            <div className="px-4 py-2 border-t border-wood-light/30 bg-[#EFE3CD] flex items-center justify-between text-[10px] font-serif text-ink-wash">
              <span className="flex items-center gap-1.5">
                <HankoStamp kanji="術" size="sm" variant="circle" className="w-3.5 h-3.5 text-[8px]" />
                <span>木ノ葉忍術コマンドパレット</span>
              </span>
              <span>Use ↑ ↓ to navigate · ESC to close</span>
            </div>
          </div>

          {/* Bottom Wooden Roller Spindle */}
          <div className="relative z-20 flex items-center justify-between -mt-1 px-2">
            <div className="w-5 h-6 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-4 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-6 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </motion.div>

        {/* Backdrop click to dismiss */}
        <div className="absolute inset-0 -z-10" onClick={() => setIsCmdKOpen(false)} />
      </div>
    </AnimatePresence>
  );
};
