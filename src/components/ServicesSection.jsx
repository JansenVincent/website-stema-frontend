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
      <div className="mx-auto w-full max-w-5xl">
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="text-lg leading-relaxed md:text-xl">
            “{labels.servicesQuote}”
          </blockquote>
          <figcaption className="mt-3 text-sm font-semibold text-[var(--color-primary-blue)]">
            {labels.servicesQuoteSource}
          </figcaption>
        </figure>

        <h2 className="mt-12 text-center text-2xl font-semibold tracking-wide text-[var(--color-primary-blue)] md:text-3xl">
          {labels.servicesTitle}
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {page.services.map((service) => (
            <article key={service.id} className="overflow-hidden rounded-md bg-[#f3efe4]">
              <img
                src={service.image}
                alt=""
                className="h-44 w-full object-cover"
                data-filename={service.filename}
              />
              <div className="px-4 py-5 text-center">
                <h3 className="text-lg font-semibold">{labels[service.titleKey]}</h3>
                <p className="mt-2 text-sm leading-relaxed">{labels[service.bodyKey]}</p>
                <a
                  href="#pelayanan"
                  className="mt-4 inline-flex rounded bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary-blue)] no-underline"
                >
                  {labels.serviceButton}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
