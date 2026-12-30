import type { Navlink } from "@/types/navlink";
import { profile } from "./profile";

export const primaryLinks: Navlink[] = [
  { href: profile.github, label: "GitHub" },
  { href: profile.linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

export const otherSocials: Navlink[] = [
  { href: "https://twitter.com/kumarDe10248", label: "Twitter" },
  { href: "https://youtube.com/@DesiCyberLab", label: "YouTube" },
  { href: "https://instagram.com/kumardevashish48", label: "Instagram" },
  {
    href: "https://www.facebook.com/profile.php?id=100082058446228",
    label: "Facebook",
  },
];
