import { experience } from "@/constants/profile";
import { Section } from "./Section";

/** Renders nothing until confirmed entries are added in constants/profile.ts. */
export const ExperienceTimeline = () => {
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title="Professional experience">
      <ol className="space-y-8">
        {experience.map((item) => {
          const details = [...(item.responsibilities ?? []), ...(item.contributions ?? [])];
          return (
            <li
              key={`${item.company}-${item.duration}`}
              className="border-t border-border pt-8 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight">{item.designation}</h3>
                <p className="text-sm text-muted">{item.duration}</p>
              </div>
              <p className="mt-0.5 font-medium text-accent">
                {item.companyUrl ? (
                  <a href={item.companyUrl} className="text-link">
                    {item.company}
                  </a>
                ) : (
                  item.company
                )}
              </p>
              {details.length > 0 && (
                <ul className="bullets mt-3 space-y-1.5 leading-relaxed text-muted">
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
