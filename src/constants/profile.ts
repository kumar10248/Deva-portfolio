import type {
  Achievement,
  Education,
  Experience,
  SkillGroup,
} from "@/types/profile";

export const siteUrl = "https://www.kumardevashish.in";

export const profile = {
  name: "Kumar Devashish",
  role: "Software Engineer — Backend & DevOps",
  location: "Bengaluru, India",
  email: "kumardevashish000@gmail.com",
  github: "https://github.com/kumar10248",
  linkedin: "https://linkedin.com/in/kumar-devashishh",
  resumePdf: "/Devashish_Resume.pdf",
  summary:
    "I build backend systems, real-time applications and SaaS products, and I run the infrastructure they are deployed on.",
  metaDescription:
    "Kumar Devashish is a software engineer in Bengaluru specialising in backend engineering and DevOps: APIs, real-time systems, Docker deployments and Karyoflow, a SaaS product.",
} as const;

/** The short summary under the home page introduction. */
export const focusAreas = [
  {
    title: "Backend engineering",
    body: "REST APIs, real-time features and data models with Node.js, Express.js, Java, MongoDB and PostgreSQL.",
  },
  {
    title: "DevOps",
    body: "Docker deployments on Linux with self-hosted Coolify, Nginx as a reverse proxy, preview testing and monitoring.",
  },
];

/**
 * Professional experience, newest first.
 *
 * The section is not rendered while this list is empty. Responsibilities and
 * contributions are optional, so leave them out until they are confirmed.
 */
export const experience: Experience[] = [
  {
    designation: "DevOps Engineer",
    company: "Grozyn",
    duration: "July 2026 – Present",
    responsibilities: [
      "Deploy and manage applications on a self-hosted Coolify platform.",
      "Test each release on a preview branch, deploy it to production, then monitor the running application.",
      "Develop Java backend applications and REST APIs backed by relational databases.",
    ],
  },
  {
    designation: "Full Stack Developer Intern",
    company: "The Trusted Prop",
    duration: "April – August 2025",
    responsibilities: [
      "Developed web application features with Next.js and Node.js in a cross-functional Agile team.",
      "Built REST APIs and integrated third-party services.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Java", "REST APIs", "Socket.IO"],
    note: "The API and real-time layer behind Karyoflow and CollabBoard. Java is part of my current role.",
  },
  {
    title: "DevOps",
    skills: ["Linux", "Docker", "Coolify", "Nginx", "GitHub Actions"],
    note: "I deploy and manage my applications with self-hosted Coolify, use Nginx as a reverse proxy in front of Docker-based deployments, and run Karyoflow’s tests and builds in GitHub Actions.",
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL"],
    note: "MongoDB is my main database. PostgreSQL is hands-on project experience, including the event history in Self-Healing Infrastructure.",
  },
  {
    title: "Frontend",
    skills: ["TypeScript", "JavaScript", "React", "Next.js"],
    note: "Used for the product interfaces on this site.",
  },
];

export const additionalSkills = [
  "Bash",
  "SQL",
  "AWS (EC2, S3)",
  "Jenkins",
  "Prometheus",
  "Grafana",
  "Git",
  "Postman",
];

export const achievements: Achievement[] = [
  {
    result: "IEEE paper",
    title: "FlashShare: Delivery of Secure and Storage-Free Web Content",
    organisation: "Co-author, IEEE ICCCA 2025",
    href: "https://ieeexplore.ieee.org/document/11325233",
  },
  {
    result: "4th place",
    title: "Hack It Out, Technex 2025",
    organisation: "Team hackathon, IIT-BHU",
  },
  {
    result: "Rank 4",
    title: "Aptitude Wizard 2024",
    organisation: "Chandigarh University",
  },
  {
    result: "Elite, 86%",
    title: "Foundation of Cloud IoT Edge ML",
    organisation: "NPTEL certification, IIT Kanpur, 2025",
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Chandigarh University, India",
    period: "2022 – 2026",
    grade: "CGPA 7.90/10",
  },
  {
    degree: "Intermediate (12th), BSEB",
    institution: "KST College",
    period: "2018 – 2020",
    grade: "71.20%",
  },
  {
    degree: "Matriculation (10th), BSEB",
    institution: "Kishan High School",
    period: "2018",
    grade: "65.80%",
  },
];

export const languages = [
  { name: "English", level: "Professional proficiency" },
  { name: "Hindi", level: "Native" },
];
