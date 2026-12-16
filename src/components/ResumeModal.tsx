import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Printer,
  Copy,
  Check,
  Terminal,
  GraduationCap,
  Award,
  Code2,
  FolderGit2
} from "lucide-react";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";

export const ResumeModal: React.FC = () => {
  const { isResumeOpen, setIsResumeOpen, showToast } = useZeroGravity();
  const [copied, setCopied] = React.useState(false);

  if (!isResumeOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const copyPlainResume = () => {
    const text = `
${resumeData.personal.name}
Phone: ${resumeData.personal.phone} | Email: ${resumeData.personal.email}
LinkedIn: ${resumeData.personal.linkedin} | GitHub: ${resumeData.personal.github}

CAREER OBJECTIVE
${resumeData.personal.careerObjective}

EDUCATION
- ABES Institute of Technology, Ghaziabad (2023 - 2027)
  B.Tech in Computer Science Engineering (Artificial Intelligence)
- Gurukul The School (2023)
  Higher Secondary School (12th)
- Gurukul The School (2021)
  Secondary School (10th)

TECHNICAL SKILLS
Programming Languages: Java, Python
Web Technologies: HTML, CSS, JavaScript
Database: DBMS, SQL
Tools: Git, VS Code
Domains: Artificial Intelligence, Data Analysis, Cybersecurity, Incident Response

PROJECTS
- Typing Speed Test (HTML, CSS, JavaScript)
  Built a browser-based typing speed test that measures WPM and typing accuracy in real time.
  Implemented a countdown timer with automatic submission and instant performance analysis.
  Designed a responsive UI with keystroke-level validation for accurate error tracking.

- Weather App (HTML, CSS, JavaScript, OpenWeatherMap API)
  Developed a real-time weather application using the OpenWeatherMap API.
  Implemented city search with dynamic DOM rendering and proper error handling.
  Designed a responsive interface featuring dynamic backgrounds based on weather conditions.

- Health Tracker (Python, DBMS)
  Built a health tracking application to store, update and retrieve user records.
  Designed a normalized relational database schema to maintain data integrity.
  Optimized SQL queries for efficient data retrieval and reporting.

CERTIFICATIONS
- AWS - Solutions Architecture Job Simulation (Forage) - Oct 2025
- Database Management System Part 1 (Infosys Springboard) - Oct 2025
- Introduction to Artificial Intelligence (Infosys Springboard) - Jun 2025
- Introduction to Deep Learning (Infosys Springboard) - Jun 2025
- Introduction to Data Science (Infosys Springboard) - Jun 2025
- Introduction to Natural Language Processing (Infosys Springboard) - Jun 2025
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast("RESUME TEXT COPIED // Plain-text ATS format copied to clipboard.", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md select-none"
        onClick={() => setIsResumeOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          className="w-full max-w-4xl max-h-[92vh] doom-armor-shell shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <div className="doom-armor-inner armor-plate flex flex-col max-h-[91vh] overflow-hidden">
            {/* Modal Toolbar Header */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/[0.08] bg-black/40">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff66] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00ff66]" />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white font-mono flex items-center gap-2">
                    <span>Suryansh_Sharma_Resume.pdf</span>
                    <span className="text-[10px] bg-[#00df81]/15 text-[#00ff66] px-2 py-0.5 rounded border border-[#00df81]/35">
                      VERIFIED DOSSIER
                    </span>
                  </span>
                  <span className="text-[10px] font-mono text-[#8ea296]">
                    ATS-Compliant Academic &amp; Technical Resume
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyPlainResume}
                  className="px-3 py-1.5 rounded-md border border-emerald-500/30 bg-[#02130a] text-xs font-mono text-[#e5e7eb] hover:border-[#00ff66] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Copy Plain Text Resume"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#00ff66]" /> : <Copy className="w-3.5 h-3.5 text-[#00df81]" />}
                  <span className="hidden sm:inline">{copied ? "Copied" : "Copy Text"}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="px-3.5 py-1.5 rounded-md border-2 border-[#00df81] bg-[#00df81] text-xs font-mono text-[#021008] font-bold hover:bg-white hover:border-white hover:text-black flex items-center gap-1.5 transition-all shadow-[0_0_16px_rgba(0,223,129,0.28)] cursor-pointer"
                  title="Print or Save as PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1.5 rounded-md border border-white/10 text-[#8ea296] hover:text-[#00ff66] hover:border-[#00df81]/40 transition-colors ml-1 cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Document Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 font-sans bg-[#040705] text-[#e5e7eb] space-y-8 select-text">
              {/* Header */}
              <div className="text-center space-y-2 border-b border-white/[0.08] pb-6">
                <h1 className="text-3xl sm:text-4xl font-black font-display text-white tracking-wide doom-text-glow">
                  {resumeData.personal.name.toUpperCase()}
                </h1>
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-mono text-[#8ea296]">
                  <span className="text-white font-semibold">{resumeData.personal.phone}</span>
                  <span className="text-white/25">|</span>
                  <a href={`mailto:${resumeData.personal.email}`} className="text-[#00ff66] hover:underline font-semibold">
                    {resumeData.personal.email}
                  </a>
                  <span className="text-white/25">|</span>
                  <a href={resumeData.personal.linkedin} target="_blank" rel="noreferrer" className="text-[#00df81] hover:underline">
                    {resumeData.personal.linkedinDisplay}
                  </a>
                  <span className="text-white/25">|</span>
                  <a href={resumeData.personal.github} target="_blank" rel="noreferrer" className="text-[#00df81] hover:underline">
                    {resumeData.personal.githubDisplay}
                  </a>
                </div>
              </div>

              {/* Career Objective */}
              <div className="space-y-2">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00df81] border-b border-white/[0.08] pb-1.5 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#00ff66]" /> Career Objective
                </h2>
                <p className="text-sm leading-relaxed text-[#e5e7eb]">
                  {resumeData.personal.careerObjective}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00df81] border-b border-white/[0.08] pb-1.5 flex items-center gap-2">
                  <GraduationCap className="w-3.5 h-3.5 text-[#00ff66]" /> Education
                </h2>

                <div className="space-y-3">
                  {resumeData.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between text-sm ${
                        idx > 0 ? "pt-2.5 border-t border-white/[0.06]" : ""
                      }`}
                    >
                      <div>
                        <span className="font-bold text-white">{edu.institution}</span>
                        <div className={`text-xs font-mono ${idx === 0 ? "text-[#00df81]" : "text-[#8ea296]"}`}>
                          {edu.degree}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#00ff66] shrink-0 font-bold">
                        {edu.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-3">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00df81] border-b border-white/[0.08] pb-1.5 flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5 text-[#00ff66]" /> Technical Skills
                </h2>
                <div className="space-y-1.5 text-xs sm:text-sm font-mono">
                  <div>
                    <span className="font-bold text-white">Programming Languages: </span>
                    <span className="text-[#e5e7eb]">Java, Python</span>
                  </div>
                  <div>
                    <span className="font-bold text-white">Web Technologies: </span>
                    <span className="text-[#e5e7eb]">HTML, CSS, JavaScript</span>
                  </div>
                  <div>
                    <span className="font-bold text-white">Database: </span>
                    <span className="text-[#e5e7eb]">DBMS, SQL (3NF Normalization)</span>
                  </div>
                  <div>
                    <span className="font-bold text-white">Tools: </span>
                    <span className="text-[#e5e7eb]">Git, VS Code</span>
                  </div>
                  <div>
                    <span className="font-bold text-white">Domains: </span>
                    <span className="text-[#00df81]">Artificial Intelligence, Data Analysis, Cybersecurity, Incident Response</span>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-4">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00df81] border-b border-white/[0.08] pb-1.5 flex items-center gap-2">
                  <FolderGit2 className="w-3.5 h-3.5 text-[#00ff66]" /> Projects
                </h2>

                {resumeData.projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className={`space-y-1.5 ${idx > 0 ? "pt-3 border-t border-white/[0.06]" : ""}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                      <span className="font-bold text-white">{proj.title}</span>
                      <span className="text-xs font-mono text-[#00df81]">{proj.technologies.join(", ")}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs sm:text-sm text-[#e5e7eb] space-y-1">
                      {proj.keyOutcomes.slice(0, 3).map((outcome, oIdx) => (
                        <li key={oIdx}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00df81] border-b border-white/[0.08] pb-1.5 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-[#00ff66]" /> Certifications
                </h2>

                <div className="space-y-2 text-xs sm:text-sm">
                  {resumeData.certifications.map((cert) => (
                    <div key={cert.id} className="flex justify-between items-start gap-4">
                      <span className="text-white font-medium">
                        {cert.title}{" "}
                        <span className="text-[#00df81] font-mono text-xs">({cert.issuer})</span>
                      </span>
                      <span className="font-mono text-[#8ea296] shrink-0">{cert.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
