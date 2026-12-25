import { useEffect, useState } from "react";

/**
 * Ten-slide story carousel. Five photos stay visible, with the center slide emphasized.
 * Clicking a photo opens the same fullscreen viewer used by weekly announcements.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Story section.
 */
export default function StoryCarousel({ labels, page }) {
  const slides = page.stories;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [overlayTop, setOverlayTop] = useState(0);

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

  /**
   * Open the clicked story photo in fullscreen image mode.
   * @param {number} offset Distance of the clicked photo from the current slide.
   * @returns {void}
   */
  function openFullscreen(offset) {
    setIndex((index + offset + slides.length) % slides.length);
    setFullscreen(true);
  }

  /**
   * Close fullscreen image mode and return to the page.
   * @returns {void}
   */
  function closeFullscreen() {
    setFullscreen(false);
  }

  /**
   * Keep arrow clicks from closing the fullscreen viewer.
   * @param {import("react").MouseEvent<HTMLButtonElement>} event Click event.
   * @param {() => void} moveSlide Slide change handler.
   * @returns {void}
   */
  function handleFullscreenArrow(event, moveSlide) {
    event.stopPropagation();
    moveSlide();
  }

  useEffect(() => {
    if (paused || fullscreen || slides.length < 2) {
      return undefined;
    }

    /**
     * Advance the carousel to the next story slide.
     * @returns {void}
     */
    function advanceSlide() {
      setIndex((current) => (current + 1) % slides.length);
    }

    const timer = window.setInterval(advanceSlide, 4500);
    return () => window.clearInterval(timer);
  }, [paused, fullscreen, slides.length]);

  useEffect(() => {
    /**
     * Lock page scroll while the story photo is shown fullscreen.
     * @returns {void|(() => void)} Cleanup restores page scrolling.
     */
    function lockPageScroll() {
      if (!fullscreen) {
        return undefined;
      }

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      /**
       * Restore the page overflow that was active before fullscreen opened.
       * @returns {void}
       */
      function restorePageScroll() {
        document.body.style.overflow = previousOverflow;
      }

      return restorePageScroll;
    }

    return lockPageScroll();
  }, [fullscreen]);

  useEffect(() => {
    /**
     * Place the fullscreen viewer directly under the site header.
     * @returns {void|(() => void)} Cleanup removes the resize listener.
     */
    function alignOverlayToHeader() {
      if (!fullscreen) {
        return undefined;
      }

      /**
       * Match the overlay top edge to the bottom of the site header.
       * @returns {void}
       */
      function syncOverlayTop() {
        const header = document.querySelector('[data-testid="site-header"]');
        setOverlayTop(header ? header.getBoundingClientRect().bottom : 0);
      }

      syncOverlayTop();
      window.addEventListener("resize", syncOverlayTop);

      /**
       * Stop tracking header position after fullscreen closes.
       * @returns {void}
       */
      function stopSyncingOverlayTop() {
        window.removeEventListener("resize", syncOverlayTop);
      }

      return stopSyncingOverlayTop;
    }

    return alignOverlayToHeader();
  }, [fullscreen]);

  const visible = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    slide: slideAt(offset),
  }));
  const currentSlide = slides[index];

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
                <button
                  key={`${slide.id}-${offset}`}
                  type="button"
                  className={`shrink-0 cursor-zoom-in overflow-hidden rounded-xl p-0 ${photoClass(offset)}`}
                  aria-label={labels.storiesOpen}
                  onClick={() => openFullscreen(offset)}
                >
                  <img
                    src={slide.src}
                    alt={`${labels.storiesSlide} ${slide.filename}`}
                    className="h-full w-full object-cover transition-all duration-500"
                    data-filename={slide.filename}
                    data-active={isCenter ? "true" : "false"}
                  />
                </button>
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

      {fullscreen && currentSlide ? (
        <div
          className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center bg-black/90 px-2"
          style={{ top: overlayTop }}
          onClick={closeFullscreen}
          data-testid="story-fullscreen"
        >
          <button
            type="button"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2"
            aria-label={labels.storiesPrev}
            onClick={(event) => handleFullscreenArrow(event, showPrevious)}
          >
            <img
              src={page.assets.iconLeft}
              alt=""
              className="h-10 w-10 object-contain"
              data-filename="icon-left-type1.png"
            />
          </button>
          <button
            type="button"
            className="flex h-full w-full cursor-zoom-out items-center justify-center"
            aria-label={labels.storiesClose}
            onClick={closeFullscreen}
          >
            <img
              src={currentSlide.src}
              alt={`${labels.storiesSlide} ${index + 1}`}
              className="h-auto max-h-full w-full cursor-zoom-out object-contain"
              data-filename={currentSlide.filename}
            />
          </button>
          <button
            type="button"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2"
            aria-label={labels.storiesNext}
            onClick={(event) => handleFullscreenArrow(event, showNext)}
          >
            <img
              src={page.assets.iconRight}
              alt=""
              className="h-10 w-10 object-contain"
              data-filename="icon-right-type1.png"
            />
          </button>
        </div>
      ) : null}
    </section>
  );
}
