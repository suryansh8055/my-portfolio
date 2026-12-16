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
  Atom,
  Award,
  Terminal
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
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
      title: "Copy Primary Email Address",
      subtitle: resumeData.personal.email,
      icon: Mail,
      category: "COMMS",
      perform: () => {
        navigator.clipboard.writeText(resumeData.personal.email);
        showToast("EMAIL COPIED // " + resumeData.personal.email, "success");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "copy-phone",
      title: "Copy Phone / WhatsApp Contact",
      subtitle: resumeData.personal.phone,
      icon: Phone,
      category: "COMMS",
      perform: () => {
        navigator.clipboard.writeText(resumeData.personal.phone);
        showToast("PHONE COPIED // " + resumeData.personal.phone, "success");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "open-github",
      title: "Open GitHub Profile",
      subtitle: resumeData.personal.githubDisplay,
      icon: GithubIcon,
      category: "EXTERNAL",
      perform: () => {
        window.open(resumeData.personal.github, "_blank");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "open-linkedin",
      title: "Open LinkedIn Profile",
      subtitle: resumeData.personal.linkedinDisplay,
      icon: LinkedinIcon,
      category: "EXTERNAL",
      perform: () => {
        window.open(resumeData.personal.linkedin, "_blank");
        setIsCmdKOpen(false);
      }
    },
    {
      id: "view-resume",
      title: "Open Official Resume (PDF / Print)",
      subtitle: "ATS-ready verified academic & engineering dossier",
      icon: FileText,
      category: "CREDENTIALS",
      perform: () => {
        setIsCmdKOpen(false);
        setIsResumeOpen(true);
      }
    },
    {
      id: "toggle-zerog",
      title: "Toggle Kinetic Zero-G Physics Mode",
      subtitle: "Unlock draggable skill cards with spring physics",
      icon: Atom,
      category: "SYSTEM",
      perform: () => {
        toggleZeroG();
        setIsCmdKOpen(false);
      }
    },
    {
      id: "nav-projects",
      title: "Jump to Featured Projects",
      subtitle: "Typing Speed Test Engine, Weather Telemetry App, Health Record Data System",
      icon: Code2,
      category: "NAVIGATION",
      perform: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        setIsCmdKOpen(false);
      }
    },
    {
      id: "nav-tech",
      title: "Jump to Technical Arsenal & Architecture",
      subtitle: "Java, Python, SQL, AI/ML, Deep Learning, DBMS",
      icon: Database,
      category: "NAVIGATION",
      perform: () => {
        document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" });
        setIsCmdKOpen(false);
      }
    },
    {
      id: "nav-vault",
      title: "Jump to Verified Certifications Vault",
      subtitle: "AWS Solutions Architecture & 5x Infosys Springboard Certifications",
      icon: Award,
      category: "NAVIGATION",
      perform: () => {
        document.getElementById("vault")?.scrollIntoView({ behavior: "smooth" });
        setIsCmdKOpen(false);
      }
    }
  ];

  const filteredActions = actions.filter(
    (act) =>
      act.title.toLowerCase().includes(query.toLowerCase()) ||
      act.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-md select-none"
        onClick={() => setIsCmdKOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.18 }}
          className="w-full max-w-xl doom-armor-shell shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <div className="doom-armor-inner armor-plate overflow-hidden">
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08] bg-black/40">
              <Search className="w-4 h-4 text-[#00ff66] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, skills, projects, or trigger quick actions..."
                className="w-full bg-transparent border-none outline-none text-sm font-mono text-white placeholder-white/35"
              />
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#02130a] border border-emerald-500/30 text-[#00df81]">
                ESC
              </kbd>
            </div>

            {/* Action Results */}
            <div className="max-h-[380px] overflow-y-auto p-2 space-y-1 bg-[#040705]/95">
              {filteredActions.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-[#8ea296]">
                  NO MATCHING COMMANDS FOUND FOR "{query.toUpperCase()}".
                </div>
              ) : (
                filteredActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onClick={action.perform}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-[#00df81]/10 group text-left transition-colors border border-transparent hover:border-[#00df81]/35 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded bg-[#02130a] border border-emerald-500/25 text-[#00df81] group-hover:border-[#00ff66] group-hover:text-[#00ff66] transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white font-heading group-hover:text-[#00ff66] transition-colors">
                            {action.title}
                          </div>
                          <div className="text-[11px] font-mono text-[#8ea296] truncate max-w-xs sm:max-w-md">
                            {action.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[9px] font-mono text-[#00df81] bg-[#00df81]/10 px-2 py-0.5 rounded border border-[#00df81]/25 hidden sm:inline">
                          {action.category}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8ea296] group-hover:text-[#00ff66] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-white/[0.08] bg-black/40 flex items-center justify-between text-[10px] font-mono text-[#8ea296]">
              <span className="flex items-center gap-1.5 text-[#00df81]">
                <Terminal className="w-3 h-3" />
                <span>COMMAND CENTER // SURYANSH.DEV</span>
              </span>
              <span>ESC TO CLOSE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
