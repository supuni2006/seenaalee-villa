import { Link } from "react-router-dom";

type Props = {
  title: string;
  text?: string;
  image: string;
  /** Shown as a breadcrumb under the title, e.g. "Home / Rooms" */
  crumb: string;
};

/** The banner that sits at the top of every inner page. */
const PageHero = ({ title, text, image, crumb }: Props) => (
  <section className="relative isolate">
    <img
      src={image}
      alt=""
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-ink/70" />

    <div className="wrap py-20 sm:py-28">
      <p className="text-xs tracking-wide text-sage">
        <Link to="/" className="transition-colors hover:text-cream">
          Home
        </Link>
        <span className="px-2 text-cream/40">/</span>
        <span className="text-cream/70">{crumb}</span>
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.15] text-cream sm:text-5xl">
        {title}
      </h1>
      {text && (
        <p className="measure mt-5 text-[15px] leading-relaxed text-cream/75">{text}</p>
      )}
    </div>
  </section>
);

export default PageHero;
