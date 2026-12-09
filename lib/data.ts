// All site content lives here. Every fact below comes from the previous portfolio,
// the project repositories / live apps, or details supplied by Tahir — nothing invented.

export const SITE_URL = "https://tahir-portfolio-teal.vercel.app";

export const profile = {
  name: "Muhammad Tahir Mehmood",
  shortName: "Tahir",
  location: "Okara, Punjab, Pakistan",
  headline:
    "Computer Science Educator | Software Developer | AI & Automation Enthusiast | Educational Administration Professional",
  roles: [
    "Computer Science Educator",
    "Software Developer",
    "AI & Automation Enthusiast",
    "Educational Administrator",
  ],
  intro:
    "For more than a decade I have taught computing, built software for real institutions, and helped run schools and district education workflows. I design tools that make teaching clearer, administration faster, and data easier to trust.",
  cv: "/Muhammad-Tahir-Mehmood-CV.pdf",
  portrait: "/portrait-web.jpg",
};

export const contact = {
  email: "tahir8203@gmail.com",
  whatsappDisplay: "+92 343 4021446",
  whatsapp: "https://wa.me/923434021446",
  instagram: "https://www.instagram.com/m.tahir.mehmod/",
  facebook: "https://web.facebook.com/mtahirmehmood",
  github: "https://github.com/tahir8203",
  linkedin: "https://www.linkedin.com/in/tahir8203",
};

export const stats = [
  { value: "10+", label: "Years in education & technology" },
  { value: "8+", label: "Live apps & learning portals" },
  { value: "MS", label: "M.Phil. Computer Science (CGPA 3.71)" },
  { value: "2023", label: "Peer-reviewed AI research" },
];

export const pillars = [
  {
    title: "Classroom teaching",
    text: "University-level teaching in operating systems, AI, web and mobile development, digital logic, databases and software engineering — taught through projects, not slides alone.",
  },
  {
    title: "Software development",
    text: "Full-stack web portals, Flutter and Android apps, Firebase back-ends and automation that institutions actually use day to day.",
  },
  {
    title: "AI & automation",
    text: "Deep-learning research, RAG chatbots with OpenAI and Claude APIs, and automated reporting pipelines that replace hours of manual data work.",
  },
  {
    title: "Educational leadership",
    text: "School headship, district planning & development, and data-driven reporting — bringing practical problem-solving to how education is managed.",
  },
];

export type Project = {
  id: string;
  title: string;
  kicker: string;
  url: string;
  repo?: string;
  image: string;
  problem: string;
  features: string[];
  outcome: string;
  tags: string[];
  accent: "cyan" | "violet";
};

export const featured: Project[] = [
  {
    id: "pgc",
    title: "PGC Learning Management System",
    kicker: "Punjab College Okara · Education platform",
    url: "https://pgc-portal.vercel.app/",
    image: "/shots/pgc.jpg",
    problem:
      "Activities, marks and results were spread across registers and spreadsheets, with no single place for administrators, teachers and students to work from.",
    features: [
      "Three fully separated portals — Administration, Teacher and Student Services",
      "Course offerings by term, class, section, subject and teacher",
      "Lectures, assignments, quizzes, presentations, mid and final terms",
      "Marks sheets, result graphs and printable / CSV-exportable reports",
      "Bulk CSV student import with validation preview, plus an audit log",
    ],
    outcome:
      "A complete college LMS that runs on Firebase's free Spark plan — zero hosting cost for the institution.",
    tags: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "Storage", "Vercel"],
    accent: "cyan",
  },
  {
    id: "dea",
    title: "DEA Okara School Reporting System",
    kicker: "Office of the CEO (DEA) Okara · Android app + web portal",
    url: "https://dea-okara-school-reporting.vercel.app/",
    image: "/shots/dea.jpg",
    problem:
      "District officers needed data from 1,000+ schools quickly, but collection relied on paper, phone calls and repeated manual compilation.",
    features: [
      "Officers publish data-collection forms; assigned schools fill and submit them",
      "Android app and web portal built from one Flutter codebase",
      "Real-time sync — new forms reach schools in about a second, no new APK needed",
      "Live response monitoring and one-click consolidated Excel workbooks",
      "School list reconciled against official SIS data; role-based security rules",
    ],
    outcome:
      "District-wide reporting moved from manual compilation to a live, auditable digital workflow.",
    tags: ["Flutter", "Dart", "Firebase", "Firestore Rules", "Android", "Excel export"],
    accent: "violet",
  },
  {
    id: "ucp",
    title: "UCP Okara Attendance & Leave Management",
    kicker: "University of Central Punjab, Okara Campus · Android app + web portal",
    url: "https://ucp-okara-attendance.pages.dev/",
    image: "/shots/ucp.jpg",
    problem:
      "Attendance for about 700 weekly classes lived in paper registers, so nobody could see on the day which classes were unmarked, which students were falling short, or how many leaves a student had taken.",
    features: [
      "Timetable-driven marking — each teacher sees the class running now and only their own classes",
      "Daily cut-off enforced on the server, with audited unlocks and a live dashboard of marked and missed classes",
      "Student leave requests with approval, and an automatic warning-letter PDF at the fourth leave",
      "Attendance register with a box per day, remarks, statistics and Excel / PDF / CSV export",
      "Works offline on Android and syncs later; in-app updates without an app store",
    ],
    outcome:
      "One Flutter codebase serving 80+ teachers and 1,100+ students on phone and browser, with role-based Firestore security rules deciding every read and write.",
    tags: ["Flutter", "Dart", "Firebase", "Cloud Functions", "Firestore Rules", "Android", "Cloudflare Pages"],
    accent: "cyan",
  },
];

