import type {
  Achievement,
  Education,
  Experience,
  SkillGroup,
} from "@/types/profile";

export const siteUrl = "https://www.kumardevashish.in";

export const profile = {
  name: "Kumar Devashish",
  role: "Software Engineer — Backend & Full Stack",
  location: "Bengaluru, India",
  email: "kumardevashish000@gmail.com",
  github: "https://github.com/kumar10248",
  linkedin: "https://linkedin.com/in/kumar-devashishh",
  resumePdf: "/Devashish_Resume.pdf",
  summary:
    "I build backend systems, real-time applications and SaaS products, and I run the infrastructure they are deployed on.",
  metaDescription:
    "Kumar Devashish is a software engineer in Bengaluru working on backend systems, real-time applications, SaaS and infrastructure. Currently building Karyoflow.",
} as const;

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
      "Test each release manually on a preview branch before deploying it to production.",
      "Monitor the applications after release.",
      "Develop Java backend applications and REST APIs backed by relational databases.",
    ],
  },
  {
    designation: "Full Stack Developer Intern",
    company: "The Trusted Prop",
    duration: "April – August 2025",
    responsibilities: [
      "Developed web applications with Next.js and Node.js.",
      "Built REST APIs and integrated third-party services.",
      "Delivered new features with a cross-functional Agile team.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Java"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
    note: "The API and real-time layer behind Karyoflow and CollabBoard.",
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js"],
    note: "Used for every product interface on this site.",
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL"],
    note: "MongoDB is my main database. PostgreSQL is hands-on project experience, including the event history in Self-Healing Infrastructure.",
  },
  {
    title: "Infrastructure",
    skills: ["Linux", "Docker", "Nginx", "Coolify"],
    note: "I deploy and manage my applications with self-hosted Coolify. I use Nginx as a reverse proxy in front of Docker-based deployments.",
  },
];

export const additionalSkills = [
  "Bash",
  "SQL",
  "AWS (EC2, S3)",
  "GitHub Actions",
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
    result: "3rd place",
    title: "Hack It Out, Technex 2025",
    organisation: "IIT-BHU",
  },
  {
    result: "Rank 4",
    title: "Aptitude Wizard 2024",
    organisation: "Chandigarh University",
  },
  {
    result: "Scholarship",
    title: "Advanced Blockchain Scholarship",
    organisation: "Metacrafters",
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
