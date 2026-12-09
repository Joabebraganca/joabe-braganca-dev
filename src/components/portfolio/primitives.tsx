import type { ReactNode } from "react";

/**
 * Scroll-driven fade + rise, pure CSS. Content is visible by default and only
 * animates where the browser supports scroll timelines and motion is allowed.
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return <div className={`reveal ${className ?? ""}`}>{children}</div>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : undefined}>
      <div
        className={
          align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
        }
      >
        <span className="chip">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--brand)" }}
          />
          {eyebrow}
        </span>
        <h2 className="mt-5 text-3xl leading-[1.12] md:text-[2.75rem]">{title}</h2>
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">{children}</div>
    </section>
  );
}