export const moreSoftware = [
  {
    title: "UCP University LMS Portal",
    text: "Admin, teacher and student portals with certificates and file storage, built in vanilla JavaScript on Firebase — no framework, no server.",
    tags: ["JavaScript", "Firebase"],
    url: "https://ucp-university-lms-portal.vercel.app/",
    repo: "https://github.com/tahir8203/ucp-university-lms-portal",
  },
  {
    title: "AI Document Q&A Chatbot",
    text: "A help-desk chatbot that answers only from an organisation's documents and cites the source of each answer. Includes a free keyword-search demo mode and tests.",
    tags: ["Python", "FastAPI", "OpenAI", "RAG"],
    repo: "https://github.com/tahir8203/AI-chatbot",
  },
  {
    title: "School Timetable Office",
    text: "Class and teacher timetables, auto-build, cover for teachers on leave, and print / export — built for running a real school.",
    tags: ["HTML", "JavaScript"],
    url: "https://time-table-portal.vercel.app/",
    repo: "https://github.com/tahir8203/Time-Table-Portal",
  },
  {
    title: "Excel Sales Performance Dashboard",
    text: "Region filter, KPIs, target vs actual and live charts, with VBA macros for PDF reports and a Power Query clean-up script.",
    tags: ["Excel", "VBA", "Power Query"],
    repo: "https://github.com/tahir8203/excel-sales-dashboard",
  },
];

