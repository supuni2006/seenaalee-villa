import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import { images, site } from "@/data/site";

const Contact = () => (
  <>
    <PageHero
      crumb="Contact"
      title="Get in touch"
      text="Send us your dates and we will confirm what is free. There is no online booking system — a person reads every message."
      image={images.villa}
    />

    <section className="bg-background py-20 sm:py-24">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        {/* Details */}
        <div>
          <h2 className="font-serif text-2xl text-olive sm:text-3xl">Villa details</h2>
          <span className="rule mt-5" />

          <ul className="mt-8 space-y-7">
            <li className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-moss" />
              <div>
                <h3 className="font-serif text-base text-olive">Where we are</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.line3}
                </p>
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-moss underline-offset-4 hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </li>

            <li className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-moss" />
              <div>
                <h3 className="font-serif text-base text-olive">Call or WhatsApp</h3>
                <a
                  href={site.phoneHref}
                  className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-moss"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </li>

            <li className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-moss" />
              <div>
                <h3 className="font-serif text-base text-olive">Email</h3>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-moss"
                >
                  {site.email}
                </a>
              </div>
            </li>

            <li className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-moss" />
              <div>
                <h3 className="font-serif text-base text-olive">Check-in and out</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Arrive from {site.checkIn}, leave by {site.checkOut}. Late arrivals are
                  fine if you tell us in advance.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className="border border-border bg-card p-6 sm:p-9">
          <h2 className="font-serif text-2xl text-olive sm:text-3xl">Send an enquiry</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Fill this in and we will open WhatsApp with your message ready to send.
          </p>
          <div className="mt-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>

    {/* Map */}
    <section className="border-t border-border">
      <iframe
        src={site.mapsEmbed}
        title={`${site.name} location map`}
        className="h-[420px] w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  </>
);

export default Contact;
