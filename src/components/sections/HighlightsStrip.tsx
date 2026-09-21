import { highlights } from "@/data/site";

/** Thin band of practical facts, split by hairline dividers. */
const HighlightsStrip = () => (
  <section className="border-y border-border bg-card py-10">
    <div className="wrap">
      <ul className="grid gap-y-6 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-border">
        {highlights.map((item) => (
          <li
            key={item}
            className="px-4 text-center font-serif text-[15px] text-olive/80"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HighlightsStrip;