export const teaching = [
  {
    title: "Web Programming",
    text: "Complete 16-week course for BS Computer Science — HTML, CSS, JavaScript, PHP & MySQL, AJAX, cookies & sessions, OOP PHP, web services, HTML5, Bootstrap, Angular, REST APIs and Python. Every code example is explained line by line, with live output, a Type & Run animation and 26 concept animations.",
    url: "https://tahir8203.github.io/Web-Programming/",
    repo: "https://github.com/tahir8203/Web-Programming",
    image: "/shots/wp.jpg",
    tags: ["95 lessons", "26 animations", "Line-by-line code"],
  },
  {
    title: "Applications of ICT",
    text: "30 animated sessions for BS Psychology, plus midterm and final exam preparation — computer basics, productivity tools, ICT in education, health and finance, digital citizenship and ethics — with a Watch mode that plays each lecture like a video.",
    url: "https://applications-of-ict.vercel.app/",
    repo: "https://github.com/tahir8203/Applications-of-ICT",
    image: "/shots/ict.jpg",
    tags: ["30 sessions", "80 animations", "Watch mode"],
  },
  {
    title: "Compiler Construction",
    text: "Complete 17-week course for BS Computer Science: 30 animated sessions plus midterm and final preparation, from scanners and finite automata to LL(1) parsing, syntax-directed translation, three-address code and backpatching. Every session has Bloom's Taxonomy Head, Heart & Hand outcomes, and there are live lab tools (tokenizer, LL(1) table builder, expression → three-address code).",
    url: "https://compiler-construction-phi.vercel.app/",
    repo: "https://github.com/tahir8203/Compiler-Construction",
    image: "/shots/cc.jpg",
    tags: ["30 sessions", "72 animations", "Bloom’s Taxonomy"],
  },
  {
    title: "Artificial Intelligence",
    text: "Lectures 1–16, assessments and practical AI labs in one visual, interactive learning portal with search and progress tracking.",
    url: "https://artificial-intelligence-lake.vercel.app/",
    repo: "https://github.com/tahir8203/Artificial-Intelligence",
    image: "/shots/ai.jpg",
    tags: ["16 lectures", "AI Lab", "Quizzes"],
  },
  {
    title: "Mobile Application Development",
    text: "16 lectures from Kotlin foundations and Android UI to databases, Firebase, threads, services and broadcast receivers — with flashcards, quizzes and a certificate.",
    url: "https://mobile-application-development-five.vercel.app/",
    repo: "https://github.com/tahir8203/Mobile-Application-Development",
    image: "/shots/mad.jpg",
    tags: ["Kotlin", "Android", "Offline-ready"],
  },
  {
    title: "Game Design & Development",
    text: "15 lectures that follow a real production pipeline — Unity & C#, physics, optimisation, audio and publishing — with interactive demos and mini-games.",
    url: "https://game-design-development.vercel.app/",
    repo: "https://github.com/tahir8203/Game-Design-Development",
    image: "/shots/gdd.jpg",
    tags: ["Unity", "C#", "Mini-games"],
  },
  {
    title: "Introduction to Modern Computer Science",
    text: "An interactive first lecture with simulations, a detective challenge, careers explorer and quiz — built to hook new CS students.",
    url: "https://intro-modern-computer-science.vercel.app/",
    repo: "https://github.com/tahir8203/Introduction-to-modern-Computer-Science",
    image: "/shots/icms.jpg",
    tags: ["Simulations", "Quiz"],
  },
];

export const govPlatforms = [
  { name: "SIS Portal", url: "https://sis.pesrp.edu.pk/", use: "School Information System — school, student and attendance data" },
  { name: "GRADES Dashboard", url: "https://grades.pesrp.edu.pk/dashboard", use: "Programme Monitoring & Implementation Unit dashboard" },
  { name: "SMU Portal", url: "https://smu.pesrp.edu.pk/", use: "SMC & missing-facilities reporting (SEDP)" },
  { name: "SMU IPMS", url: "https://smu-ipms.pesrp.edu.pk/", use: "SMU monitoring information system" },
];

export const leadership = [
  {
    title: "Planning & Development",
    text: "Working in the Planning & Development branch at the Office of the Chief Executive Officer, District Education Authority Okara — managing district operations and supporting planning, data and reporting for schools across the district.",
  },
  {
    title: "District reporting automation",
    text: "Built the DEA Okara School Reporting system and automated recurring enrolment and attendance reports from official portal data into consolidated workbooks and PDFs.",
  },
  {
    title: "School headship",
    text: "Headmaster on additional charge at GHS 44/3-R and now Headmaster at GES 53/2-L — academic planning, staff coordination, timetabling and institutional duties.",
  },
];

export const skills = [
  {
    group: "Programming & web",
    items: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js / Express", "HTML & CSS", "REST APIs"],
  },
  {
    group: "Mobile & desktop",
    items: ["Flutter / Dart", "Kotlin", "Android Studio", "Python desktop (PyQt, Tkinter)", "C++"],
  },
  {
    group: "AI & automation",
    items: ["OpenAI & Claude APIs", "RAG / LangChain", "Prompt engineering", "Deep learning (CNNs)", "n8n · Make · Zapier", "Browser automation"],
  },
  {
    group: "Data & back-end",
    items: ["Firebase / Firestore", "SQL & MySQL", "SQLite", "FastAPI / Django", "Excel, VBA & Power Query", "Reporting & dashboards"],
  },
  {
    group: "Education systems",
    items: ["LMS design", "Course portals", "Assessment & marks systems", "School management", "Government data portals"],
  },
  {
    group: "Delivery",
    items: ["Git & GitHub", "Vercel deployment", "Security rules", "Accessibility", "Curriculum design"],
  },
];

