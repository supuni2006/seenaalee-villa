import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { site } from "@/data/site";

type Props = {
  /** "light" = for dark backgrounds (header, footer). "dark" = for cream backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

/** The villa mark + wordmark, wrapped in a link back to the home page. */
const Logo = ({ tone = "light", className = "" }: Props) => (
  <Link
    to="/"
    aria-label={`${site.name} — home`}
    className={`flex items-center gap-3 ${className}`}
  >
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream">
      <img src={logo} alt="" className="h-7 w-7 object-contain" />
    </span>
    <span
      className={`font-serif text-lg tracking-wide sm:text-xl ${
        tone === "light" ? "text-cream" : "text-olive"
      }`}
    >
      {site.name}
    </span>
  </Link>
);

export default Logo;
