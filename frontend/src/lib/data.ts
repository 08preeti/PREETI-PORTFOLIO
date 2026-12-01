/**
 * Canonical Verified Resume Data for Preeti Chikkali
 * Frontend fallback & type definitions
 */

export interface ProjectItem {
  id: string;
  chapter: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  role: string;
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  thumbnailUrl?: string;
  accentColor: string;
}

export interface ExperienceItem {
  arc: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  achievements: string[];
  technologies: string[];
  imageUrl?: string;
}

export interface PublicationItem {
  number: string;
  year: string;
  title: string;
  venue: string;
  abstract: string;
  doi?: string;
  url?: string;
  tags: string[];
  imageUrl?: string;
}

export interface SkillCategory {
  title: string;
  badge: string;
  accent: string;
  skills: { name: string; level: number; note: string }[];
}

export const portfolioData = {
  profile: {
    name: 'Preeti Chikkali',
    title: 'Full-Stack Developer',
    roleTag: 'Software Developer & Core CS Engineer',
    headline: 'Building Digital Experiences, One Line at a Time.',
    subheading:
      'Software developer who enjoys building the frontend and backend side of web apps: REST APIs, login and authentication, and databases.',
    location: 'Nashik, India',
    status: 'Available for Software Engineering Roles & Select Contracts',
    resumeUrl: '/preeti-chikkali-resume.pdf',
    stats: [
      { label: 'B.Tech CGPA', value: '8.46' },
      { label: 'Published Paper', value: 'IRJMETS' },
      { label: 'Internships', value: '4' },
      { label: 'Production Projects', value: '6' },
    ],
    socials: {
      github: 'https://github.com/08preeti',
      linkedin: 'https://linkedin.com/in/preeti-chikkali',
      email: 'chikkalipreeti08@gmail.com',
      phone: '+91 9309745225',
    },
  },

  originStory: {
    act1: {
      number: 'ACT I',
      title: 'Foundational Awakening',
      subtitle: 'Sandip University CSE',
      content:
        'Discovered a deep passion for computing fundamentals, algorithms, and web architectures at Sandip University. Cultivated rigorous core engineering principles with an 8.46 CGPA.',
      sticker: 'THE SPARK',
    },
    act2: {
      number: 'ACT II',
      title: 'Full-Stack Crucible',
      subtitle: 'Hands-on Production Systems',
      content:
        'Transitioned from theoretical computation to building high-velocity production systems across 4 competitive internships: designing REST APIs, scalable MongoDB backends, and responsive React/Next.js interfaces.',
      sticker: 'LEVEL UP',
    },
    act3: {
      number: 'ACT III',
      title: 'Architecting Future Frontiers',
      subtitle: 'AI & Production Platforms',
      content:
        'Published research on intelligent job recommendation systems (HireMate in IRJMETS) while engineering robust commercial platforms like Kalycor and NB Business Solutions.',
      sticker: 'HORIZON',
    },
  },

  skills: [
    {
      title: 'Languages',
      badge: 'CORE SYNTAX',
      accent: 'bg-comic-yellow',
      skills: [
        { name: 'JavaScript (ES6+)', level: 90, note: 'Core web runtime' },
        { name: 'TypeScript', level: 85, note: 'Strict type safety' },
        { name: 'Python', level: 80, note: 'Backend scripting' },
        { name: 'SQL', level: 85, note: 'Relational queries' },
      ],
    },
    {
      title: 'Frontend Ecosystem',
      badge: 'CLIENT SIDE',
      accent: 'bg-comic-coral text-white',
      skills: [
        { name: 'React.js', level: 90, note: 'Component architecture' },
        { name: 'Next.js', level: 88, note: 'App Router & SSR' },
        { name: 'Tailwind CSS', level: 90, note: 'Modern styling' },
        { name: 'GSAP & Framer Motion', level: 85, note: 'Spring & timeline motion' },
      ],
    },
    {
      title: 'Backend & APIs',
      badge: 'SERVER ARCHITECTURE',
      accent: 'bg-comic-violet text-white',
      skills: [
        { name: 'Node.js & Express.js', level: 90, note: 'REST APIs & middleware' },
        { name: 'Microservices', level: 80, note: 'Scalable services' },
        { name: 'JWT & OAuth 2.0', level: 88, note: 'Authentication & sessions' },
        { name: 'Flask & Django', level: 78, note: 'Python web backends' },
      ],
    },
    {
      title: 'Databases & Cloud',
      badge: 'PERSISTENCE & DEVOPS',
      accent: 'bg-comic-mint',
      skills: [
        { name: 'MongoDB', level: 90, note: 'NoSQL document modeling' },
        { name: 'MySQL & PostgreSQL', level: 85, note: 'Relational databases' },
        { name: 'AWS (EC2, S3)', level: 80, note: 'Cloud compute & storage' },
        { name: 'Docker & GitHub Actions', level: 85, note: 'CI/CD workflows' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'hiremate',
      chapter: '01',
      title: 'AI-Powered Local Job Finder (HireMate)',
      tagline: 'Geospatial matching engine connecting 1,000+ daily wage workers in real time.',
      description:
        'Architected scalable microservices backend (Node.js, Express.js, MongoDB, MySQL) with geospatial algorithms for real-time matching of 1,000+ workers. Deployed on Vercel/Render with 95% Jest test coverage on an AI-driven NLP recommendation engine.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Jest', 'Geospatial Algorithms'],
      role: 'Lead Architect & Full-Stack Developer',
      highlights: [
        'Geospatial matching algorithms for real-time worker-to-job pairing',
        '95% Jest test coverage across recommendation engine',
        'Microservices backend deployed with CI/CD on Vercel/Render',
      ],
      githubUrl: 'https://github.com/08preeti',
      liveUrl: 'https://hiremate-frontend-olive.vercel.app/',
      accentColor: 'bg-comic-yellow',
    },
    {
      id: 'kalycor',
      chapter: '02',
      title: 'Kalycor – Workforce Solutions Platform',
      tagline: 'Corporate talent & workforce recruitment website across 25+ pages.',
      description:
        'Built a recruitment company website in Next.js and React with pages for services, industries, job search, and resume submission. Fully responsive layout with clear navigation and optimized SEO tags across 25+ pages.',
      technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'SEO Optimization'],
      role: 'Next.js Frontend Engineer',
      highlights: [
        'Responsive layout and SEO meta tags across 25+ pages',
        'Linked to four sister-business sites with integrated job discovery',
        'Deployed with automated edge caching on Vercel',
      ],
      githubUrl: '',
      liveUrl: 'https://kalycor-app.vercel.app',
      accentColor: 'bg-comic-coral text-white',
    },
    {
      id: 'nbbs',
      chapter: '03',
      title: 'NB Business Solutions (NBBS)',
      tagline: 'Consulting portal featuring case studies, testimonials, and blog CMS.',
      description:
        'Built a responsive consulting website in Next.js that serves small businesses. Added a blog, case studies, FAQs, testimonials, and a contact form, with SEO tags and links to the firm’s three product sites.',
      technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'SEO', 'Vercel'],
      role: 'Full-Stack Engineer',
      highlights: [
        'Integrated blog, case studies, testimonials, and interactive contact form',
        'Structured metadata and cross-site links for firm products',
      ],
      githubUrl: '',
      liveUrl: 'https://nbbs-app.vercel.app',
      accentColor: 'bg-comic-violet text-white',
    },
    {
      id: 'nerdtech',
      chapter: '04',
      title: 'NerdTech – Company Website',
      tagline: 'Software company website backed by a customized Django CMS.',
      description:
        'Designed and built the company website with a Django backend that manages portfolio, clients, team, and blog content. Added a contact flow and SEO tags to help visitors find and reach the team.',
      technologies: ['Django', 'Python', 'JavaScript', 'HTML5', 'CSS3', 'SEO'],
      role: 'Software Developer',
      highlights: [
        'Django backend managing client portfolios, team records, and content',
        'Interactive contact dispatch flow and search-engine discoverability',
      ],
      githubUrl: '',
      liveUrl: 'https://nerdtech.in',
      accentColor: 'bg-comic-yellow',
    },
    {
      id: 'gympro',
      chapter: '05',
      title: 'Gym Management System (GymPro)',
      tagline: 'MERN fitness platform with role-based auth, digital billing, and workout tracking.',
      description:
        'Full-stack platform (React.js, Node.js, Express.js, MongoDB) with role-based auth, digital billing, workout tracking, e-commerce cart; 20+ REST API endpoints deployed on Vercel/Render via CI/CD.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'CI/CD'],
      role: 'Full-Stack Developer',
      highlights: [
        'Role-based access control with secure digital billing and e-commerce cart',
        '20+ REST API endpoints deployed on Render/Vercel',
      ],
      githubUrl: 'https://github.com/08preeti',
      liveUrl: 'https://gym-management-system-taupe.vercel.app',
      accentColor: 'bg-comic-mint',
    },
    {
      id: 'b-app',
      chapter: '06',
      title: 'B-App – Smart Bill & Expense Tracker',
      tagline: 'MERN expense-tracking platform featuring Tesseract.js OCR bill ingestion.',
      description:
        'Developed a full-stack MERN expense-tracking application with JWT/OTP authentication, RESTful APIs, and bill, budget, and category management. Built responsive React.js frontend modules and integrated OCR (Tesseract.js) for automatic bill data extraction.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tesseract.js OCR', 'OTP Verification'],
      role: 'Backend & OCR Developer (Team of 4)',
      highlights: [
        'Integrated Tesseract.js OCR for automatic bill data extraction',
        'Secure JWT authentication with OTP verification',
      ],
      githubUrl: 'https://github.com/08preeti',
      liveUrl: '',
      accentColor: 'bg-comic-coral text-white',
    },
  ] as ProjectItem[],

  experience: [
    {
      arc: 'ARC 01',
      period: 'Feb 2026 – Present',
      role: 'Web Development',
      company: 'NerdTech Softwares LLC',
      location: 'Nashik, India',
      summary:
        'Contributing to web application development as part of a software engineering team.',
      achievements: [
        'Contributing to web application development as part of a software engineering team.',
        'Working across application components while following team development, debugging, and code quality practices.',
      ],
      technologies: ['JavaScript', 'Python', 'Web Development', 'Debugging', 'Code Quality'],
    },
    {
      arc: 'ARC 02',
      period: 'May 2026 – Aug 2026',
      role: 'Full-Stack Software Development Intern',
      company: 'Denk Fabrik Tech Solutions',
      location: 'Nashik, India',
      summary:
        'Developed backend functionality for B-App (BillWise), a MERN-based expense management application.',
      achievements: [
        'Designed and integrated REST APIs for expense, bill, budget, and category management using Node.js, Express.js, and MongoDB.',
        'Implemented JWT authentication and OTP verification for secure user access.',
        'Integrated Tesseract.js OCR to extract information from bills and reduce manual data entry.',
        'Worked with a 4-member Agile team using Git and GitHub for version control and collaboration.',
      ],
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Tesseract.js OCR', 'JWT', 'Git'],
    },
    {
      arc: 'ARC 03',
      period: 'Dec 2025 – Mar 2026',
      role: 'Full-Stack Software Development Engineer Intern',
      company: 'Unified Mentor Pvt. Ltd.',
      location: 'Remote / India',
      summary:
        'Developed 10+ RESTful APIs using Node.js, Express.js, JWT/OAuth 2.0, and contributed to scalable applications.',
      achievements: [
        'Developed 10+ RESTful APIs using Node.js, Express.js, JWT/OAuth 2.0 with React.js and MongoDB.',
        'Improved development efficiency through Agile sprints, CI/CD with GitHub Actions, code reviews, and clean coding practices.',
      ],
      technologies: ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'OAuth 2.0', 'GitHub Actions'],
    },
    {
      arc: 'ARC 04',
      period: 'Feb 2024 – May 2024',
      role: 'Full-Stack Developer Intern',
      company: 'Edustation',
      location: 'Remote / India',
      summary:
        'Delivered a full-stack e-commerce dashboard with payment gateway integration in a 5-member agile team.',
      achievements: [
        'Integration testing reduced operational errors by 40% across payment and checkout flows.',
        'Accelerated sprint delivery and cut bug resolution by 20% through code reviews and Jest testing workflows.',
      ],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Payment Gateways', 'Jest Testing', 'Agile'],
    },
  ] as ExperienceItem[],

  publications: [
    {
      number: '#01',
      year: '2026',
      title: 'HireMate: An AI-Powered Local Job Finder for Daily Workers',
      venue: 'International Research Journal of Modernization in Engineering Technology and Science (IRJMETS), Vol. 08, Issue 05, May 2026',
      abstract:
        'Chikkali, P. (2026). HireMate: An AI-Powered Local Job Finder for Daily Workers. IRJMETS, Vol. 08, Issue 05, May 2026. e-ISSN: 2582-5208. Impact Factor: 8.187.',
      doi: 'e-ISSN: 2582-5208',
      tags: ['Geospatial Matching', 'NLP Recommendation', 'Daily Workers', 'Microservices'],
    },
  ] as PublicationItem[],
};
