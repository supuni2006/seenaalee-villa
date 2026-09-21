import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { gallery, images } from "@/data/site";

const Gallery = () => (
  <>
    <PageHero
      crumb="Gallery"
      title="A look around the villa"
      text="The house, the rooms and the view from the gate — no filters, no borrowed photos."
      image={images.villa}
    />

    <section className="bg-background py-20 sm:py-24">
      <div className="wrap">
        <div className="grid gap-6 sm:grid-cols-2">
          {gallery.map((photo, index) => (
            <figure
              key={photo.caption}
              /* The first photo spans both columns so the grid feels less uniform */
              className={`group overflow-hidden border border-border bg-card ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                  index === 0 ? "h-[300px] sm:h-[440px]" : "h-[280px]"
                }`}
              />
              <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          Want to see a particular room before you decide?{" "}
          <Link to="/contact" className="text-moss underline-offset-4 hover:underline">
            Ask us and we will send photos
          </Link>
          .
        </p>
      </div>
    </section>
  </>
);

export default Gallery;
