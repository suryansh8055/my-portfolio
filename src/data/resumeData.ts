export interface Project {
  id: string;
  title: string;
  category: 'Web Applications' | 'AI & Data Systems' | 'Core Engineering';
  tagline: string;
  description: string;
  technologies: string[];
  keyOutcomes: string[];
  architecturePoints: string[];
  githubUrl: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
  featured: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Cloud Architecture' | 'Artificial Intelligence' | 'Data Science & Analytics' | 'Database Systems';
  credentialBadge: string;
  skillsAcquired: string[];
  verificationUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  type: 'Virtual Internship / Simulation' | 'Specialized Academic Program' | 'Industry Project Simulation';
  duration: string;
  location: string;
  description: string;
  impactBullets: string[];
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  scoreOrStatus: string;
  highlights: string[];
}

export const resumeData = {
  personal: {
    name: "Suryansh Sharma",
    preferredName: "Suryansh",
    title: "AI Engineer & Full-Stack Developer",
    statusBadge: "Available for Software Development & AI Engineering Internships",
    location: "Ghaziabad, Uttar Pradesh, India (Delhi NCR)",
    timezone: "IST (UTC+05:30)",
    phone: "+91-6398212584",
    email: "Suryansh0006@gmail.com",
    github: "https://github.com/suryansh8055",
    githubDisplay: "github.com/suryansh8055",
    linkedin: "https://linkedin.com/in/suryansh-sharma2005",
    linkedinDisplay: "linkedin.com/in/suryansh-sharma2005",
    careerObjective:
      "B.Tech CSE (Artificial Intelligence) student with a strong foundation in Java, Python, DBMS, and Web Development, seeking a Software Development Internship to apply problem-solving skills and contribute to real-world production-grade projects.",
    bio: "Passionate technologist operating at the intersection of Machine Learning, Scalable Data Systems, and Clean Software Engineering. Focused on crafting resilient digital experiences with mathematical precision and zero-gravity fluid interactions.",
    roles: [
      "B.Tech CSE (Artificial Intelligence)",
      "Python & Data Systems Developer",
      "Full-Stack Web Architect",
      "Cloud Solutions Practitioner"
    ],
    stats: [
      { label: "Engineering Disciplines", value: "AI + Systems" },
      { label: "Core Languages", value: "Java & Python" },
      { label: "Industry Certifications", value: "6 Verified" },
      { label: "Academic Standing", value: "2023 - 2027" },
    ]
  },

  skills: {
    languages: [
      { name: "Java", level: "Core / OOP", icon: "Coffee", color: "from-amber-500 to-red-500" },
      { name: "Python", level: "Data & ML", icon: "Code", color: "from-blue-500 to-yellow-500" },
      { name: "JavaScript", level: "ES6+ Modern", icon: "FileCode", color: "from-yellow-400 to-amber-500" },
      { name: "SQL", level: "Queries & DDL", icon: "Database", color: "from-cyan-400 to-blue-600" },
      { name: "HTML5 / CSS3", level: "Semantic & Responsive", icon: "Layout", color: "from-orange-500 to-rose-500" }
    ],
    domains: [
      { name: "Artificial Intelligence", description: "Search algorithms, heuristic reasoning, agent architectures", tag: "AI/ML" },
      { name: "Deep Learning", description: "Multi-layer perceptrons, backprop, neural optimization", tag: "Deep Learning" },
      { name: "Natural Language Processing", description: "Text processing, tokenization, embeddings & sentiment", tag: "NLP" },
      { name: "Data Science & Analytics", description: "Exploratory Data Analysis (EDA), statistical pipelines", tag: "Analytics" },
      { name: "Database Management (DBMS)", description: "3NF schema normalization, ACID compliance, query tuning", tag: "Data" },
      { name: "Cybersecurity & Incident Response", description: "Vulnerability awareness, secure coding, threat vectors", tag: "Security" }
    ],
    tools: [
      { name: "Git", category: "VCS" },
      { name: "GitHub", category: "Collaboration" },
      { name: "VS Code", category: "IDE & Dev Environment" },
      { name: "OpenWeatherMap API", category: "REST Services" },
      { name: "Linux / Terminal", category: "Command Line" },
      { name: "AWS Architecture Concepts", category: "Cloud" }
    ]
  },

  education: [
    {
      institution: "ABES Institute of Technology, Ghaziabad",
      degree: "B.Tech in Computer Science Engineering (Artificial Intelligence)",
      duration: "2023 – 2027",
      location: "Ghaziabad, Uttar Pradesh, India",
      scoreOrStatus: "Undergraduate (3rd Year Pursuing)",
      highlights: [
        "Specialized curriculum focused on Artificial Intelligence, Machine Learning Algorithms, and Advanced Computing.",
        "Deep foundation in Data Structures, Algorithms, Object-Oriented Design in Java and Python.",
        "Relational Database Management Systems, Normalization, and Query Optimization coursework.",
        "Active member of technical student communities, code labs, and developer symposiums."
      ]
    },
    {
      institution: "Gurukul The School",
      degree: "Higher Secondary School (Class XII)",
      duration: "2023",
      location: "Ghaziabad, Uttar Pradesh, India",
      scoreOrStatus: "CBSE Board",
      highlights: [
        "Focused on Science, Advanced Mathematics, and Computer Science fundamentals.",
        "Developed analytical rigor and mathematical problem-solving skills."
      ]
    },
    {
      institution: "Gurukul The School",
      degree: "Secondary School (Class X)",
      duration: "2021",
      location: "Ghaziabad, Uttar Pradesh, India",
      scoreOrStatus: "CBSE Board",
      highlights: [
        "Graduated with strong academic performance in Science and Mathematics.",
        "Initiated early programming exploration and logical problem-solving."
      ]
    }
  ] as Education[],

  projects: [
    {
      id: "typing-speed-test",
      title: "Typing Speed Test Engine",
      category: "Web Applications",
      tagline: "High-precision browser benchmark measuring WPM, character accuracy & typing dynamics in real time.",
      description:
        "A responsive, browser-based typing benchmark engineered to calculate accurate Words Per Minute (WPM) and character accuracy in real time with keystroke-level event interception.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Event APIs", "Responsive UI"],
      keyOutcomes: [
        "Real-time WPM calculation updated on every single keystroke with minimal DOM recalculation overhead.",
        "Precision countdown timer engine with automated submission and instant post-test statistical debrief.",
        "Keystroke-level character validation for granular error tracking, backspace recovery, and accuracy percentage.",
        "Responsive, high-contrast dark aesthetic UI optimized for desktop and mobile touch devices."
      ],
      architecturePoints: [
        "Zero-dependency vanilla JavaScript engine achieving 60fps typing responsiveness.",
        "Token-based text diffing engine comparing live buffer against target paragraph.",
        "Isolated timer thread avoiding browser tab drift during intensive input bursts."
      ],
      githubUrl: "https://github.com/suryansh8055",
      liveUrl: "https://github.com/suryansh8055",
      metrics: [
        { label: "Keystroke Latency", value: "<5ms" },
        { label: "Accuracy Precision", value: "99.9%" },
        { label: "Render Cycle", value: "60 FPS" }
      ],
      featured: true
    },
    {
      id: "weather-app",
      title: "Atmospheric Weather Telemetry App",
      category: "Web Applications",
      tagline: "Real-time meteorological monitoring platform powered by OpenWeatherMap API with dynamic reactive UI.",
      description:
        "A dynamic environmental dashboard providing real-time weather analytics across worldwide cities with adaptive visual theming based on atmospheric conditions.",
      technologies: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API", "RESTful Async"],
      keyOutcomes: [
        "Real-time weather data pipeline integrating OpenWeatherMap RESTful API with graceful error handling for invalid queries.",
        "Dynamic city search with instant asynchronous DOM rendering and optimistic loading states.",
        "Context-aware dynamic backgrounds and thematic gradient transitions shifting according to live cloud cover, rain, snow, or clear skies.",
        "Comprehensive weather telemetry display: Temperature, Feels-Like, Humidity percentage, Wind Velocity, and Barometric Pressure."
      ],
      architecturePoints: [
        "Asynchronous fetch state machine managing loading, success, and error boundary states.",
        "Dynamic CSS variables system switching color palettes based on meteorological condition codes (2xx - 8xx).",
        "Sanitized user search input preventing query injection and unnecessary redundant API hits."
      ],
      githubUrl: "https://github.com/suryansh8055",
      liveUrl: "https://github.com/suryansh8055",
      metrics: [
        { label: "Global Coverage", value: "200k+ Cities" },
        { label: "API Response", value: "~180ms" },
        { label: "Fallback Recovery", value: "100%" }
      ],
      featured: true
    },
    {
      id: "health-tracker",
      title: "Biometric & Health Record Data System",
      category: "AI & Data Systems",
      tagline: "Relational data platform built in Python & SQL for persistent biometric metrics, normalized storage, and analytical reporting.",
      description:
        "A robust healthcare tracking application architected to record, update, validate, and retrieve biometric telemetry using a normalized relational database schema.",
      technologies: ["Python", "DBMS", "SQL", "Relational Schemas", "Query Optimization"],
      keyOutcomes: [
        "Engineered a normalized 3NF relational database schema maintaining strict referential integrity across patient records and metrics.",
        "Implemented parameterized CRUD operations safeguarding against SQL injection and data corruption.",
        "Optimized complex SQL queries, index structures, and aggregation views for rapid longitudinal trend reporting.",
        "Engineered metric computation algorithms analyzing biometric fluctuations and daily wellness milestones."
      ],
      architecturePoints: [
        "Modular Python data access layer (DAL) separating business logic from raw SQL query execution.",
        "Foreign-key constrained tables linking user demographic profiles with timestamped health logs.",
        "Aggregated analytical queries providing weekly average resting metrics and outlier detection."
      ],
      githubUrl: "https://github.com/suryansh8055",
      liveUrl: "https://github.com/suryansh8055",
      metrics: [
        { label: "Schema Normalization", value: "3NF Compliant" },
        { label: "Query Speedup", value: "Optimized" },
        { label: "Integrity Checks", value: "ACID Guaranteed" }
      ],
      featured: true
    }
  ] as Project[],

  certifications: [
    {
      id: "aws-forage",
      title: "AWS – Solutions Architecture Job Simulation",
      issuer: "Amazon Web Services (AWS) via Forage",
      date: "Oct 2025",
      category: "Cloud Architecture",
      credentialBadge: "AWS Certified Simulation",
      skillsAcquired: [
        "Designing highly available, fault-tolerant cloud architectures",
        "Amazon EC2, S3, RDS, VPC network segmentation",
        "Cost optimization and security governance principles",
        "Architecting resilient multi-tier web applications"
      ],
      verificationUrl: "https://www.theforage.com"
    },
    {
      id: "dbms-infosys",
      title: "Database Management System Part 1",
      issuer: "Infosys Springboard",
      date: "Oct 2025",
      category: "Database Systems",
      credentialBadge: "Infosys Enterprise Ready",
      skillsAcquired: [
        "Relational algebra, calculus, and mathematical data modeling",
        "Database normalization from 1NF up to Boyce-Codd (BCNF)",
        "SQL DDL/DML, subqueries, grouping, and indexing strategies",
        "Concurrency control, ACID transaction mechanics, and recovery"
      ],
      verificationUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "ai-infosys",
      title: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      date: "Jun 2025",
      category: "Artificial Intelligence",
      credentialBadge: "Infosys AI Foundation",
      skillsAcquired: [
        "Foundational AI agent theory and state-space search",
        "Uninformed & heuristic search (A*, Minimax, Alpha-Beta pruning)",
        "Knowledge representation and logic reasoning systems",
        "Constraint satisfaction problems and rule-based architectures"
      ],
      verificationUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "dl-infosys",
      title: "Introduction to Deep Learning",
      issuer: "Infosys Springboard",
      date: "Jun 2025",
      category: "Artificial Intelligence",
      credentialBadge: "Infosys Neural Systems",
      skillsAcquired: [
        "Artificial neural network topologies and feed-forward pathways",
        "Mathematical formulation of backpropagation & loss surfaces",
        "Activation functions (ReLU, Sigmoid, Softmax) & regularization",
        "Gradient descent variants (SGD, Adam, RMSProp) for convergence"
      ],
      verificationUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "ds-infosys",
      title: "Introduction to Data Science",
      issuer: "Infosys Springboard",
      date: "Jun 2025",
      category: "Data Science & Analytics",
      credentialBadge: "Infosys Data Analytics",
      skillsAcquired: [
        "Statistical methods, hypothesis testing, and variance analysis",
        "Data hygiene, cleaning pipelines, and handling sparse datasets",
        "Exploratory Data Analysis (EDA) and distribution profiling",
        "Feature transformation and predictive modeling workflows"
      ],
      verificationUrl: "https://infyspringboard.onwingspan.com"
    },
    {
      id: "nlp-infosys",
      title: "Introduction to Natural Language Processing",
      issuer: "Infosys Springboard",
      date: "Jun 2025",
      category: "Artificial Intelligence",
      credentialBadge: "Infosys NLP Specialist",
      skillsAcquired: [
        "Linguistic preprocessing, tokenization, lemmatization, and stop-words",
        "N-gram models, TF-IDF statistical text weighting",
        "Sentiment classification pipelines and lexical analysis",
        "Foundations of continuous vector representations and word embeddings"
      ],
      verificationUrl: "https://infyspringboard.onwingspan.com"
    }
  ] as Certification[],

  experiences: [
    {
      id: "aws-forage-exp",
      role: "Solutions Architecture Simulation Intern",
      organization: "Amazon Web Services (Forage Virtual Experience)",
      type: "Virtual Internship / Simulation",
      duration: "Oct 2025",
      location: "Virtual / Cloud Environment",
      description:
        "Participated in hands-on industry simulation designing enterprise cloud infrastructure, addressing resilience, security, and scalability bottlenecks.",
      impactBullets: [
        "Synthesized architectural specifications for scalable cloud-native workloads balancing latency and cost.",
        "Evaluated high-availability database redundancy and load-balancing configurations across AWS Availability Zones.",
        "Drafted architectural diagrams and system defense strategies ensuring least-privilege IAM security postures."
      ],
      skills: ["AWS EC2", "AWS S3", "VPC Networking", "Cloud Security", "Disaster Recovery", "System Architecture"]
    },
    {
      id: "infosys-specialist-series",
      role: "AI & Data Systems Academic Scholar",
      organization: "Infosys Springboard Learning Programs",
      type: "Specialized Academic Program",
      duration: "Jun 2025 – Oct 2025",
      location: "Remote / Digital Academy",
      description:
        "Completed rigorous multi-month training tracks across Deep Learning, Natural Language Processing, Data Science, and Advanced Database Systems.",
      impactBullets: [
        "Mastered computational mathematics behind neural networks, optimization gradients, and NLP token pipelines.",
        "Engineered optimized SQL queries with relational algebra proofs and normalization paradigms.",
        "Applied statistical distributions and predictive modeling to clean, inspect, and evaluate multi-dimensional datasets."
      ],
      skills: ["Python", "SQL", "Deep Learning", "NLP", "Data Science", "DBMS Normalization"]
    },
    {
      id: "abesit-academic-lab",
      role: "Computer Science & AI Engineering Undergraduate",
      organization: "ABES Institute of Technology (ABESIT)",
      type: "Industry Project Simulation",
      duration: "Aug 2023 – Present (Expected 2027)",
      location: "Ghaziabad, Uttar Pradesh, India",
      description:
        "Engaged in core computing coursework, algorithms laboratory projects, and software systems engineering.",
      impactBullets: [
        "Designed and implemented object-oriented modules in Java and data-driven pipelines in Python.",
        "Collaborated on peer code reviews, software documentation, and modular web architecture sprints.",
        "Maintained continuous focus on clean code, computational efficiency, and robust error management."
      ],
      skills: ["Java", "Python", "Data Structures", "Algorithms", "Software Engineering", "Git"]
    }
  ] as Experience[],

  profileDiagnostics: {
    systemHealth: "100% OPERATIONAL",
    coreKernel: "Java 21 / Python 3.13 / TypeScript 5.8",
    dbEngine: "Relational SQL / 3NF Normalization",
    securityPosture: "Incident Response & Defensive Coding Mindset",
    uptime: "2023 - 2027 (Undergraduate Cohort)",
    currentFocus: "Cloud Distributed Systems & Production ML Integration"
  }
};
