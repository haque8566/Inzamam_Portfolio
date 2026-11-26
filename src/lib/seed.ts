import type { ProfileData } from "./types";

export const DEFAULT_PROFILE: ProfileData = {
  name: "Md Inzamamul Haque",
  heroWord: "INZAMAMUL",
  brand: "Full Stack Developer",
  role: "Full-Stack Developer & CS Student",
  roles: [
    "Full-Stack Web Developer",
    "Node.js & Express Builder",
    "C / C++ & DSA Problem Solver",
    "MERN & Next.js Developer",
  ],
  tagline: "I build fast web products with clean APIs, solid DSA & modern UI.",
  bio: "Aspiring Full-Stack Developer pursuing Diploma in Computer Science at Jamia Millia Islamia (8.0 CGPA). Skilled in C, C++, DSA, HTML, CSS, JavaScript, Node.js, Express.js, EJS, MySQL, MongoDB, Git, GitHub, and REST APIs — building practical platforms like CodeAtlas and Rentify.",
  extendedBio:
    "I build full-stack web applications end to end — designing relational and NoSQL schemas in MySQL and MongoDB, crafting REST APIs with Node.js & Express.js, and delivering responsive interfaces with JavaScript, EJS, React, and Next.js.",
  location: "New Delhi, India",
  email: "mdinzamamulhhaque@gmail.com",
  phone: "+91 9199000274",
  whatsappUrl: "https://wa.me/919199000274",
  availability: true,
  availableText: "Open to opportunities",
  githubUrl: "https://github.com/haque8566",
  linkedinUrl: "https://www.linkedin.com/in/haque8566/",
  instagramUrl: "https://www.instagram.com/haque8566",
  leetcodeUrl: "https://leetcode.com/u/Md_Inzamamul_haque/",
  youtubeUrl: "",
  twitterUrl: "",
  yearsExp: "2 Years",
  projectsCount: "5+",
  clientsCount: "8.0 CGPA",
  skills: [
    {
      title: "Programming & Problem Solving",
      icon: "Code2",
      items: ["C", "C++", "DSA", "JavaScript", "TypeScript", "LeetCode"],
    },
    {
      title: "Frontend & Templating",
      icon: "Layout",
      items: ["HTML5", "CSS3", "JavaScript", "EJS", "React.js", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Backend & REST APIs",
      icon: "Server",
      items: ["Node.js", "Express.js", "REST API", "Authentication", "CRUD Architecture"],
    },
    {
      title: "Databases (SQL & NoSQL)",
      icon: "Database",
      items: ["MySQL (DBMS)", "MongoDB", "SQLite", "Schema Design"],
    },
    {
      title: "Developer Tools & VCS",
      icon: "Terminal",
      items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
    },
  ],
  services: [
    {
      title: "Full-Stack Web Applications",
      description:
        "Complete end-to-end web apps built with Node.js, Express.js, EJS, React/Next.js, MongoDB, and MySQL.",
      icon: "Code2",
      highlights: ["Responsive UI", "Clean Architecture", "Fast Performance"],
    },
    {
      title: "REST API & Backend Systems",
      description:
        "Structured RESTful APIs with validation, authentication, error handling, and database persistence.",
      icon: "Server",
      highlights: ["Node.js & Express.js", "CRUD & Auth Flows", "Postman Tested"],
    },
    {
      title: "Database Design (MySQL & MongoDB)",
      description:
        "Normalized relational schemas in MySQL (DBMS) and flexible document models in MongoDB.",
      icon: "Database",
      highlights: ["MySQL Queries", "MongoDB Collections", "Data Integrity"],
    },
    {
      title: "Frontend UI Engineering",
      description:
        "Pixel-clean, mobile-responsive interfaces built with semantic HTML, modern CSS, JavaScript, and Tailwind.",
      icon: "Layout",
      highlights: ["Semantic HTML5 & CSS3", "Interactive JS", "Dark/Light Themes"],
    },
  ],
  experience: [
    {
      role: "Full-Stack Development (Fresher)",
      company: "Academic & Personal Projects",
      period: "2024 — Present",
      location: "New Delhi, India",
      description:
        "Building production-style full-stack projects including CodeAtlas (coding platform), Rentify (room & flat rental platform), Quora Clone (Q&A platform), Spotify Clone, and responsive portfolio/photography websites while practicing DSA in C/C++ on LeetCode.",
      stack: ["Node.js", "Express.js", "EJS", "MongoDB", "MySQL", "JavaScript", "C++", "DSA"],
    },
  ],
  education: [
    {
      degree: "Diploma in Computer Science",
      institution: "Jamia Millia Islamia",
      score: "CGPA: 8.0",
      period: "Ongoing",
    },
    {
      degree: "XII (BSEB)",
      institution: "S.A.S High School Ballia, Begusarai",
      score: "69.5%",
      period: "2024",
    },
  ],
  hobbies: ["Exploring nature", "Playing badminton", "Solving DSA challenges on LeetCode"],
  uses: [
    {
      category: "Editor & Tools",
      items: [
        { name: "VS Code", description: "Primary code editor for C++, JavaScript, Node.js, and web projects.", badge: "Daily" },
        { name: "Git & GitHub", description: "Version control, branching, and open-source project hosting (@haque8566)." },
        { name: "Postman", description: "Testing REST API endpoints, headers, and JSON payloads." },
      ],
    },
    {
      category: "Core Engineering Stack",
      items: [
        { name: "Node.js & Express.js", description: "Backend runtime and framework for building scalable REST APIs.", badge: "Core" },
        { name: "MySQL & MongoDB", description: "Relational DBMS and NoSQL document databases." },
        { name: "C / C++ & LeetCode", description: "Data Structures & Algorithms practice and problem solving." },
      ],
    },
  ],
};

export const DEFAULT_PROJECTS = [
  {
    slug: "codeatlas",
    title: "CodeAtlas",
    tagline: "Interactive coding & DSA learning platform (Ongoing)",
    description:
      "A full-stack coding platform designed to help students organize DSA topics, track problem-solving progress, and practice structured programming.",
    content: `## Overview
CodeAtlas is an ongoing full-stack coding platform built to streamline Data Structures & Algorithms practice and structured developer roadmaps.

## Core Capabilities
- **Structured Problem Tracks**: Organizes C, C++, and JavaScript coding problems by topic and difficulty.
- **Backend APIs**: Powered by Node.js, Express.js, and database persistence for user progress.
- **Clean Developer Interface**: Distraction-free UI built for daily coding consistency.`,
    category: "Full-Stack",
    techStack: ["Node.js", "Express.js", "JavaScript", "MongoDB", "REST API", "HTML/CSS"],
    liveUrl: "https://github.com/haque8566",
    githubUrl: "https://github.com/haque8566",
    gradient: "from-emerald-500/20 via-cyan-500/15 to-blue-600/20",
    featured: true,
    views: 342,
    likes: 48,
    status: "Ongoing",
  },
  {
    slug: "rentify",
    title: "Rentify",
    tagline: "Room & Flat Rental Website (Ongoing)",
    description:
      "Full-stack room and flat rental platform allowing property owners to list rooms and tenants to search, filter, and connect easily.",
    content: `## Overview
Rentify simplifies finding rooms and flats for students and working professionals with clean listings, location filters, and direct inquiry flows.

## Architecture & Highlights
- **Dynamic Server-Side Views**: Built with Node.js, Express.js, and EJS templating.
- **Database Storage**: Persistent property listings, pricing, and user records in MongoDB / MySQL.
- **RESTful Routes**: Full CRUD operations for creating, browsing, updating, and managing rental listings.`,
    category: "Full-Stack",
    techStack: ["Node.js", "Express.js", "EJS", "MongoDB", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://github.com/haque8566",
    githubUrl: "https://github.com/haque8566",
    gradient: "from-violet-500/20 via-indigo-500/15 to-cyan-500/20",
    featured: true,
    views: 289,
    likes: 41,
    status: "Ongoing",
  },
  {
    slug: "quora-clone",
    title: "Quora Clone",
    tagline: "Full-stack question & answer community platform",
    description:
      "Community Q&A web application supporting posting questions, writing answers, editing posts, and browsing discussions via REST APIs.",
    content: `## Overview
A Quora-inspired question-and-answer platform implementing full CRUD functionality and clean server-rendered pages.

## Highlights
- **RESTful Post Management**: Create, read, update, and delete Q&A threads seamlessly.
- **Backend Powered**: Built using Node.js, Express.js, and EJS templates.`,
    category: "Backend & REST",
    techStack: ["Node.js", "Express.js", "EJS", "REST API", "JavaScript", "CSS3"],
    liveUrl: "https://github.com/haque8566",
    githubUrl: "https://github.com/haque8566",
    gradient: "from-rose-500/20 via-orange-500/15 to-amber-500/20",
    featured: true,
    views: 245,
    likes: 34,
    status: "Completed",
  },
  {
    slug: "spotify-clone",
    title: "Spotify Clone",
    tagline: "Responsive music streaming web interface",
    description:
      "Interactive music streaming web app featuring playlist views, audio playback controls, responsive sidebar navigation, and sleek dark aesthetics.",
    content: `## Overview
Recreated the core music streaming player experience with custom audio controls, track progression, and responsive layout design.

## Highlights
- **Clean UI & Controls**: Play/pause, seek bar, and curated playlist cards.
- **Responsive Design**: Adapts smoothly across desktop and mobile viewports.`,
    category: "Frontend",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    liveUrl: "https://github.com/haque8566",
    githubUrl: "https://github.com/haque8566",
    gradient: "from-green-500/20 via-emerald-500/15 to-teal-500/20",
    featured: true,
    views: 218,
    likes: 31,
    status: "Completed",
  },
  {
    slug: "photography-webpage",
    title: "Photography Webpage",
    tagline: "Visual showcase & responsive photography web-page",
    description:
      "A crisp photography showcase webpage featuring structured gallery grids, smooth hover transitions, and balanced visual typography.",
    content: `## Overview
Designed and built a clean photography web-page highlighting visual storytelling, layout hierarchy, and responsive CSS grid techniques.`,
    category: "Frontend",
    techStack: ["HTML5", "CSS3", "Flexbox", "CSS Grid"],
    liveUrl: "https://github.com/haque8566",
    githubUrl: "https://github.com/haque8566",
    gradient: "from-sky-500/20 via-blue-500/15 to-indigo-500/20",
    featured: true,
    views: 176,
    likes: 25,
    status: "Completed",
  },
];

export const DEFAULT_BLOGS = [
  {
    slug: "building-rest-apis-with-nodejs-express-mongodb",
    title: "Building Clean REST APIs with Node.js, Express.js & MongoDB",
    excerpt:
      "How I structure routes, controllers, and database queries when building full-stack projects like Rentify and Quora Clone.",
    content: `## Starting Clean with Express.js

When building backend systems with **Node.js** and **Express.js**, keeping route definitions separate from data logic makes debugging much faster.

## Core Principles I Follow

- **Consistent HTTP Status Codes**: Always return \`201\` on resource creation, \`400\` on validation errors, and \`404\` when records don't exist.
- **Schema Validation**: Validate request bodies before writing to **MySQL** or **MongoDB**.
- **Test Early in Postman**: Verify every endpoint with both valid and edge-case payloads.`,
    category: "Backend",
    tags: ["Node.js", "Express.js", "REST API", "MongoDB"],
    readTime: "4 min read",
    published: true,
    views: 184,
    likes: 29,
  },
  {
    slug: "mastering-dsa-with-c-and-cpp-on-leetcode",
    title: "How Practicing C++ & DSA Sharpens Full-Stack Engineering",
    excerpt:
      "Why solving Data Structures & Algorithms problems on LeetCode directly improves how I write backend logic and database queries.",
    content: `## Why DSA Matters Beyond Interviews

Practicing **C**, **C++**, and **DSA** builds intuition for time and space complexity.

## Real-World Impact
- Choosing hash maps or indexed lookups instead of nested loops.
- Writing cleaner, bug-free pagination and search filters in Express APIs.
- Understanding memory and performance trade-offs under load.`,
    category: "DSA & C++",
    tags: ["C++", "DSA", "LeetCode", "Problem Solving"],
    readTime: "5 min read",
    published: true,
    views: 152,
    likes: 24,
  },
];

export const DEFAULT_GUESTBOOK = [
  {
    name: "Md Inzamamul Haque",
    role: "Creator · Jamia Millia Islamia",
    mood: "🚀",
    message: "Welcome to my portfolio! Feel free to check out CodeAtlas & Rentify, or leave a note below.",
  },
  {
    name: "Aarav Verma",
    role: "CS Peer",
    mood: "🔥",
    message: "Awesome clean portfolio bhai! Love the Rentify and CodeAtlas projects and the dark/light toggle.",
  },
];
