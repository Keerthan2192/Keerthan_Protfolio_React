import { getExperienceStats } from "@/lib/experience";

export const siteData = {
  profile: {
    name: "Divyakeerthan",
    firstName: "Divyakeerthan",
    title: "Full Stack Developer",
    subtitle:
      "Full stack developer experienced in React, React Native, Node.js, Express, MySQL, and RESTful APIs with a strong eye for responsive UI and performance.",
    tagline: "Hi, I’m Keerthan",
    about:
      "I build polished web and mobile experiences that stay fast, readable, and practical. My work sits at the intersection of responsive frontend systems, reliable backend services, and thoughtful product detail.",
    longBio:
      "Currently based in Bangalore, I work as a Full Stack Developer at Nuvolance Technologies where I contribute to financial and analytics products across web and mobile. I enjoy refining interface quality, improving data-heavy workflows, and turning product requirements into reusable systems that are easier to maintain over time.",
    location: "Bangalore, India",
    email: "keerthan9105@gmail.com",
    phone: "+91 6382589982",
    website: "https://keerthanz.com",
    github: "https://github.com/Keerthan2192",
    linkedin: "https://in.linkedin.com/in/keerthan2192",
    profileImage: "/profile-photo.jpeg",
    logo: "/logo.jpeg",
    experienceStartDate: "2024-09-09", // Start date for experience calculation
  },
  get stats() {
    const experience = getExperienceStats(this.profile.experienceStartDate);
    return [
      experience,
      { value: "4", label: "Featured projects" },
      { value: "10+", label: "Core tools in regular use" },
    ];
  },
  experience: [
    {
      role: "Full Stack Developer",
      company: "Nuvolance Technologies",
      location: "On-site - Bangalore, India",
      period: "June 2024 - Present",
      highlights: [
        "Contributed to Finplan, a financial mobile application, using React Native and Redux for the frontend with Node.js and MySQL powering backend services.",
        "Worked on Dhruva, a React and Material UI web application, building responsive components and improving interface consistency across screens.",
        "Developed performance-focused modules in the Finplan web application with debounced search and backend pagination for smoother data handling.",
      ],
    },
  ],
  education: [
    {
      degree: "Professional Training on Data Science",
      institution: "Cranes Varsity",
      location: "Remote - Bangalore",
      period: "Dec 2023 - May 2024",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Indra Ganesan College of Engineering",
      location: "Trichy, Tamil Nadu",
      period: "Aug 2020 - Jun 2024",
    },
  ],
  skillGroups: [
    {
      title: "Frontend Systems",
      level: 92,
      skills: [
        "React.js",
        "Next.js",
        "React Native",
        "Redux",
        "Material UI",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: "Backend Services",
      level: 88,
      skills: ["Node.js", "Express.js", "REST APIs", "MySQL", "MongoDB", "SQL"],
    },
    {
      title: "Workflow and Tooling",
      level: 82,
      skills: [
        "Git",
        "Postman",
        "Linux CLI",
        "AWS EC2",
        "AWS S3",
        "Jenkins",
        "CI/CD",
      ],
    },
    {
      title: "Data and Libraries",
      level: 78,
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "LangChain",
        "Excel",
        "Power BI",
        "WordPress",
      ],
    },
  ],
  projects: [
    {
      title: "RAG in Help Ticket",
      description:
        "Implemented a Retrieval-Augmented Generation (RAG) system to enhance help ticket resolution by providing context-aware responses.",
      techStack: ["Node.js", "Express.js", "LangChain.js","RAG", "MySQL"],
      image: "/projects/help.png",
      github: "#",
      live: "#",
    },
     {
      title: "MailMuse AI",
      description:
        "Built an AI-powered mail generation system using OpenRouter, React, Next.js, Tailwind CSS, and AWS to generate human-like emails and subjects from user input.",
      techStack: ["React", "Next.js", "Tailwind CSS", "AWS", "OpenRouter"],
      image: "/projects/mailmuse.png",
      github: "https://github.com/Keerthan2192/ai_mailer_client",
      live: "http://13.127.241.56:3000/",
    },
    {
      title: "Freedom Analytics",
      description:
        "A community-driven analytics platform where I contributed to frontend enhancements, API integrations, and performance optimizations.",
      techStack: ["React.js", "Redux", "Node.js", "Express.js", "Python", "MySQL"],
      image: "/projects/fa.png",
      github: "#",
      live: "#",
    },
    {
      title: "StockI",
      description:
        "A stock trading platform where I developed responsive modules, strengthened frontend consistency, and contributed to scalable full stack workflows.",
      techStack: ["React.js", "Redux", "Node.js", "Express.js", "Python", "MySQL"],
      image: "/projects/stocki.png",
      github: "#",
      live: "#",
    },
    {
      title: "Dhruva",
      description:
        "A stock analysis web application where I developed responsive modules, strengthened frontend consistency, and contributed to scalable full stack workflows.",
      techStack: ["React.js", "Material UI", "Node.js", "Express.js", "MySQL"],
      image: "/projects/dhruva.png",
      github: "#",
      live: "#",
    },
    {
      title: "FinPlan Web Application",
      description:
        "A performance-minded financial web app improved with redesigned calculators, debounced search, and backend pagination for faster data-heavy workflows.",
      techStack: [
        "React.js",
        "Node.js",
        "MySQL",
        "Debounced Search",
        "Backend Pagination",
      ],
      image: "/projects/finplan.png",
      github: "#",
      live: "#",
    },
    {
      title: "FinPlan Mobile App",
      description:
        "A financial mobile product built with reusable components, Redux-driven state management, and REST API integration for a smoother user experience.",
      techStack: ["React Native", "Redux", "Node.js", "Express.js", "MySQL"],
      image: "/projects/fapp.jpeg",
      github: "#",
      live: "#",
    },
    {
      title: "Shivoham Shiva Temple",
      description:
        "A temple management website built with WordPress and Elementor, featuring responsive design, multilingual support, and integrated booking forms.",
      techStack: ["WordPress", "Elementor", "PHP", "MySQL", "Multilingual"],
      image: "/projects/temple.png",
      github: "#",
      live: "#",
    },
    {
      title: "AiR Atman in Ravi",
      description:
        "A spiritual community website built with WordPress and Elementor, featuring responsive design, multilingual support, and integrated event management.",
      techStack: ["WordPress", "Elementor", "PHP", "MySQL", "Multilingual"],
      image: "/projects/air.png",
      github: "#",
      live: "#",
    },
    {
      title: "Object Detection App",
      description:
        "An assistive mobile application for visually impaired users using real-time object detection, optimized API communication, and voice feedback.",
      techStack: [
        "React Native",
        "Expo Speech",
        "Object Detection",
        "Mobile UX",
        "TensorFlow.js",
      ],
      image: "/projects/image.webp",
      github: "#",
      live: "#",
    },
  ],
} as const;

export type SiteData = typeof siteData;
