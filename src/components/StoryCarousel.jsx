import { useState } from "react";

/**
 * Ten-slide story carousel. The center slide is emphasized on wide screens.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Story section.
 */
export default function StoryCarousel({ labels, page }) {
  const slides = page.stories;
  const [index, setIndex] = useState(0);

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
          <button type="button" aria-label={labels.storiesPrev} onClick={showPrevious}>
            <img
              src={page.assets.iconLeft}
              alt=""
              className="h-10 w-10 object-contain"
              data-filename="icon-left-type1.png"
            />
          </button>
          <div
            className="flex min-w-0 flex-1 items-end justify-center gap-3 overflow-hidden"
            data-testid="story-track"
            data-index={index}
          >
            {visible.map(({ offset, slide }) => {
              const isCenter = offset === 0;
              const hideOnSmall = Math.abs(offset) > 0;
              return (
                <img
                  key={`${slide.id}-${offset}`}
                  src={slide.src}
                  alt={`${labels.storiesSlide} ${slide.filename}`}
                  className={`${hideOnSmall ? "hidden md:block" : "block"} rounded-md object-cover ${
                    isCenter ? "h-64 w-44 md:h-80 md:w-56" : "h-44 w-28 opacity-90 md:h-56 md:w-36"
                  }`}
                  data-filename={slide.filename}
                  data-active={isCenter ? "true" : "false"}
                />
              );
            })}
          </div>
          <button type="button" aria-label={labels.storiesNext} onClick={showNext}>
            <img
              src={page.assets.iconRight}
              alt=""
              className="h-10 w-10 object-contain"
              data-filename="icon-right-type1.png"
            />
          </button>
        </div>
        <p className="mt-4 text-center text-sm" data-testid="story-count">
          {index + 1} / {slides.length}
        </p>
      </div>
    </section>
  );
}
