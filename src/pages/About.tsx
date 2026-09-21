import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Icon from "@/components/Icon";
import Testimonials from "@/components/sections/Testimonials";
import { images, promises, site } from "@/data/site";

const About = () => (
  <>
    <PageHero
      crumb="About"
      title="A family home that opens its doors"
      text={site.tagline}
      image={images.villa2}
    />

    {/* Story */}
<section className="bg-background py-20 sm:py-24">
  <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
    <div>
      <SectionHeading title="Welcome to SeeNaaLee Villa" />

      <div className="measure mt-6 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
        <p>
          Nestled in the historic heart of Anuradhapura,{" "}
          <strong className="font-medium text-olive">
            SeeNaaLee Villa is our family’s first own villa
          </strong>
          , created with a simple vision — to offer guests a peaceful,
          comfortable, and memorable stay close to the city’s most sacred
          landmarks.
        </p>

        <p>
          Located just{" "}
          <strong className="font-medium text-olive">
            1 km from the iconic Ruwanwelisaya and Sri Maha Bodhi
          </strong>
          , SeeNaaLee Villa provides an ideal base for discovering the timeless
          beauty, culture, and spiritual heritage of Anuradhapura.
        </p>

        <p>
          Our villa combines{" "}
          <strong className="font-medium text-olive">
            comfort, thoughtful hospitality, and a welcoming atmosphere
          </strong>{" "}
          to make every stay special. From well-maintained rooms and modern
          comforts to warm personal service, we take care of the details so you
          can relax and enjoy your time in Anuradhapura.
        </p>

        <p>
          Whether you are visiting for a spiritual journey, exploring Sri
          Lanka’s ancient heritage, or simply looking for a peaceful escape,{" "}
          <strong className="font-medium text-olive">
            SeeNaaLee Villa welcomes you with the comfort of a private retreat
            and the warmth of a family home.
          </strong>
        </p>

        <p className="pt-2 font-serif text-lg text-olive">
          Stay close to history. Rest in comfort. Feel at home.
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-muted-foreground">Rooms</dt>
          <dd className="mt-1 font-serif text-2xl text-olive">9</dd>
        </div>

        <div>
          <dt className="text-xs text-muted-foreground">Check-in</dt>
          <dd className="mt-1 font-serif text-2xl text-olive">
            {site.checkIn}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-muted-foreground">Check-out</dt>
          <dd className="mt-1 font-serif text-2xl text-olive">
            {site.checkOut}
          </dd>
        </div>
      </dl>
    </div>

    <div className="lg:pt-10">
      <img
        src={images.roomAc}
        alt="Inside one of the air-conditioned rooms at SeeNaaLee Villa"
        loading="lazy"
        className="h-full max-h-[540px] w-full object-cover"
      />
    </div>
  </div>
</section>

    {/* Promises */}
    <section className="bg-beige py-20 sm:py-24">
      <div className="wrap">
        <SectionHeading
          title="What we care about"
          text="Four things we try to get right for every guest who stays with us."
        />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((item) => (
            <div key={item.title}>
              <Icon name={item.icon} className="h-6 w-6 text-moss" />
              <h3 className="mt-4 font-serif text-base text-olive">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-olive/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <Testimonials />

    {/* Closing call to action */}
    <section className="bg-background py-20 text-center sm:py-24">
      <div className="wrap">
        <h2 className="font-serif text-3xl text-olive sm:text-4xl">
          Come and see it for yourself
        </h2>
        <p className="measure mx-auto mt-5 text-[15px] leading-relaxed text-muted-foreground">
          Rooms fill up quickly around Poya days and school holidays, so it is worth
          asking early.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-sm bg-moss px-7 py-3.5 text-sm text-cream transition-colors hover:bg-moss-light"
        >
          Check availability
        </Link>
      </div>
    </section>
  </>
);

export default About;
