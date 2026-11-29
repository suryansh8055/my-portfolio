import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Flame,
  Scroll
} from "lucide-react";
import { LeafVillageIcon, UzumakiSpiralIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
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
    showToast("Full Shinobi Resume plain text copied to clipboard!", "chakra");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-4xl max-h-[92vh] flex flex-col relative"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          {/* Top Wooden Roller Spindle of the Modal Makimono */}
          <div className="relative z-20 flex items-center justify-between -mb-2 px-3">
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-l" />
            </div>
            <div className="flex-1 h-5 sm:h-6 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
            </div>
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-r" />
            </div>
          </div>

          {/* Modal Parchment Container */}
          <div className="washi-parchment border-x-2 border-wood-light/60 flex flex-col rounded-sm shadow-2xl overflow-hidden max-h-[85vh]">
            
            {/* Modal Toolbar Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-wood-light/40 bg-[#EFE3CC]">
              <div className="flex items-center gap-3">
                <HankoStamp kanji="済" size="md" variant="square" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-ink-deep font-calligraphy flex items-center gap-2">
                    <span>Suryansh_Sharma_Shinobi_Resume.pdf</span>
                    <span className="text-[10px] bg-hanko/15 text-hanko px-2 py-0.5 rounded border border-hanko/40 font-bold">
                      木ノ葉認定 (Konoha Verified)
                    </span>
                  </span>
                  <span className="text-[10px] font-serif text-ink-wash">
                    Formally Certified Academic & Technical Scroll
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyPlainResume}
                  className="wooden-plaque-light px-3 py-1.5 rounded-md text-xs font-serif text-ink-deep hover:brightness-105 flex items-center gap-1.5 transition-colors border border-wood-light/60 shadow-2xs font-bold"
                  title="Copy Plain Text Resume"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-konoha-moss" /> : <Copy className="w-3.5 h-3.5 text-ink-wash" />}
                  <span className="hidden sm:inline">Copy Text</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="wooden-plaque px-3.5 py-1.5 rounded-md text-xs font-serif text-parchment-100 font-bold border border-wood-cap hover:brightness-110 flex items-center gap-1.5 transition-colors shadow-xs"
                  title="Print or Save as PDF"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span className="font-calligraphy">Print / Save PDF</span>
                </button>

                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1.5 rounded-md text-ink-wash hover:text-hanko hover:bg-black/5 transition-colors ml-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Resume Document Canvas in Ancient Washi Styling */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 font-serif bg-[#FBF5EB] text-ink-deep space-y-8 select-text relative">
              {/* Watermark Uzumaki Crest */}
              <div className="absolute right-12 top-24 opacity-5 pointer-events-none">
                <UzumakiSpiralIcon className="w-72 h-72 text-hanko" />
              </div>

              {/* Header / Contact Banner */}
              <div className="text-center space-y-2 border-b-2 border-wood-light/40 pb-6 relative z-10">
                <div className="flex items-center justify-center gap-2">
                  <LeafVillageIcon className="w-6 h-6 text-konoha-moss" />
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 font-calligraphy tracking-wide">
                    {resumeData.personal.name}
                  </h1>
                  <HankoStamp kanji="印" size="sm" variant="circle" />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-mono text-ink-wash">
                  <span className="text-ink-deep font-bold">{resumeData.personal.phone}</span>
                  <span className="text-wood-light">|</span>
                  <a href={`mailto:${resumeData.personal.email}`} className="text-hanko hover:underline font-bold">
                    {resumeData.personal.email}
                  </a>
                  <span className="text-wood-light">|</span>
                  <a href={resumeData.personal.linkedin} target="_blank" rel="noreferrer" className="text-ink-charcoal hover:underline">
                    {resumeData.personal.linkedinDisplay}
                  </a>
                  <span className="text-wood-light">|</span>
                  <a href={resumeData.personal.github} target="_blank" rel="noreferrer" className="text-ink-charcoal hover:underline">
                    {resumeData.personal.githubDisplay}
                  </a>
                </div>
              </div>

              {/* CAREER OBJECTIVE */}
              <div className="space-y-2 relative z-10">
                <h2 className="text-xs font-calligraphy font-bold uppercase tracking-widest text-hanko border-b border-wood-light/40 pb-1 flex items-center gap-2">
                  <Scroll className="w-3.5 h-3.5 text-hanko" /> 目的 · Career Objective
                </h2>
                <p className="text-sm leading-relaxed text-ink-charcoal font-serif">
                  {resumeData.personal.careerObjective}
                </p>
              </div>

              {/* EDUCATION */}
              <div className="space-y-4 relative z-10">
                <h2 className="text-xs font-calligraphy font-bold uppercase tracking-widest text-hanko border-b border-wood-light/40 pb-1 flex items-center gap-2">
                  <LeafVillageIcon className="w-3.5 h-3.5 text-konoha-moss" /> 学歴 · Education
                </h2>

                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <div>
                      <span className="font-bold text-ink-deep">ABES Institute of Technology, Ghaziabad</span>
                      <div className="text-xs text-hanko font-mono font-semibold">B.Tech in Computer Science Engineering (Artificial Intelligence)</div>
                    </div>
                    <span className="text-xs font-mono text-hanko shrink-0 font-bold">2023 – 2027</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm pt-2 border-t border-wood-light/20">
                    <div>
                      <span className="font-bold text-ink-charcoal">Gurukul The School</span>
                      <div className="text-xs text-ink-wash font-serif">Higher Secondary School (12th)</div>
                    </div>
                    <span className="text-xs font-mono text-ink-wash shrink-0 font-bold">2023</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm pt-2 border-t border-wood-light/20">
                    <div>
                      <span className="font-bold text-ink-charcoal">Gurukul The School</span>
                      <div className="text-xs text-ink-wash font-serif">Secondary School (10th)</div>
                    </div>
                    <span className="text-xs font-mono text-ink-wash shrink-0 font-bold">2021</span>
                  </div>
                </div>
              </div>

              {/* TECHNICAL SKILLS */}
              <div className="space-y-3 relative z-10">
                <h2 className="text-xs font-calligraphy font-bold uppercase tracking-widest text-hanko border-b border-wood-light/40 pb-1 flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-hanko" /> 忍術体系 · Technical Skills & Ninjutsu
                </h2>
                <div className="space-y-1.5 text-xs sm:text-sm font-serif">
                  <div>
                    <span className="font-bold text-ink-deep font-mono">Programming Languages: </span>
                    <span className="text-ink-charcoal font-bold">Java, Python</span>
                  </div>
                  <div>
                    <span className="font-bold text-ink-deep font-mono">Web Technologies: </span>
                    <span className="text-ink-charcoal">HTML, CSS, JavaScript</span>
                  </div>
                  <div>
                    <span className="font-bold text-ink-deep font-mono">Database: </span>
                    <span className="text-ink-charcoal">DBMS, SQL (3NF Schemas)</span>
                  </div>
                  <div>
                    <span className="font-bold text-ink-deep font-mono">Tools: </span>
                    <span className="text-ink-charcoal">Git, VS Code</span>
                  </div>
                  <div>
                    <span className="font-bold text-ink-deep font-mono">Domains: </span>
                    <span className="text-hanko font-bold">Artificial Intelligence, Data Analysis, Cybersecurity, Incident Response</span>
                  </div>
                </div>
              </div>

              {/* PROJECTS */}
              <div className="space-y-4 relative z-10">
                <h2 className="text-xs font-calligraphy font-bold uppercase tracking-widest text-hanko border-b border-wood-light/40 pb-1 flex items-center gap-2">
                  <Scroll className="w-3.5 h-3.5 text-hanko" /> 任務実績 · Featured Projects & Missions
                </h2>

                {/* Typing Speed Test */}
                <div className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-ink-deep">Typing Speed Test (飛雷神)</span>
                    <span className="text-xs font-mono text-hanko font-bold">HTML, CSS, JavaScript</span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-ink-charcoal space-y-1">
                    <li>Built a browser-based typing speed test that measures WPM and typing accuracy in real time.</li>
                    <li>Implemented a countdown timer with automatic submission and instant performance analysis.</li>
                    <li>Designed a responsive UI with keystroke-level validation for accurate error tracking.</li>
                  </ul>
                </div>

                {/* Weather App */}
                <div className="space-y-1.5 pt-3 border-t border-wood-light/20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-ink-deep">Weather App (麒麟)</span>
                    <span className="text-xs font-mono text-hanko font-bold">HTML, CSS, JavaScript, OpenWeatherMap API</span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-ink-charcoal space-y-1">
                    <li>Developed a real-time weather application using the OpenWeatherMap API.</li>
                    <li>Implemented city search with dynamic DOM rendering and proper error handling.</li>
                    <li>Designed a responsive interface featuring dynamic backgrounds based on weather conditions.</li>
                  </ul>
                </div>

                {/* Health Tracker */}
                <div className="space-y-1.5 pt-3 border-t border-wood-light/20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-ink-deep">Health Tracker (医療忍術)</span>
                    <span className="text-xs font-mono text-hanko font-bold">Python, DBMS</span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-ink-charcoal space-y-1">
                    <li>Built a health tracking application to store, update and retrieve user records.</li>
                    <li>Designed a normalized relational database schema to maintain data integrity.</li>
                    <li>Optimized SQL queries for efficient data retrieval and reporting.</li>
                  </ul>
                </div>
              </div>

              {/* CERTIFICATIONS */}
              <div className="space-y-3 relative z-10">
                <h2 className="text-xs font-calligraphy font-bold uppercase tracking-widest text-hanko border-b border-wood-light/40 pb-1 flex items-center gap-2">
                  <Scroll className="w-3.5 h-3.5 text-hanko" /> 免許皆伝 · Mastered Certifications & Scrolls
                </h2>

                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-ink-deep font-semibold">AWS – Solutions Architecture Job Simulation <span className="text-hanko italic">(Forage)</span></span>
                    <span className="font-mono text-ink-wash shrink-0 font-bold">Oct 2025</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-ink-deep font-semibold">Database Management System Part 1 <span className="text-hanko italic">(Infosys Springboard)</span></span>
                    <span className="font-mono text-ink-wash shrink-0 font-bold">Oct 2025</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-ink-deep font-semibold">Introduction to Artificial Intelligence <span className="text-hanko italic">(Infosys Springboard)</span></span>
                    <span className="font-mono text-ink-wash shrink-0 font-bold">Jun 2025</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-ink-deep font-semibold">Introduction to Deep Learning <span className="text-hanko italic">(Infosys Springboard)</span></span>
                    <span className="font-mono text-ink-wash shrink-0 font-bold">Jun 2025</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-ink-deep font-semibold">Introduction to Data Science <span className="text-hanko italic">(Infosys Springboard)</span></span>
                    <span className="font-mono text-ink-wash shrink-0 font-bold">Jun 2025</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-ink-deep font-semibold">Introduction to Natural Language Processing <span className="text-hanko italic">(Infosys Springboard)</span></span>
                    <span className="font-mono text-ink-wash shrink-0 font-bold">Jun 2025</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Wooden Roller Spindle of the Modal Makimono */}
          <div className="relative z-20 flex items-center justify-between -mt-2 px-3">
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-l" />
            </div>
            <div className="flex-1 h-5 sm:h-6 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
            </div>
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-r" />
            </div>
          </div>
        </motion.div>

        {/* Backdrop click to dismiss */}
        <div className="absolute inset-0 -z-10" onClick={() => setIsResumeOpen(false)} />
      </div>
    </AnimatePresence>
  );
};
