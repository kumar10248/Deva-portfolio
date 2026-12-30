import { experience } from "@/constants/profile";
import { Section } from "./Section";

/** Renders nothing until confirmed entries are added in constants/profile.ts. */
export const ExperienceTimeline = () => {
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title="Professional experience">
      <ol className="space-y-12">
        {experience.map((item) => {
          const details = [...(item.responsibilities ?? []), ...(item.contributions ?? [])];
          return (
          <li key={`${item.company}-${item.duration}`}>
            <p className="text-sm text-muted">{item.duration}</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{item.designation}</h3>
            <p className="mt-1">
              {item.companyUrl ? (
                <a href={item.companyUrl} className="text-link">
                  {item.company}
                </a>
              ) : (
                item.company
              )}
            </p>
            {details.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-border">
                {details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </li>
          );
        })}
      </ol>
    </Section>
  );
};