export type TimelineItem = { period: string; role: string; org: string; text: string; kind: "admin" | "teach" | "both" };

export const timeline: TimelineItem[] = [
  {
    period: "Sep 2026 — Present",
    role: "Planning & Development Branch",
    org: "Office of the CEO, District Education Authority Okara",
    text: "Managing district operations, planning and district-level education reporting; digital reporting workflows for schools.",
    kind: "admin",
  },
  {
    period: "Feb 2026 — Present",
    role: "Headmaster",
    org: "Govt. Elementary School 53/2-L, Okara",
    text: "School administration, academic planning, staff coordination and institutional duties.",
    kind: "admin",
  },
  {
    period: "Nov 2023 — Present",
    role: "Lecturer",
    org: "University of Central Punjab · Okara Campus",
    text: "Operating systems, digital logic, web and mobile development, and artificial intelligence.",
    kind: "teach",
  },
  {
    period: "2018 — Jun 2026",
    role: "Visiting Lecturer",
    org: "University of Okara",
    text: "Programming, software engineering, databases, computing tools, mobile application development and visual programming.",
    kind: "teach",
  },
  {
    period: "Mar 2018 — Feb 2026",
    role: "Secondary School Teacher → Headmaster (Additional Charge)",
    org: "Govt. High School 44/3-R, Okara",
    text: "Secondary School Teacher (Mar 2018 – Jun 2023), then Headmaster on additional charge (Jun 2023 – Feb 2026).",
    kind: "both",
  },
  {
    period: "2017 — 2022",
    role: "Visiting Lecturer & Head of IT",
    org: "ILM College, Renala",
    text: "IT department supervision and student capstone project guidance.",
    kind: "both",
  },
];

export const education = [
  { years: "2018 — 2020", degree: "MS / M.Phil. Computer Science", school: "Govt. College University, Faisalabad", grade: "CGPA 3.71 / 4" },
  { years: "2018 — 2019", degree: "Bachelor of Education", school: "Allama Iqbal Open University, Islamabad", grade: "Grade A" },
  { years: "2013 — 2017", degree: "BS (Hons.) Information Technology", school: "University of Education, Lahore", grade: "CGPA 3.57 / 4" },
];

export const research = {
  venue: "Computers, Materials & Continua · 2023",
  title: "Deep learning method to detect the road cracks and potholes for smart cities",
  authors: "H. Chu, M. R. Saeed, J. Rashid, M. T. Mehmood, I. Ahmad et al.",
  meta: "Volume 75, No. 1 · Pages 1863–1881",
  url: "https://www.techscience.com/cmc/v75n1/51494",
  text: "My MS research: a CNN-based system that classifies road conditions, connecting computer vision with a practical smart-city infrastructure problem.",
};

export type Repo = { name: string; description: string | null; language: string | null; html_url: string; homepage: string | null; stargazers_count: number; pushed_at: string };

// Used if the GitHub API is unreachable at build time. Public repositories only.
export const fallbackRepos: Repo[] = [
  ["Web-Programming", "Web Programming course with line-by-line code", "JavaScript", "https://tahir8203.github.io/Web-Programming"],
  ["Applications-of-ICT", "Animated ICT course for BS Psychology", "HTML", "https://applications-of-ict.vercel.app"],
  ["ucp-university-lms-portal", "University LMS on Firebase", "JavaScript", "https://ucp-university-lms-portal.vercel.app"],
  ["Artificial-Intelligence", "Interactive AI learning portal", "HTML", "https://artificial-intelligence-lake.vercel.app"],
  ["Mobile-Application-Development", "Complete Android course", "HTML", "https://mobile-application-development-five.vercel.app"],
  ["Game-Design-Development", "Game design lecture series", "HTML", "https://game-design-development.vercel.app"],
  ["Time-Table-Portal", "School timetable office", "HTML", "https://time-table-portal.vercel.app"],
  ["AI-chatbot", "RAG document Q&A chatbot", "Python", null],
].map(([name, description, language, homepage]) => ({
  name: name as string,
  description: description as string,
  language: language as string,
  homepage: homepage as string | null,
  html_url: `https://github.com/tahir8203/${name}`,
  stargazers_count: 0,
  pushed_at: "",
}));

export const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#teaching", label: "Teaching" },
  { href: "#leadership", label: "Leadership" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];
