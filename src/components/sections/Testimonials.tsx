import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";

/** Dark green band with three guest reviews. */
const Testimonials = () => (
  <section className="bg-ink py-20 sm:py-24">
    <div className="wrap">
      <h2 className="text-center font-serif text-3xl text-cream sm:text-4xl">
        What our guests say
      </h2>

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure key={item.name} className="flex flex-col">
            <Quote className="h-7 w-7 text-sage/50" aria-hidden="true" />
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-cream/85">
              {item.quote}
            </blockquote>
            <figcaption className="mt-5 border-t border-cream/15 pt-4">
              <span className="block text-sm text-cream">{item.name}</span>
              <span className="block text-xs text-cream/55">{item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
