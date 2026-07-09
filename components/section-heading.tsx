import { Reveal } from "./animations";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-16 md:mb-20">
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-4">
        {label}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111] dark:text-[#fafaf8] mb-6 leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-[#6b7280] dark:text-[#9ca3af] max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
