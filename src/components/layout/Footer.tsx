import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { navLinks, rooms, site } from "@/data/site";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream/70">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.shortAbout}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="grid h-9 w-9 place-items-center rounded-sm border border-cream/20 transition-colors hover:border-sage hover:text-sage"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-sm border border-cream/20 transition-colors hover:border-sage hover:text-sage"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Pages */}
        <div>
          <h2 className="mb-5 font-serif text-base text-cream">Pages</h2>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-sage">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Rooms */}
        <div>
          <h2 className="mb-5 font-serif text-base text-cream">Our rooms</h2>
          <ul className="space-y-2.5 text-sm">
            {rooms.map((room) => (
              <li key={room.slug}>
                <Link to="/rooms" className="transition-colors hover:text-sage">
                  {room.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-5 font-serif text-base text-cream">Contact us</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.line3}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <a href={site.phoneHref} className="transition-colors hover:text-sage">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-sage">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 bg-olive-soft">
        <div className="wrap flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Check-in {site.checkIn} · Check-out {site.checkOut}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
