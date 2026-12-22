import SecondaryButton from "./SecondaryButton.jsx";

/**
 * Quote band and three ministry cards.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Services section.
 */
export default function ServicesSection({ labels, page }) {
  return (
    <section
      id="pelayanan"
      className="home-section flex items-center bg-white px-4 py-16"
      data-testid="pelayanan"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-center text-[15px] font-semibold tracking-wide text-[var(--color-primary-label)]">
          {labels.servicesTitle}
        </h2>

        <figure className="mx-auto mt-[15px] max-w-4xl text-center">
          <div className="relative px-10 md:px-20">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 text-[64px] leading-none text-[var(--color-primary-blue)] md:top-1/2 md:-translate-y-1/2 md:text-[200px]"
            >
              “
            </span>
            <blockquote className="relative z-10 px-2 text-center text-lg leading-relaxed md:px-10 md:text-xl">
              {labels.servicesQuoteBefore}
              <b>{labels.servicesQuoteBold}</b>
              {labels.servicesQuoteAfter}
            </blockquote>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 text-[64px] leading-none text-[var(--color-primary-blue)] md:top-1/2 md:-translate-y-1/2 md:text-[200px]"
            >
              ”
            </span>
          </div>
          <figcaption className="mt-[15px] text-center text-[16px] font-semibold text-[var(--color-primary-label)]">
            {labels.servicesQuoteSource}
          </figcaption>
        </figure>

        <div className="mt-8 flex flex-col items-center gap-6 min-[1130px]:flex-row min-[1130px]:justify-center">
          {page.services.map((service) => (
            <article key={service.id} className="w-full max-w-[350px] overflow-hidden rounded-md bg-[var(--color-service-card)]">
              <img
                src={service.image}
                alt=""
                className="h-[300px] w-full object-cover"
                data-filename={service.filename}
              />
              <div className="px-4 py-5 text-center">
                <h3 className="text-lg font-semibold">{labels[service.titleKey]}</h3>
                <p className="mt-2 text-sm leading-relaxed">{labels[service.bodyKey]}</p>
                <SecondaryButton
                  className="mt-4"
                  label={labels.serviceButton}
                  href="#pelayanan"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
