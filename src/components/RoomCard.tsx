import { Link } from "react-router-dom";
import { Check, Snowflake, Users } from "lucide-react";
import type { Room } from "@/data/site";

/** Full room card used on the Rooms page. */
const RoomCard = ({ room }: { room: Room }) => (
  <article className="group flex flex-col overflow-hidden border border-border bg-card">
    <div className="relative overflow-hidden">
      <img
        src={room.image}
        alt={room.name}
        loading="lazy"
        className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {room.ac && (
        <span className="absolute right-3 top-3 flex items-center gap-1.5 bg-cream/90 px-2.5 py-1 text-xs text-olive">
          <Snowflake className="h-3.5 w-3.5" />
          Air conditioned
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-xl text-olive">{room.name}</h3>
        <p className="shrink-0 text-right">
          <span className="font-serif text-xl text-moss">
            Rs.&nbsp;{room.price.toLocaleString("en-LK")}
          </span>
          <span className="block text-xs text-muted-foreground">per night</span>
        </p>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{room.blurb}</p>

      <p className="mt-4 flex items-center gap-2 text-sm text-olive">
        <Users className="h-4 w-4 text-moss" />
        Sleeps up to {room.guests}
      </p>

      <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
        {room.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 shrink-0 text-moss" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        to={`/contact?room=${encodeURIComponent(room.name)}`}
        className="mt-6 inline-block rounded-sm bg-moss px-5 py-2.5 text-center text-sm text-cream transition-colors hover:bg-moss-light"
      >
        Ask about this room
      </Link>
    </div>
  </article>
);

export default RoomCard;
