import InquiryForm from "@/components/InquiryForm";
import { images, site } from "@/data/site";

/** Photo band with the enquiry form on the right. */
const ContactBand = () => (
  <section className="relative isolate">
    <img
      src={images.villa}
      alt=""
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-ink/85" />

    <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
      <div className="self-center">
        <h2 className="font-serif text-3xl leading-tight text-cream sm:text-4xl">
          Planning a trip to
          <br />
          Anuradhapura?
        </h2>
        <p className="measure mt-5 text-[15px] leading-relaxed text-cream/75">
          Tell us your dates and how many are travelling. We usually reply the same
          day, and we are happy to answer questions before you commit to anything.
        </p>
        <p className="mt-6 text-sm text-cream/75">
          Prefer to talk?{" "}
          <a href={site.phoneHref} className="text-sage underline-offset-4 hover:underline">
            {site.phoneDisplay}
          </a>
        </p>
      </div>

      <div>
        <InquiryForm tone="light" />
      </div>
    </div>
  </section>
);

export default ContactBand;
