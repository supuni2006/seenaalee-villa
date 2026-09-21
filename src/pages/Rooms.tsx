import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import RoomCard from "@/components/RoomCard";
import HighlightsStrip from "@/components/sections/HighlightsStrip";
import { images, rooms, site } from "@/data/site";

const Rooms = () => (
  <>
    <PageHero
      crumb="Rooms"
      title="Nine rooms, no surprises"
      text="Rates are per room, per night. Breakfast, lunch and dinner are available on request."
      image={images.roomAc}
    />

    <section className="bg-background py-20 sm:py-24">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </div>
    </section>

    <HighlightsStrip />

    {/* Good to know */}
<section className="bg-beige py-20 sm:py-24">
  <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
    <div>
      <h2 className="font-serif text-3xl text-olive sm:text-4xl">Good to know</h2>
      <span className="rule mt-5" />

      <ul className="mt-7 space-y-4 text-[15px] leading-relaxed text-olive/75">
        <li>
          <strong>Check-in:</strong> From {site.checkIn}.{" "}
          <strong>Check-out:</strong> By {site.checkOut}. If you are arriving by
          bus or train at an unusual hour, please let us know in advance and we
          will do our best to hold your room.
        </li>

        <li>
          <strong>Meals:</strong> Breakfast and traditional rice-and-curry
          dinners are prepared fresh to order. Please inform us at least one
          day in advance so we can prepare and purchase the necessary
          ingredients.
        </li>

        <li>
          <strong>Children:</strong> Children are warmly welcome at SeeNaaLee
          Villa.
        </li>

        <li>
          <strong>Payment:</strong> We accept cash and bank transfers. A
          deposit is required to confirm and hold your reservation.
        </li>
      </ul>
    </div>

    <div className="self-center">
      <img
        src={images.roomNonAc}
        alt="A fan room prepared for guests"
        loading="lazy"
        className="w-full object-cover"
      />
    </div>
  </div>
</section>

    <section className="bg-ink py-16 text-center">
      <div className="wrap">
        <h2 className="font-serif text-2xl text-cream sm:text-3xl">
          Not sure which room suits you?
        </h2>
        <p className="measure mx-auto mt-4 text-[15px] text-cream/70">
          Tell us how many of you are travelling and we will suggest the best fit.
        </p>
        <Link
          to="/contact"
          className="mt-7 inline-block rounded-sm bg-moss px-7 py-3.5 text-sm text-cream transition-colors hover:bg-moss-light"
        >
          Ask us
        </Link>
      </div>
    </section>
  </>
);

export default Rooms;
