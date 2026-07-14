import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-2xl ${className}`}
    >
      <Reveal>
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold-light">
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-4xl font-light leading-[1.05] text-cream sm:text-5xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
