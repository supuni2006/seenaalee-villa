import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Room } from "@/data/site";

/** Small room card used on the home page grid. */
const RoomTeaser = ({ room }: { room: Room }) => (
  <Link
    to="/rooms"
    className="group block border border-border bg-card transition-colors hover:border-moss"
  >
    <div className="overflow-hidden">
      <img
        src={room.image}
        alt={room.name}
        loading="lazy"
        className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>

    <div className="flex items-center justify-between gap-4 px-4 py-4">
      <div className="min-w-0">
        <h3 className="truncate font-serif text-[17px] text-olive">{room.name}</h3>
        <p className="mt-1 truncate text-xs text-muted-foreground">{room.blurb}</p>
      </div>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-olive transition-colors group-hover:border-moss group-hover:bg-moss group-hover:text-cream">
        <ArrowRight className="h-4 w-4" />
      </span>
    </div>
  </Link>
);

export default RoomTeaser;
