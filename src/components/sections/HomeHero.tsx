import { Link } from "react-router-dom";
import { images, site } from "@/data/site";

const HomeHero = () => (
  <section className="relative isolate">
    <img
      src={images.villa}
      alt="SeeNaaLee Villa seen from the front garden"
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    {/* Darker on the left so the headline stays readable */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/25" />

    <div className="wrap hero-fit flex items-center py-20">
      <div className="max-w-2xl animate-rise">
        <h1 className="font-serif text-[2.6rem] leading-[1.1] text-cream sm:text-6xl">
          A quiet stay in the
          <br />
          sacred city,
          <br />
          naturally.
        </h1>

        <p className="measure mt-7 text-[15px] leading-relaxed text-cream/80">
          {site.name} is a family-run guest villa in Anuradhapura. Nine simple rooms,
          paddy fields on the doorstep, and the ancient city a short tuk-tuk ride away.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            to="/rooms"
            className="rounded-sm bg-moss px-7 py-3.5 text-sm text-cream transition-colors hover:bg-moss-light"
          >
            See our rooms
          </Link>
          <Link
            to="/contact"
            className="rounded-sm border border-cream/50 px-7 py-3.5 text-sm text-cream transition-colors hover:bg-cream hover:text-olive"
          >
            Check availability
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default HomeHero;