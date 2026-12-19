/**
 * About section with the reserved church photo and parish heading.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} About section.
 */
export default function AboutSection({ labels, page }) {
  return (
    <section
      id="tentang"
      className="home-section flex items-center bg-white px-4 py-16"
      data-testid="tentang"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-2">
        <img
          src={page.assets.homeTentangKami}
          alt={labels.aboutImageAlt}
          className="h-64 w-full rounded-md object-cover md:h-80"
          data-filename="home-tentang-kami.png"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-primary-blue)]">
            {labels.aboutKicker}
          </p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight text-[var(--color-primary-blue)] md:text-4xl">
            {labels.aboutHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed">{labels.aboutBody}</p>
          <a
            href="#tentang"
            className="mt-6 inline-flex rounded bg-[var(--color-primary-blue)] px-6 py-2 text-sm font-semibold text-white no-underline"
          >
            {labels.aboutButton}
          </a>
        </div>
      </div>
    </section>
  );
}
