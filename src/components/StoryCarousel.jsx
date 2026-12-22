import { useEffect, useState } from "react";

/**
 * Ten-slide story carousel. Five photos stay visible, with the center slide emphasized.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Story section.
 */
export default function StoryCarousel({ labels, page }) {
  const slides = page.stories;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  /**
   * Show the previous story slide.
   * @returns {void}
   */
  function showPrevious() {
    setIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  /**
   * Show the next story slide.
   * @returns {void}
   */
  function showNext() {
    setIndex((current) => (current + 1) % slides.length);
  }

  /**
   * Return the slide at a wrapped offset from the active index.
   * @param {number} offset Distance from the current slide.
   * @returns {object} Story slide record.
   */
  function slideAt(offset) {
    return slides[(index + offset + slides.length) % slides.length];
  }

  /**
   * Size classes for a visible story photo, based on distance from center.
   * @param {number} offset Distance from the current slide.
   * @returns {string} Tailwind classes for the photo frame.
   */
  function photoClass(offset) {
    const distance = Math.abs(offset);
    if (distance === 0) {
      return "h-72 w-52 md:h-[340px] md:w-[240px]";
    }
    if (distance === 1) {
      return "hidden h-[220px] w-[156px] md:block md:h-[260px] md:w-[184px]";
    }
    return "hidden h-[140px] w-[140px] lg:block lg:h-[160px] lg:w-[160px]";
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

  const visible = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    slide: slideAt(offset),
  }));

  return (
    <section
      id="cerita"
      className="home-section flex items-center bg-[#f7f4ee] px-4 py-16"
      data-testid="cerita"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mx-auto max-w-xl text-center text-3xl font-semibold leading-tight text-[var(--color-primary-blue)] md:text-4xl">
          {labels.storiesTitle}
        </h2>
        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            className="shrink-0"
            aria-label={labels.storiesPrev}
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
          <div
            className="flex min-w-0 flex-1 items-center justify-center gap-3 overflow-hidden md:gap-4"
            data-testid="story-track"
            data-index={index}
          >
            {visible.map(({ offset, slide }) => {
              const isCenter = offset === 0;
              return (
                <img
                  key={`${slide.id}-${offset}`}
                  src={slide.src}
                  alt={`${labels.storiesSlide} ${slide.filename}`}
                  className={`rounded-xl object-cover transition-all duration-500 ${photoClass(offset)}`}
                  data-filename={slide.filename}
                  data-active={isCenter ? "true" : "false"}
                />
              );
            })}
          </div>
          <button
            type="button"
            className="shrink-0"
            aria-label={labels.storiesNext}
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
        <div className="mt-4 flex justify-center gap-2" data-testid="story-dots">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`${labels.storiesSlide} ${slideIndex + 1}`}
              className={`h-2.5 w-2.5 rounded-full ${slideIndex === index ? "bg-[var(--color-primary-blue)]" : "bg-slate-300"}`}
              onClick={() => {
                setPaused(true);
                setIndex(slideIndex);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
