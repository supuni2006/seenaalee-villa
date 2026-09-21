type Props = {
  title: string;
  text?: string;
  /** Centre the heading instead of aligning it left. */
  centered?: boolean;
  /** Use on dark green bands so the text stays readable. */
  tone?: "dark" | "light";
  className?: string;
};

/** Section title with an optional supporting line, used across the site. */
const SectionHeading = ({
  title,
  text,
  centered = false,
  tone = "dark",
  className = "",
}: Props) => (
  <div className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
    <h2
      className={`font-serif text-3xl leading-tight sm:text-4xl ${
        tone === "dark" ? "text-olive" : "text-cream"
      }`}
    >
      {title}
    </h2>
    <span className={`rule mt-5 ${centered ? "mx-auto" : ""}`} />
    {text && (
      <p
        className={`measure mt-5 text-[15px] leading-relaxed ${
          centered ? "mx-auto" : ""
        } ${tone === "dark" ? "text-muted-foreground" : "text-cream/70"}`}
      >
        {text}
      </p>
    )}
  </div>
);

export default SectionHeading;
