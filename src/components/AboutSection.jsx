import PrimaryButton from "./PrimaryButton.jsx";

/**
 * Render a MARIS word with the acronym letter in bold.
 * @param {object} props Component props.
 * @param {string} props.word Full MARIS word.
 * @param {"start"|"end"} [props.position] Where the bold letter sits.
 * @returns {JSX.Element} Word with one bold letter.
 */
function MarisWord({ word, position = "start" }) {
  if (position === "end") {
    return (
      <>
        {word.slice(0, -1)}
        <b>{word.slice(-1)}</b>
      </>
    );
  }

  return (
    <>
      <b>{word.slice(0, 1)}</b>
      {word.slice(1)}
    </>
  );
}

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
      className="home-section home-section-compact flex items-center bg-white px-4 py-10"
      data-testid="tentang"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-[90px]">
        <img
          src={page.assets.homeTentangKami}
          alt={labels.aboutImageAlt}
          className="h-64 w-full rounded-md object-cover md:h-80"
          data-filename="home-tentang-kami.png"
        />
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-black)]">
            {labels.aboutKicker}
          </p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight text-[var(--color-primary-blue)] md:text-4xl">
            {labels.aboutHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed">
            {labels.aboutBodyPrefix}
            <MarisWord word={labels.aboutMarisMisioner} />,{" "}
            <MarisWord word={labels.aboutMarisAsa} />,{" "}
            <MarisWord word={labels.aboutMarisRasuli} />,{" "}
            <MarisWord word={labels.aboutMarisInklusif} /> {labels.aboutMarisAnd}{" "}
            <MarisWord word={labels.aboutMarisEkaristis} position="end" />
          </p>
          <PrimaryButton className="mt-6" label={labels.aboutButton} href="#tentang" />
        </div>
      </div>
    </section>
  );
}
