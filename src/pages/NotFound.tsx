import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="bg-background py-28 sm:py-36">
    <div className="wrap text-center">
      <p className="font-serif text-6xl text-moss">404</p>
      <h1 className="mt-4 font-serif text-3xl text-olive sm:text-4xl">
        That page is not here
      </h1>
      <p className="measure mx-auto mt-4 text-[15px] text-muted-foreground">
        The link may be old, or the page may have moved. Try the rooms page, or ask us
        directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-sm bg-moss px-7 py-3.5 text-sm text-cream transition-colors hover:bg-moss-light"
        >
          Back to home
        </Link>
        <Link
          to="/contact"
          className="rounded-sm border border-border px-7 py-3.5 text-sm text-olive transition-colors hover:border-moss hover:text-moss"
        >
          Contact us
        </Link>
      </div>
    </div>
  </section>
);

export default NotFound;
