/**
 * Full-bleed welcome banner using the church interior photo.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Hero section.
 */
export default function HeroBanner({ labels, page }) {
  return (
    <section
      id="beranda"
      className="home-section relative flex min-h-[70svh] items-center justify-center overflow-hidden bg-black"
      data-testid="hero"
    >
      <img
        src={page.assets.homeBanner}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        data-filename="home-banner.png"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative z-10 px-6 py-24 text-center text-white">
        <p className="text-2xl font-medium md:text-4xl">{labels.heroWelcome}</p>
        <h1 className="mt-2 text-3xl font-semibold md:text-5xl">{labels.heroParish}</h1>
      </div>
    </section>
  );
}
