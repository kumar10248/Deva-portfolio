import { achievements } from "@/constants/profile";

export const Achievements = () => (
  <ul>
    {achievements.map((item) => (
      <li
        key={item.title}
        className="border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-4 sm:gap-6"
      >
        <p className="font-medium text-accent">{item.result}</p>
        <div className="mt-1 sm:col-span-3 sm:mt-0">
          <p className="text-lg font-medium tracking-tight">
            {item.href ? (
              <a href={item.href} className="text-link">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </p>
          <p className="mt-0.5 text-muted">{item.organisation}</p>
        </div>
      </li>
    ))}
  </ul>
);
