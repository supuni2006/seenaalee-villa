import Icon from "@/components/Icon";
import { images, promises } from "@/data/site";

/** Beige band: text and four small promises on the left, photo on the right. */
const VillaPromise = () => (
  <section className="bg-beige">
    <div className="grid lg:grid-cols-2">
      <div className="flex items-center px-5 py-16 sm:px-8 lg:py-20">
        <div className="ml-auto w-full max-w-[600px] lg:pr-12">
          <h2 className="font-serif text-3xl text-olive sm:text-4xl">
            What a stay here feels like
          </h2>
          <span className="rule mt-5" />
          <p className="measure mt-5 text-[15px] leading-relaxed text-olive/75">
            We are not a hotel chain. The house is our home, the kitchen is our kitchen,
            and guests are looked after the way we would look after relatives visiting
            from out of town.
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {promises.map((item) => (
              <div key={item.title}>
                <Icon name={item.icon} className="h-6 w-6 text-moss" />
                <h3 className="mt-3 font-serif text-base text-olive">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-olive/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-[320px]">
        <img
          src={images.villa2}
          alt="The front of the villa with parking and garden"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  </section>
);

export default VillaPromise;
