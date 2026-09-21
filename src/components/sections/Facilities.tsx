import Icon from "@/components/Icon";
import { services } from "@/data/site";

/** Five short service columns on a cream background. */
const Facilities = () => (
  <section className="bg-background py-20 sm:py-24">
    <div className="wrap">
      <h2 className="font-serif text-3xl text-olive sm:text-4xl">
        What we can arrange for you
      </h2>
      <span className="rule mt-5" />

      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((service) => (
          <div key={service.title}>
            <Icon name={service.icon} className="h-6 w-6 text-moss" />
            <h3 className="mt-4 font-serif text-base text-olive">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Facilities;
