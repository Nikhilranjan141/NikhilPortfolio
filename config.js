// =========================================================
// CONFIG — the single source of truth for personal data.
// Everything with a name, a link, or project copy lives here;
// index.html has no hardcoded identity strings left in it.
// Edit this file, not the HTML, when your info changes.
// =========================================================

const CONFIG = {
  person: {
    name: "Nikhil Ranjan Kumar",
    initial: "NK",
    role: "MERN Developer · GenAI Enthusiast · CS Student",
    roleLine2: "",
    location: "Bhopal, India",
    intro: "I build scalable web applications, explore GenAI and real-world AI solutions, and love turning ideas into useful products."
  },

  links: {
    github: "https://github.com/Nikhilranjan141",
    linkedin: "https://www.linkedin.com/in/nikhil-ranjan-kumar-b5b6b9321",
    leetcode: "https://leetcode.com/u/Nikhilranjandev/",
    gfg: "https://www.geeksforgeeks.org/profile/nikhilranjan141",
    // Place your resume PDF in the SAME folder as index.html and name it
    // "resume.pdf" — this path will then just work. (Or replace this with
    // a Google Drive / Docs share link if you'd rather host it there.)
    resume: "./resume.pdf",
    email: "mailto:nikhilranjanlkr@gmail.com"
  },

  // Restructured as checkpoints in a timeline rather than flat prose.
  // The <span class="key-phrase"> markup is intentional — those are the
  // specific lines meant to carry weight when someone reads this.
  journey: [
  {
    "n": "01",
    "title": "Foundations",
    "body": "I am pursuing B.Tech in Computer Science and Engineering (Data Science) at OIST Bhopal with a CGPA of <span class=\"key-phrase\">8.63/10</span>, after schooling in Lakhisarai, Bihar."
  },
  {
    "n": "02",
    "title": "Building Systems",
    "body": "FlowLimiter reached <span class=\"key-phrase\">6600+ requests per second</span> with 21 ms p99 latency. APIVigil brings anomaly detection and a RAG pipeline to API monitoring."
  },
  {
    "n": "03",
    "title": "Competing & Learning",
    "body": "Finalist in the Prayatna 26-hour national hackathon, <span class=\"key-phrase\">Top 5 on the GeeksforGeeks college leaderboard</span> with 3000+ points, 10+ hackathons and ideathons, Generative AI and AIML virtual internships powered by Google, and Best Performer in the college G.I. Program."
  }
],

  projects: [
  {
    "name": "DISHAA",
    "tag": "PM internship portal",
    "desc": "A hackathon frontend for browsing PM internship opportunities, with a floating chatbot.",
    "detail": "Includes internship browsing, profile and authentication screens, and language switching.",
    "highlights": [
      "Browse internships",
      "Floating chatbot",
      "Language support"
    ],
    "stack": [
      "React",
      "React Router",
      "Vite"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/sih_PM_internship_Hackathon",
      "live": "https://sih-pm-internship-hackathon.vercel.app"
    }
  },
  {
    "name": "Adarsh Gram",
    "tag": "SIH village monitoring",
    "desc": "A village development monitoring dashboard with maps, charts and gap analysis.",
    "detail": "Built for SIH with React, Leaflet maps, charting libraries and multi-language support.",
    "highlights": [
      "Interactive village maps",
      "Gap analysis and project details",
      "Multi-language interface"
    ],
    "stack": [
      "React",
      "Leaflet",
      "Chart.js",
      "i18next"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Smart-village",
      "live": "https://smart-village-one.vercel.app"
    }
  },
  {
    "name": "SecureFin",
    "tag": "fraud detection",
    "desc": "A fintech fraud detection dashboard with a transaction alert feed, detection rules, suspicious users and analytics.",
    "detail": "A React frontend with an Express backend, also including wallet and financial literacy modules.",
    "highlights": [
      "Transaction fraud alerts",
      "Fraud detection rules and analytics",
      "Financial literacy module"
    ],
    "stack": [
      "React",
      "Tailwind CSS",
      "Express"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/ai_fraude_h",
      "live": "https://ai-fraude-h.vercel.app"
    }
  },
  {
    "name": "Lawyer Times",
    "tag": "legal news",
    "desc": "A legal news platform with articles, court-wise sections and news gathered from feeds.",
    "detail": "A React frontend with an Express and MongoDB backend, using RSS parsing, scraping and scheduled jobs.",
    "highlights": [
      "Supreme Court and High Court sections",
      "RSS and scraped legal news",
      "JWT authentication"
    ],
    "stack": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Lawyer-times",
      "live": "https://lawyer-times-frontend.onrender.com"
    }
  },
  {
    "name": "FlowLimiter",
    "tag": "API rate limiting",
    "desc": "Full-stack MERN rate limiting system with three algorithms, Redis-backed atomic enforcement and a React admin dashboard.",
    "detail": "API keys are persisted in MongoDB. The dashboard handles key management, live traffic monitoring and algorithm comparison.",
    "highlights": [
      "Fixed Window, Token Bucket and Sliding Window Counter",
      "Redis-backed atomic enforcement",
      "React admin dashboard"
    ],
    "stack": [
      "React",
      "Node.js",
      "Express",
      "Redis",
      "MongoDB"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/flowLimiter"
    }
  },
  {
    "name": "ApiVigil",
    "page": "projects/apivigil.html",
    "tag": "AI observability",
    "desc": "AI-powered API observability platform with ML-based anomaly detection and a RAG pipeline for root-cause analysis.",
    "detail": "Handles 1000+ concurrent API requests. A RAG pipeline with Pinecone retrieves logs for root-cause analysis, and Scikit-learn models identify abnormal API behaviour.",
    "highlights": [
      "ML-based anomaly detection",
      "RAG log retrieval with Pinecone",
      "Real-time dashboards and alerting"
    ],
    "stack": [
      "RAG",
      "Pinecone",
      "Scikit-learn"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141"
    }
  },
  {
    "name": "Resume Builder",
    "tag": "MERN + AI",
    "desc": "A resume builder with multiple templates, live preview and AI-assisted content through an OpenAI-compatible API.",
    "detail": "React and Redux Toolkit on the frontend; Express, MongoDB and JWT authentication on the backend.",
    "highlights": [
      "Four resume templates",
      "Upload an existing PDF resume",
      "JWT authentication"
    ],
    "stack": [
      "React",
      "Redux Toolkit",
      "Express",
      "MongoDB"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Resume-Builder"
    }
  },
  {
    "name": "ReachInbox",
    "tag": "email scheduler",
    "desc": "An email scheduling platform with a React dashboard, CSV upload, BullMQ and Redis job queues and rate limiting.",
    "detail": "Express and Prisma store jobs in PostgreSQL; a worker sends them on schedule through Ethereal, a test SMTP service.",
    "highlights": [
      "Delayed jobs with BullMQ and Redis",
      "Global and per-sender rate limits",
      "Retries with exponential backoff"
    ],
    "stack": [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Redis"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/ReachInbox",
      "live": "https://reachinbox-1bg2.onrender.com"
    }
  },
  {
    "name": "AI Co-Pilot",
    "tag": "governance assistant",
    "desc": "An AI assistant for public administration work: document summaries, meetings, complaints, schedules and speeches.",
    "detail": "A React client with an Express and MongoDB API, secured with JWT authentication.",
    "highlights": [
      "Document summarisation",
      "Meeting and complaint management",
      "Speech generation and dashboard"
    ],
    "stack": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/AI_copilot",
      "live": "https://ai-copilot-lilac.vercel.app"
    }
  },
  {
    "name": "RakshakX",
    "tag": "fraud detection prototype",
    "desc": "A fraud intelligence console with a transaction simulator, risk gauge and community dashboard, built in React.",
    "detail": "A prototype: fraud scoring is simulated in the browser, using typing and mouse behaviour as signals.",
    "highlights": [
      "Transaction simulator",
      "Behavioural biometrics signals",
      "Explainable risk view"
    ],
    "stack": [
      "React",
      "JavaScript",
      "Vite"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/RakshakX",
      "live": "https://rakshak-x.vercel.app"
    }
  },
  {
    "name": "Virtual Assistant",
    "tag": "voice assistant",
    "desc": "Shipra, a browser voice assistant that listens to commands, replies aloud and opens websites.",
    "detail": "Uses the browser's speech recognition and speech synthesis APIs.",
    "highlights": [
      "Voice commands",
      "Spoken replies",
      "Opens sites such as YouTube and Google"
    ],
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Virtual_Assistant"
    }
  },
  {
    "name": "GitHub Profile App",
    "tag": "API app",
    "desc": "Search a GitHub username and see the profile and its repositories.",
    "detail": "A vanilla JavaScript app that reads data from the GitHub API.",
    "highlights": [
      "Profile card",
      "Repository list",
      "Error handling"
    ],
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Github_App"
    }
  },
  {
    "name": "Quiz App",
    "tag": "React app",
    "desc": "An interactive quiz application built with React.",
    "detail": "Questions are kept in a separate data file and rendered by a quiz component.",
    "highlights": [
      "Component-based quiz",
      "Question data kept separately"
    ],
    "stack": [
      "React",
      "Vite",
      "CSS3"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Quiz_App"
    }
  },
  {
    "name": "Flappy Bird",
    "tag": "browser game",
    "desc": "A Flappy Bird style game that runs in the browser.",
    "detail": "Built with plain HTML, CSS and JavaScript.",
    "highlights": [
      "Playable in the browser",
      "No framework"
    ],
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/Flappy_Bird_Game"
    }
  },
  {
    "name": "QR Code Generator",
    "tag": "utility",
    "desc": "A small web tool that generates a QR code from the text or link you enter.",
    "detail": "Built with plain HTML, CSS and JavaScript.",
    "highlights": [
      "Generate a QR code from text or a link"
    ],
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3"
    ],
    "links": {
      "code": "https://github.com/Nikhilranjan141/QR_Code_Generator"
    }
  }
],

  skills: [
  {
    "group": "Languages",
    "items": [
      "C++",
      "JavaScript",
      "SQL"
    ]
  },
  {
    "group": "Frontend",
    "items": [
      "React",
      "HTML5",
      "CSS3",
      "Tailwind CSS"
    ]
  },
  {
    "group": "Backend",
    "items": [
      "Node.js",
      "Express",
      "REST APIs",
      "Microservices",
      "Socket.IO"
    ]
  },
  {
    "group": "Database & Tools",
    "items": [
      "MongoDB",
      "MySQL",
      "Redis",
      "Vercel",
      "Render",
      "Git",
      "GitHub",
      "Postman"
    ]
  },
  {
    "group": "Concepts",
    "items": [
      "Data Structures",
      "Algorithms",
      "OOPs",
      "DBMS",
      "GenAI"
    ]
  }
]
};
