import { useEffect, useState } from "react";

/**
 * Sideways auto-swiping weekly announcement carousel.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Announcement section.
 */
export default function AnnouncementCarousel({ labels, page }) {
  const slides = page.announcements;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);


  /**
   * Move to the previous announcement, wrapping to the last slide.
   * @returns {void}
   */
  function showPrevious() {
    setIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  /**
   * Move to the next announcement, wrapping to the first slide.
   * @returns {void}
   */
  function showNext() {
    setIndex((current) => (current + 1) % slides.length);
  }

  useEffect(() => {
    if (paused || slides.length < 2) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      id="pengumuman"
      className="home-section flex items-center bg-[#f7f4ee] px-4 py-16"
      data-testid="pengumuman"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center text-3xl font-semibold text-[var(--color-primary-label)] md:text-4xl">
          {labels.announcementTitle}
        </h2>
        <div className="relative mt-8 flex items-center gap-3">
          <button
            type="button"
            className="shrink-0"
            aria-label={labels.announcementPrev}
            onClick={() => {
              setPaused(true);
              showPrevious();
            }}
          >
            <img
              src={page.assets.iconLeft}
              alt=""
              className="h-10 w-10 object-contain"
              data-filename="icon-left-type1.png"
            />
          </button>
          <div className="relative min-w-0 flex-1 overflow-hidden rounded-md">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
              data-testid="announcement-track"
              data-index={index}
            >
              {slides.map((slide, slideIndex) => (
                <img
                  key={slide.id}
                  src={slide.src}
                  alt={`${labels.announcementSlide} ${slideIndex + 1}`}
                  className="h-56 w-full shrink-0 object-cover md:h-80"
                  data-filename={slide.filename}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            className="shrink-0"
            aria-label={labels.announcementNext}
            onClick={() => {
              setPaused(true);
              showNext();
            }}
          >
            <img
              src={page.assets.iconRight}
              alt=""
              className="h-10 w-10 object-contain"
              data-filename="icon-right-type1.png"
            />
          </button>
        </div>
        <div className="mt-4 flex justify-center gap-2">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`${labels.announcementSlide} ${slideIndex + 1}`}
              className={`h-2.5 w-2.5 rounded-full ${slideIndex === index ? "bg-[var(--color-primary-blue)]" : "bg-slate-300"}`}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
