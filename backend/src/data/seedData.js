/**
 * Canonical Resume Data for Preeti Chikkali
 * Exactly extracted from verified resume:
 * Phone: +91 9309745225 | Email: chikkalipreeti08@gmail.com
 * LinkedIn: linkedin.com/in/preeti-chikkali | GitHub: github.com/08preeti
 * University: Sandip University - B.Tech CSE (CGPA 8.46/10, Jun 2022 - May 2026, Nashik)
 */

export const initialSeedData = {
  profile: {
    name: "Preeti Chikkali",
    title: "Full-Stack Developer",
    roleTag: "Software Developer & Core CS Engineer",
    headline: "Building Digital Experiences, One Line at a Time.",
    subheading:
      "Software developer who enjoys building the frontend and backend side of web apps: REST APIs, login and authentication, and databases.",
    bio: "Software developer with hands-on experience building full-stack web applications with Node.js, Express, and MongoDB, alongside MySQL and PostgreSQL. Experienced in implementing location-based algorithms, payment gateway flows, and AI features, operating within Agile sprints with strict code reviews and testing.",
    location: "Nashik, India",
    email: "chikkalipreeti08@gmail.com",
    phone: "+91 9309745225",
    avatarUrl: "/images/avatar-placeholder.svg",
    resumeUrl: "/preeti-chikkali-resume.pdf",
    status: "Available for Software Engineering Roles & Contracts",
    stats: [
      { label: "B.Tech CGPA", value: "8.46" },
      { label: "Published Paper", value: "IRJMETS" },
      { label: "Internships", value: "4" },
      { label: "Production Projects", value: "6" },
    ],
    socials: {
      github: "https://github.com/08preeti",
      linkedin: "https://linkedin.com/in/preeti-chikkali",
      email: "chikkalipreeti08@gmail.com",
    },
    isVisible: true,
  },

  education: [
    {
      institution: "Sandip University",
      degree: "B.Tech, Computer Science & Engineering",
      fieldOfStudy: "Computer Science and Engineering",
      startDate: "Jun 2022",
      endDate: "May 2026",
      grade: "CGPA: 8.46/10",
      description: "Undergraduate Computer Science & Engineering candidate located in Nashik, India.",
      highlights: [
        "Relevant Coursework: Data Structures & Algorithms, System Design, OOP, DBMS, Computer Networks, Operating Systems, Software Engineering",
      ],
      order: 1,
      isVisible: true,
    },
  ],

  skills: [
    // Languages
    { name: "JavaScript (ES6+)", category: "languages", level: 90, note: "Core language", order: 1, isVisible: true },
    { name: "TypeScript", category: "languages", level: 85, note: "Type-safe engineering", order: 2, isVisible: true },
    { name: "Python", category: "languages", level: 80, note: "Backend & ML scripting", order: 3, isVisible: true },
    { name: "SQL", category: "languages", level: 85, note: "Relational queries", order: 4, isVisible: true },

    // Frontend
    { name: "React.js", category: "frontend", level: 90, note: "Component architecture", order: 5, isVisible: true },
    { name: "Next.js", category: "frontend", level: 88, note: "SSR & App Router", order: 6, isVisible: true },
    { name: "HTML5 / CSS3", category: "frontend", level: 92, note: "Semantic responsive web", order: 7, isVisible: true },
    { name: "Tailwind CSS", category: "frontend", level: 90, note: "Utility-first styling", order: 8, isVisible: true },
    { name: "Bootstrap", category: "frontend", level: 85, note: "Responsive layouts", order: 9, isVisible: true },
    { name: "GSAP", category: "frontend", level: 80, note: "Timeline animations", order: 10, isVisible: true },
    { name: "Framer Motion", category: "frontend", level: 85, note: "Spring & gesture physics", order: 11, isVisible: true },

    // Backend & APIs
    { name: "Node.js", category: "backend", level: 90, note: "Event-driven runtime", order: 12, isVisible: true },
    { name: "Express.js", category: "backend", level: 90, note: "REST APIs & middleware", order: 13, isVisible: true },
    { name: "RESTful APIs", category: "backend", level: 92, note: "API architecture & integration", order: 14, isVisible: true },
    { name: "Microservices", category: "backend", level: 80, note: "Decoupled services", order: 15, isVisible: true },
    { name: "Flask / Django", category: "backend", level: 78, note: "Python web services", order: 16, isVisible: true },
    { name: "GraphQL", category: "backend", level: 75, note: "Query schemas", order: 17, isVisible: true },
    { name: "JWT & OAuth 2.0", category: "backend", level: 88, note: "Authentication & RBAC", order: 18, isVisible: true },

    // Databases
    { name: "MongoDB", category: "database", level: 90, note: "Document data modeling & aggregation", order: 19, isVisible: true },
    { name: "MySQL", category: "database", level: 85, note: "Relational schemas & joins", order: 20, isVisible: true },
    { name: "PostgreSQL", category: "database", level: 82, note: "ACID transactions", order: 21, isVisible: true },
    { name: "Supabase", category: "database", level: 80, note: "Postgres BaaS", order: 22, isVisible: true },

    // Cloud & DevOps
    { name: "AWS (EC2, S3)", category: "devops", level: 80, note: "Compute & cloud object storage", order: 23, isVisible: true },
    { name: "Docker", category: "devops", level: 80, note: "Containerization", order: 24, isVisible: true },
    { name: "Kubernetes", category: "devops", level: 75, note: "Cluster orchestration", order: 25, isVisible: true },
    { name: "GitHub Actions CI/CD", category: "devops", level: 85, note: "Automated pipelines & tests", order: 26, isVisible: true },
    { name: "Vercel & Render", category: "devops", level: 90, note: "Cloud deployments", order: 27, isVisible: true },

    // CS Fundamentals & AI/Testing
    { name: "Data Structures & Algorithms", category: "fundamentals", level: 85, note: "Core problem solving", order: 28, isVisible: true },
    { name: "System Design & OOP", category: "fundamentals", level: 85, note: "Software engineering principles", order: 29, isVisible: true },
    { name: "Git & GitHub", category: "tools", level: 90, note: "Version control & collaboration", order: 30, isVisible: true },
    { name: "Jest", category: "tools", level: 85, note: "Unit & integration testing", order: 31, isVisible: true },
    { name: "OpenAI API & LLM Integration", category: "ai", level: 82, note: "NLP & Prompt Engineering", order: 32, isVisible: true },
  ],

  projects: [
    {
      title: "AI-Powered Local Job Finder for Daily Workers (HireMate)",
      slug: "hiremate-local-job-finder",
      category: "Full Stack & AI",
      tagline: "Geospatial real-time matching platform for 1,000+ daily wage workers",
      description:
        "Architected scalable microservices backend (Node.js, Express.js, MongoDB, MySQL) with geospatial algorithms for real-time matching of 1,000+ workers, deployed on Vercel/Render. Features a responsive React.js frontend with reusable components, lazy loading, and code-splitting, backed by 95% Jest test coverage on an AI-driven NLP recommendation engine.",
      role: "Lead Architect & Developer",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Geospatial Algorithms", "Jest", "NLP"],
      liveUrl: "https://hiremate-frontend-olive.vercel.app/",
      githubUrl: "https://github.com/08preeti",
      featured: true,
      order: 1,
      isVisible: true,
    },
    {
      title: "Kalycor – Talent & Workforce Solutions Platform",
      slug: "kalycor-talent-workforce",
      category: "Full Stack Web",
      tagline: "Corporate recruitment and workforce solutions web platform",
      description:
        "Built a recruitment company website in Next.js and React with pages for services, industries, job search, and resume submission. Made the layout responsive and added clear navigation and SEO tags across 25+ pages. Deployed on Vercel and linked to four sister-business sites.",
      role: "Next.js / Frontend Engineer",
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "SEO Optimization", "Vercel"],
      liveUrl: "https://kalycor-app.vercel.app",
      githubUrl: "",
      featured: true,
      order: 2,
      isVisible: true,
    },
    {
      title: "NB Business Solutions (NBBS)",
      slug: "nb-business-solutions",
      category: "Full Stack Web",
      tagline: "Responsive consulting portal for small and enterprise businesses",
      description:
        "Built a responsive consulting website in Next.js that serves small businesses. Added a blog, case studies, FAQs, testimonials, and a contact form, with SEO tags and links to the firm's three product sites.",
      role: "Full-Stack Engineer",
      technologies: ["Next.js", "React", "Tailwind CSS", "SEO", "Vercel"],
      liveUrl: "https://nbbs-app.vercel.app",
      githubUrl: "",
      featured: false,
      order: 3,
      isVisible: true,
    },
    {
      title: "NerdTech – Company Website",
      slug: "nerdtech-company-website",
      category: "Full Stack & Backend",
      tagline: "Corporate software engineering platform with portfolio and blog CMS",
      description:
        "Designed and built the company website with a Django backend that manages portfolio, clients, team, and blog content. Added a contact flow and SEO tags to help visitors find and reach the team.",
      role: "Software Developer",
      technologies: ["Django", "Python", "JavaScript", "HTML5", "CSS3", "SEO"],
      liveUrl: "https://nerdtech.in",
      githubUrl: "",
      featured: true,
      order: 4,
      isVisible: true,
    },
    {
      title: "Gym Management System (GymPro)",
      slug: "gym-management-system",
      category: "Full Stack MERN",
      tagline: "Full-stack fitness platform with role-based auth, billing, and workout tracking",
      description:
        "Full-stack platform (React.js, Node.js, Express.js, MongoDB) with role-based auth, digital billing, workout tracking, e-commerce cart; 20+ REST API endpoints deployed on Vercel/Render via CI/CD.",
      role: "Full-Stack Engineer",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Stripe/Billing", "CI/CD"],
      liveUrl: "https://gym-management-system-taupe.vercel.app",
      githubUrl: "https://github.com/08preeti",
      featured: false,
      order: 5,
      isVisible: true,
    },
    {
      title: "B-App – Smart Bill & Expense Tracker",
      slug: "b-app-smart-expense-tracker",
      category: "Full Stack & OCR",
      tagline: "MERN expense tracker with JWT/OTP auth and Tesseract.js OCR bill scanning",
      description:
        "Developed a full-stack MERN expense-tracking application with JWT/OTP authentication, RESTful APIs, and bill, budget, and category management. Built responsive React.js frontend modules and integrated OCR (Tesseract.js) for automatic bill data extraction, reducing manual data entry.",
      role: "Backend & OCR Developer (Team of 4)",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tesseract.js OCR", "JWT", "OTP Verification"],
      liveUrl: "",
      githubUrl: "https://github.com/08preeti",
      featured: false,
      order: 6,
      isVisible: true,
    },
  ],

  experience: [
    {
      company: "NerdTech Softwares LLC",
      role: "Web Development",
      period: "Feb 2026 – Present",
      location: "Nashik, India",
      type: "Full-time / Software Engineering Team",
      description:
        "Contributing to web application development as part of a software engineering team. Working across application components while following team development, debugging, and code quality practices.",
      highlights: [
        "Contributing to web application development as part of a software engineering team.",
        "Working across application components while following team development, debugging, and code quality practices.",
      ],
      technologies: ["JavaScript", "Python", "Web Development", "Debugging", "Code Quality"],
      order: 1,
      isVisible: true,
    },
    {
      company: "Denk Fabrik Tech Solutions",
      role: "Full-Stack Software Development Intern",
      period: "May 2026 – Aug 2026",
      location: "Nashik, India",
      type: "Internship",
      description:
        "Developed backend functionality for B-App (BillWise), a MERN-based expense management application using Node.js, Express.js, and MongoDB. Designed and integrated REST APIs for expense, bill, budget, and category management.",
      highlights: [
        "Implemented JWT authentication and OTP verification for secure user access.",
        "Integrated Tesseract.js OCR to extract information from bills and reduce manual data entry.",
        "Worked with a 4-member Agile team using Git and GitHub for version control, collaboration, and code integration.",
      ],
      technologies: ["Node.js", "Express.js", "MongoDB", "React.js", "Tesseract.js OCR", "JWT", "Git"],
      order: 2,
      isVisible: true,
    },
    {
      company: "Unified Mentor Pvt. Ltd.",
      role: "Full-Stack Software Development Engineer Intern",
      period: "Dec 2025 – Mar 2026",
      location: "Remote / India",
      type: "Internship",
      description:
        "Developed 10+ RESTful APIs using Node.js, Express.js, JWT/OAuth 2.0, and contributed to scalable full-stack applications with React.js and MongoDB.",
      highlights: [
        "Developed 10+ RESTful APIs using Node.js, Express.js, JWT/OAuth 2.0, and contributed to scalable full-stack applications with React.js and MongoDB.",
        "Improved development efficiency through Agile sprints, CI/CD with GitHub Actions, code reviews, debugging, and clean coding practices.",
      ],
      technologies: ["Node.js", "Express.js", "React.js", "MongoDB", "OAuth 2.0", "GitHub Actions CI/CD"],
      order: 3,
      isVisible: true,
    },
    {
      company: "Edustation",
      role: "Full-Stack Developer Intern",
      period: "Feb 2024 – May 2024",
      location: "Remote / India",
      type: "Internship",
      description:
        "Delivered a full-stack e-commerce dashboard (React.js, Node.js, MongoDB) with payment gateway integration in a 5-member agile team.",
      highlights: [
        "Integration testing reduced operational errors by 40%.",
        "Accelerated sprint delivery and cut bug resolution by 20% through proactive code reviews, sprint planning, and rigorous Jest-based testing workflows.",
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Payment Gateways", "Jest Testing", "Agile"],
      order: 4,
      isVisible: true,
    },
  ],

  publications: [
    {
      title: "HireMate: An AI-Powered Local Job Finder for Daily Workers",
      authors: ["Preeti Chikkali"],
      journal: "International Research Journal of Modernization in Engineering Technology and Science (IRJMETS)",
      year: "2026",
      doi: "e-ISSN: 2582-5208",
      url: "https://hiremate-frontend-olive.vercel.app/",
      abstract:
        "Chikkali, P. (2026). HireMate: An AI-Powered Local Job Finder for Daily Workers. IRJMETS, Vol. 08, Issue 05, May 2026. e-ISSN: 2582-5208. Impact Factor: 8.187.",
      citations: 0,
      order: 1,
      isVisible: true,
    },
  ],

  certifications: [
    {
      name: "AI Fundamentals",
      issuer: "Accenture / NASSCOM",
      issueDate: "Dec 2025",
      credentialUrl: "",
      order: 1,
      isVisible: true,
    },
    {
      name: "Generative AI Fluency",
      issuer: "FutureSkills Prime / NASSCOM",
      issueDate: "Dec 2025",
      credentialUrl: "",
      order: 2,
      isVisible: true,
    },
    {
      name: "Contentstack for Developers",
      issuer: "TechSurf",
      issueDate: "2024",
      credentialUrl: "",
      order: 3,
      isVisible: true,
    },
    {
      name: "Sunhacks 2025 Hackathon | YSM State-Level Tech Quiz",
      issuer: "Sandip University",
      issueDate: "Jan 2025",
      credentialUrl: "",
      order: 4,
      isVisible: true,
    },
  ],

  siteSettings: {
    siteTitle: "Preeti Chikkali | Full-Stack Developer & Software Engineer",
    metaDescription:
      "Software developer building reliable, fast web applications with Node.js, Express, MongoDB, Next.js, and TypeScript.",
    metaKeywords: [
      "Preeti Chikkali",
      "Full-Stack Developer",
      "Software Developer",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Sandip University",
      "HireMate",
      "PANELVERSE",
    ],
    ogTitle: "Preeti Chikkali — Developer Portfolio",
    ogDescription:
      "Full-Stack software developer crafting high-performance digital systems, REST APIs, and interactive web experiences.",
    ogImage: "/og-image.jpg",
    canonicalUrl: "https://preetichikkali.dev",
    contactEmail: "chikkalipreeti08@gmail.com",
    resumeUrl: "/preeti-chikkali-resume.pdf",
    socialLinks: {
      github: "https://github.com/08preeti",
      linkedin: "https://linkedin.com/in/preeti-chikkali",
    },
  },

  themeSettings: {
    colors: {
      primary: "#FFDA79",
      secondary: "#FF7185",
      accent: "#8D8BFF",
      paper: "#F4F0E8",
      ink: "#171827",
    },
    typography: {
      headingFont: "Bangers, cursive",
      bodyFont: "Space Grotesk, sans-serif",
      fontSizeScale: "normal",
    },
    decorations: {
      patternIntensity: 18,
      borderWidth: "3px",
      borderRadius: "8px",
      shadowStyle: "hard-offset",
    },
    layout: {
      sectionSpacing: "normal",
      containerMaxWidth: "1280px",
    },
  },
};
