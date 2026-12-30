import attendance from "public/images/attendance.png";
import calculator from "public/images/calculator.png";
import cloakshare from "public/images/cloakshare.png";
import cloakshare2 from "public/images/cloakshare-2.png";
import collabboard from "public/images/collabboard.png";
import jsApp from "public/images/js.png";
import karyoflow from "public/images/karyoflow.png";
import kataSweet from "public/images/kata-sweet.png";
import sweet1 from "public/images/kata-sweet-1.png";
import sweet2 from "public/images/kata-sweet-2.png";
import cuisineExplorer from "public/images/mealpic.png";
import propfirmspromo from "public/images/propfirmspromo.png";
import question from "public/images/ques.png";
import reviewai from "public/images/reviewai.png";
import selfHealing from "public/images/self_healing.png";
import trunkller from "public/images/trunkller.png";

import type { Product } from "@/types/products";
import * as caseStudies from "./caseStudies";

const github = (repo: string) => `https://github.com/kumar10248/${repo}`;

/** Slugs are public URLs. Do not change them. */
export const products: Product[] = [
  {
    slug: "team-task-manager",
    title: "Karyoflow",
    description:
      "A SaaS workspace for teams to manage projects, tasks, meetings and attendance, with real-time updates.",
    kind: "Product",
    period: "Launched December 2026",
    href: "https://karyoflow.com",
    thumbnail: karyoflow,
    images: [
      {
        src: karyoflow,
        alt: "Karyoflow home page with a preview of the task dashboard",
      },
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Docker", "Coolify"],
    featured: true,
    highlights: [
      "Task changes, assignments and notifications delivered over Socket.IO",
      "Kanban and calendar views with search, comments and attachments",
      "Runs in Docker on a VPS, deployed through self-hosted Coolify",
    ],
    overview: [
      "Karyoflow is a workspace for teams to plan and track their work. It combines projects, tasks, meetings and attendance, and updates in real time as people make changes.",
    ],
    caseStudy: caseStudies.karyoflow,
  },
  {
    slug: "propfirmspromo",
    title: "PropFirmsPromo",
    description:
      "A comparison platform where proprietary traders can evaluate firms, terms and current discount offers.",
    kind: "Client work",
    href: "https://propfirmspromo.com",
    thumbnail: propfirmspromo,
    images: [
      {
        src: propfirmspromo,
        alt: "PropFirmsPromo home page with firm search and a list of current offers",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Clerk"],
    featured: true,
    highlights: [
      "Side-by-side comparison of price, profit split, payouts and drawdown",
      "Search by firm, account size or price",
      "Sign-in and accounts through Clerk",
    ],
    overview: [
      "PropFirmsPromo helps proprietary traders compare evaluation challenges and find current discount codes across trading firms.",
    ],
    caseStudy: caseStudies.propfirmspromo,
  },
  {
    slug: "reviewai",
    title: "ReviewAI",
    description:
      "A code review tool that returns line-level comments, severity ratings and a corrected version to compare.",
    kind: "Personal project",
    period: "February – April 2026",
    href: "https://reviewai.kumardevashish.in",
    source: github("ai_code_reviewer"),
    thumbnail: reviewai,
    images: [
      {
        src: reviewai,
        alt: "ReviewAI home page with a code sample and an inline review marker",
      },
    ],
    stack: ["Next.js", "Monaco Editor", "Node.js", "Express.js", "MongoDB", "Groq API"],
    featured: true,
    highlights: [
      "Model output is parsed and normalised before it is stored",
      "Diff view between submitted and corrected code",
      "Per-user rate limits and expiring, revocable share links",
    ],
    overview: [
      "ReviewAI reviews pasted code and returns structured feedback: a summary, a score, comments tied to line numbers, and a corrected version shown as a diff.",
    ],
    caseStudy: caseStudies.reviewai,
  },
  {
    slug: "self-healing-infrastructure",
    title: "Self-Healing Infrastructure",
    description:
      "A monitoring agent and backend that detect failures on a Linux host and run controlled recovery actions.",
    kind: "Personal project",
    period: "December 2025 – March 2026",
    source: github("Self-Healing-Web-Infrastructure"),
    thumbnail: selfHealing,
    images: [
      {
        src: selfHealing,
        alt: "Self-Healing Infrastructure dashboard showing CPU, memory and disk usage and the status of nginx, ssh and docker",
      },
    ],
    stack: ["Linux", "Bash", "Node.js", "Express.js", "PostgreSQL", "React"],
    featured: true,
    highlights: [
      "Restarts failed services and relieves CPU, memory and disk pressure",
      "Cooldowns, retry limits and permitted commands keep automation in check",
      "Alerts and actions recorded in PostgreSQL",
    ],
    overview: [
      "A platform that watches a Linux host, recognises common failures and carries out the first recovery step without waiting for a person.",
    ],
    caseStudy: caseStudies.selfHealing,
  },
  {
    slug: "collabboard",
    title: "CollabBoard",
    description:
      "A real-time whiteboard with live cursors, version history and diagrams generated from text.",
    kind: "Personal project",
    href: "https://collabboard.kumardevashish.in",
    source: github("whiteboard-app"),
    thumbnail: collabboard,
    images: [
      {
        src: collabboard,
        alt: "CollabBoard home page with a sample diagram and a collaborator's cursor",
      },
    ],
    stack: ["Next.js", "Konva", "Node.js", "Socket.IO", "MongoDB", "Redis"],
    featured: true,
    highlights: [
      "In-memory boards with batched writes to MongoDB",
      "Storage redesigned after boards took minutes to open",
      "Diagram layout computed in code, not by the language model",
    ],
    overview: [
      "CollabBoard is a shared canvas where several people can draw, write and arrange shapes at the same time.",
    ],
    caseStudy: caseStudies.collabboard,
  },
  {
    slug: "cloakshare",
    title: "CloakShare",
    description:
      "Temporary text and file sharing with a retrieval code, automatic deletion and no sign-up.",
    kind: "Personal project",
    period: "July – October 2024",
    href: "https://cloakshare.kumardevashish.in",
    paper: "https://ieeexplore.ieee.org/document/11325233",
    thumbnail: cloakshare2,
    images: [
      { src: cloakshare2, alt: "CloakShare screen for sending and revealing shared text or files" },
      { src: cloakshare, alt: "Another view of the CloakShare interface" },
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Docker", "Google Drive API"],
    overview: [
      "CloakShare is a temporary clipboard for moving text or files between devices. Saving something returns a short code, and entering that code elsewhere retrieves it.",
      "Content is deleted automatically after it expires, and no account is needed. File storage uses the Google Drive API, and the application is containerised with Docker.",
      "I co-authored a related paper on temporary content sharing, “FlashShare: Delivery of Secure and Storage-Free Web Content”, published in the proceedings of IEEE ICCCA 2025.",
    ],
  },
  {
    slug: "trunkller",
    title: "Trunkller",
    description: "An AI-assisted generator for customisable website UI components.",
    kind: "Personal project",
    href: "https://trunkller.com",
    offline: true,
    thumbnail: trunkller,
    images: [{ src: trunkller, alt: "Trunkller home page introducing its UI component generator" }],
    stack: ["React", "TypeScript", "Tailwind CSS", "Razorpay"],
    overview: [
      "Trunkller generates React UI components that can then be adjusted through settings or further prompts.",
      "It includes user accounts with authentication and authorisation, and a Razorpay integration for paid features.",
    ],
  },
  {
    slug: "attendance",
    title: "Attendance System",
    description: "Digital attendance marking for a university programme, with search, filters and export.",
    kind: "Learning project",
    href: "https://cse.kumardevashish.in",
    source: github("attendance_system"),
    thumbnail: attendance,
    images: [{ src: attendance, alt: "Attendance System with student search and present and absent totals" }],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    overview: [
      "A web application that replaces paper attendance records. Authorised staff can add students, mark them present or absent and keep the records in one place.",
      "Records can be searched and filtered by section or group, and exported for reporting.",
    ],
  },
  {
    slug: "kata-sweet",
    title: "Sweet Shop",
    description: "Inventory management for a sweet shop, with stock tracking, pricing and purchases.",
    kind: "Learning project",
    href: "https://kata-sweet.kumardevashish.in",
    source: github("kata-sweet"),
    thumbnail: kataSweet,
    images: [
      { src: sweet1, alt: "Sweet Shop admin panel with inventory totals and search" },
      { src: sweet2, alt: "Another view of the Sweet Shop application" },
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    overview: [
      "A full-stack inventory application. The dashboard shows how many items are held, what is in or out of stock, and the total stock value.",
      "Items can be searched by name and filtered by category, stock status or price. An admin panel lets authorised users add products, change prices and update stock.",
    ],
  },
  {
    slug: "cuisine-explorer",
    title: "MealFlow",
    description: "A weekly mess menu for university hostel residents, showing the current and next meal.",
    kind: "Learning project",
    href: "https://frontendmeal.vercel.app",
    source: github("frontendmeal"),
    thumbnail: cuisineExplorer,
    images: [{ src: cuisineExplorer, alt: "MealFlow showing the hostel mess menu for the day" }],
    stack: ["React", "Tailwind CSS", "MongoDB"],
    overview: [
      "MealFlow publishes the hostel mess menu for the week. It highlights the meal coming up next and lets residents browse the menu by day.",
    ],
  },
  {
    slug: "nptel",
    title: "NPTEL Question Practice",
    description: "Timed question practice and notes for NPTEL courses, with score tracking.",
    kind: "Learning project",
    href: "https://fcwmc.vercel.app",
    source: github("FCWMC"),
    thumbnail: question,
    images: [{ src: question, alt: "NPTEL Question Practice home page with practice and notes options" }],
    stack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    overview: [
      "A practice tool for students preparing for NPTEL course exams. Questions are timed, scores are tracked, and course notes can be downloaded.",
    ],
  },
  {
    slug: "javascript-mastery",
    title: "JavaScript Mastery",
    description: "An interactive JavaScript course with short lessons, examples and quizzes.",
    kind: "Learning project",
    href: "https://jsquiz-peach.vercel.app",
    source: github("jsquiz"),
    thumbnail: jsApp,
    images: [{ src: jsApp, alt: "JavaScript Mastery home page with lesson and quiz options" }],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    overview: [
      "A learning site that combines short readings, code examples and practice quizzes. Learners can follow different paths, get immediate quiz feedback and track their progress.",
    ],
  },
  {
    slug: "sigma-calculator",
    title: "Sigma Calculator",
    description: "A scientific calculator with history, memory functions and degree and radian modes.",
    kind: "Learning project",
    href: "https://scientific-calculator-two-silk.vercel.app",
    source: github("scientific_calculator"),
    thumbnail: calculator,
    images: [{ src: calculator, alt: "Sigma Calculator with scientific function keys" }],
    stack: ["HTML", "CSS", "JavaScript"],
    overview: [
      "A browser-based scientific calculator covering trigonometry, logarithms, powers, roots and factorials. It keeps a history of calculations and supports the usual memory keys.",
    ],
  },
];

export const featuredProducts = products.filter((p) => p.featured);
export const otherProducts = products.filter((p) => !p.featured);
