import { ReactNode } from "react";
import clsx from "clsx";

export function SectionTitle({
  eyebrow,
  title,
  desc,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  desc?: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("max-w-2xl", className)}>
      {eyebrow ? (
        <div className="mb-3 text-sm text-sky-200/90">{eyebrow}</div>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
        {title}
      </h2>
      {desc ? (
        <p className="mt-3 leading-8 text-white/75">{desc}</p>
      ) : null}
    </div>
  );
}
