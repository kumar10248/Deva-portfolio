export type Experience = {
  designation: string;
  company: string;
  /** Human-readable range, e.g. "Jan 2026 – Present". */
  duration: string;
  /** Leave out until confirmed. */
  responsibilities?: string[];
  contributions?: string[];
  companyUrl?: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
  /** Where the skills have been used. Keep to what can be backed up. */
  note?: string;
};

export type Achievement = {
  result: string;
  title: string;
  organisation: string;
  href?: string;
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
  grade: string;
};
