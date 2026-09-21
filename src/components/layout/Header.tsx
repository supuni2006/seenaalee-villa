import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { navLinks, site } from "@/data/site";

/* ------------------------------------------------------------------
   Styles for the navigation links.
   `isActive` is given to us by NavLink — it is true when the link
   points at the page you are currently on.
   ------------------------------------------------------------------ */

// Desktop: a small sage underline slides in under the current page.
const desktopLink = (isActive: boolean) =>
  [
    "relative py-2 text-sm transition-colors",
    // the underline itself (an ::after bar under the text)
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px]",
    "after:origin-left after:rounded-full after:transition-transform after:duration-300",
    isActive
      ? "font-semibold text-sage after:scale-x-100 after:bg-sage"
      : "text-cream/80 hover:text-sage after:scale-x-0 after:bg-sage hover:after:scale-x-100",
  ].join(" ");

// Mobile: a sage bar down the left edge instead of an underline.
const mobileLink = (isActive: boolean) =>
  [
    "border-b border-cream/10 py-3.5 text-sm transition-colors",
    isActive
      ? "border-l-2 border-l-sage pl-3 font-semibold text-sage"
      : "pl-0 text-cream/80 hover:text-sage",
  ].join(" ");

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-olive">
      <div className="wrap flex h-[68px] items-center justify-between">
        <Logo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => desktopLink(isActive)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 px-3 text-sm text-cream/80 transition-colors hover:text-sage md:flex"
          >
            <Phone className="h-4 w-4" />
            {site.phoneDisplay}
          </a>

          <Link
            to="/contact"
            className="hidden rounded-sm bg-moss px-5 py-2.5 text-sm text-cream transition-colors hover:bg-moss-light sm:inline-block"
          >
            Get in touch
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="p-2 text-cream lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-cream/10 bg-olive lg:hidden">
          <nav className="wrap flex flex-col py-2" aria-label="Main">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => mobileLink(isActive)}
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 py-3.5 text-sm text-cream/80"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="my-3 rounded-sm bg-moss px-5 py-3 text-center text-sm text-cream"
            >
              Get in touch
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;