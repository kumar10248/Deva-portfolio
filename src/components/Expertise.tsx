import { skillGroups } from "@/constants/profile";

export const Expertise = () => (
  <dl>
    {skillGroups.map((group) => (
      <div
        key={group.title}
        className="border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-4 sm:gap-6"
      >
        <dt className="text-muted">{group.title}</dt>
        <dd className="mt-1 sm:col-span-3 sm:mt-0">
          <p className="text-lg font-medium tracking-tight">{group.skills.join(", ")}</p>
          {group.note && <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">{group.note}</p>}
        </dd>
      </div>
    ))}
  </dl>
);
