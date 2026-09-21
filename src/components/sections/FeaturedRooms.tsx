import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import RoomTeaser from "@/components/RoomTeaser";
import { rooms } from "@/data/site";

const FeaturedRooms = () => (
  <section className="bg-background py-20 sm:py-24">
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-3xl text-olive sm:text-4xl">
          Rooms for every kind of traveller
        </h2>
        <Link
          to="/rooms"
          className="flex items-center gap-2 text-sm text-moss transition-colors hover:text-olive"
        >
          View all rooms
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {rooms.slice(0, 4).map((room) => (
          <RoomTeaser key={room.slug} room={room} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedRooms;
