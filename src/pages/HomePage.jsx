import SiteHeader from "../components/SiteHeader.jsx";
import HeroBanner from "../components/HeroBanner.jsx";
import MassSchedule from "../components/MassSchedule.jsx";
import AboutSection from "../components/AboutSection.jsx";
import AnnouncementCarousel from "../components/AnnouncementCarousel.jsx";
import ServicesSection from "../components/ServicesSection.jsx";
import StoryCarousel from "../components/StoryCarousel.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

/**
 * Homepage composition for Paroki Pluit, Gereja Stella Maris.
 * @param {object} props Component props.
 * @param {string} props.locale Active locale code.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data from the repository.
 * @param {(locale: string) => void} props.onLocaleChange Locale switch handler.
 * @returns {JSX.Element} Full homepage.
 */
export default function HomePage({ locale, labels, page, onLocaleChange }) {
  return (
    <div className="bg-white text-[var(--color-primary-label)]">
      <SiteHeader
        locale={locale}
        labels={labels}
        page={page}
        onLocaleChange={onLocaleChange}
      />
      <main>
        <HeroBanner labels={labels} page={page} />
        <MassSchedule labels={labels} page={page} />
        <AboutSection labels={labels} page={page} />
        <AnnouncementCarousel labels={labels} page={page} />
        <ServicesSection labels={labels} page={page} />
        <StoryCarousel labels={labels} page={page} />
      </main>
      <SiteFooter labels={labels} page={page} />
    </div>
  );
}
