import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import { experiences, images } from "@/data/site";

const Experiences = () => (
  <>
    <PageHero
      crumb="Experiences"
      title="What to see while you are here"
      text="Anuradhapura rewards an early start. These are the places we send guests to first."
      image={images.villa2}
    />

    <section className="bg-background py-20 sm:py-24">
      <div className="wrap space-y-16">
        {experiences.map((item, index) => (
          <article
            key={item.title}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              /* Alternate the photo between left and right on wide screens */
              className={`h-[300px] w-full object-cover lg:h-[360px] ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            />
            <div>
              <p className="flex items-center gap-2 text-xs text-moss">
                <MapPin className="h-3.5 w-3.5" />
                {item.distance}
              </p>
              <h2 className="mt-3 font-serif text-2xl text-olive sm:text-3xl">
                {item.title}
              </h2>
              <span className="rule mt-4" />
              <p className="measure mt-5 text-[15px] leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-beige py-16 text-center">
      <div className="wrap">
        <h2 className="font-serif text-2xl text-olive sm:text-3xl">
          We can arrange the tuk-tuk
        </h2>
        <p className="measure mx-auto mt-4 text-[15px] text-olive/70">
          Half-day and full-day sightseeing with drivers we know and trust.
        </p>
        <Link
          to="/contact"
          className="mt-7 inline-block rounded-sm bg-moss px-7 py-3.5 text-sm text-cream transition-colors hover:bg-moss-light"
        >
          Plan your day
        </Link>
      </div>
    </section>
  </>
);

export default Experiences;
