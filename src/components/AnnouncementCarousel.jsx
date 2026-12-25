import { useEffect, useState } from "react";

/**
 * Sideways auto-swiping weekly announcement carousel with a fullscreen viewer.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Announcement section.
 */
export default function AnnouncementCarousel({ labels, page }) {
  const slides = page.announcements;
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [overlayTop, setOverlayTop] = useState(0);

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

  /**
   * Open the current announcement in fullscreen image mode.
   * @returns {void}
   */
  function openFullscreen() {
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
    if (fullscreen || slides.length < 2) {
      return undefined;
    }

    /**
     * Advance the carousel to the next announcement.
     * @returns {void}
     */
    function advanceSlide() {
      setIndex((current) => (current + 1) % slides.length);
    }

    const timer = window.setInterval(advanceSlide, 4500);
    return () => window.clearInterval(timer);
  }, [fullscreen, slides.length]);

  useEffect(() => {
    /**
     * Lock page scroll while the announcement is shown fullscreen.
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

  const currentSlide = slides[index];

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
            onClick={showPrevious}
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
                <button
                  key={slide.id}
                  type="button"
                  className="w-full shrink-0 cursor-zoom-in"
                  aria-label={labels.announcementOpen}
                  onClick={openFullscreen}
                >
                  <img
                    src={slide.src}
                    alt={`${labels.announcementSlide} ${slideIndex + 1}`}
                    className="h-auto w-full object-contain"
                    data-filename={slide.filename}
                  />
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="shrink-0"
            aria-label={labels.announcementNext}
            onClick={showNext}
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

      {fullscreen && currentSlide ? (
        <div
          className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center bg-black/90 px-2"
          style={{ top: overlayTop }}
          onClick={closeFullscreen}
          data-testid="announcement-fullscreen"
        >
          <button
            type="button"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2"
            aria-label={labels.announcementPrev}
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
            aria-label={labels.announcementClose}
            onClick={closeFullscreen}
          >
            <img
              src={currentSlide.src}
              alt={`${labels.announcementSlide} ${index + 1}`}
              className="h-auto max-h-full w-full cursor-zoom-out object-contain"
              data-filename={currentSlide.filename}
            />
          </button>
          <button
            type="button"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2"
            aria-label={labels.announcementNext}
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
