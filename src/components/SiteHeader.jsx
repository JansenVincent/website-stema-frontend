import { useEffect, useState } from "react";
import SocialLinks from "./SocialLinks.jsx";

/**
 * Sticky blue-and-white site header with parish navigation.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Frozen header.
 */
export default function SiteHeader({ labels, page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    /**
     * Keep the page behind the open mobile menu from scrolling.
     * @returns {void|(() => void)} Cleanup restores page scrolling.
     */
    function lockPageScroll() {
      if (!menuOpen) {
        return undefined;
      }

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      /**
       * Restore the page overflow that was active before the menu opened.
       * @returns {void}
       */
      function restorePageScroll() {
        document.body.style.overflow = previousOverflow;
      }

      return restorePageScroll;
    }

    return lockPageScroll();
  }, [menuOpen]);

  /**
   * Close the mobile menu after a navigation choice.
   * @returns {void}
   */
  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  /**
   * Toggle a desktop or mobile dropdown.
   * @param {string} id Navigation item id.
   * @returns {void}
   */
  function toggleDropdown(id) {
    setOpenDropdown((current) => (current === id ? null : id));
  }

  /**
   * Render one dropdown link and close the menu after it is chosen.
   * @param {{href: string, labelKey: string}} child Child navigation record.
   * @returns {JSX.Element} Dropdown link.
   */
  function renderNavChild(child) {
    return (
      <a
        key={child.labelKey}
        href={child.href}
        className="block py-2 text-base text-[var(--color-black)] no-underline hover:bg-slate-50 lg:px-3 lg:text-sm"
        onClick={closeMenu}
      >
        {labels[child.labelKey]}
      </a>
    );
  }

  /**
   * Render one navigation entry, with a dropdown when the item has children.
   * @param {object} item Navigation record.
   * @returns {JSX.Element} Navigation link or dropdown group.
   */
  function renderNavItem(item) {
    const hasChildren = Array.isArray(item.children) && item.children.length > 0;

    if (!hasChildren) {
      return (
        <a
          key={item.id}
          href={item.href}
          className="py-3 text-[24px] font-medium text-[var(--color-primary-blue)] no-underline lg:py-1 lg:text-[15px]"
          onClick={closeMenu}
        >
          {labels[item.labelKey]}
        </a>
      );
    }

    return (
      <div key={item.id} className="relative">
        <button
          type="button"
          className="flex w-full items-center gap-2 py-3 text-left text-[24px] font-medium text-[var(--color-primary-blue)] lg:w-auto lg:gap-1 lg:py-1 lg:text-[15px]"
          aria-expanded={openDropdown === item.id}
          onClick={() => toggleDropdown(item.id)}
        >
          {labels[item.labelKey]}
          <img
            src={page.assets.iconArrowDown}
            alt=""
            className="h-4 w-4 object-contain lg:h-3 lg:w-3"
            data-filename="icon-arrow-down.png"
          />
        </button>
        {openDropdown === item.id ? (
          <div className="pb-2 lg:absolute lg:left-0 lg:top-full lg:min-w-48 lg:rounded lg:border lg:border-slate-100 lg:bg-white lg:py-2 lg:shadow-md">
            {item.children.map(renderNavChild)}
          </div>
        ) : null}
      </div>
    );
  }

  /**
   * On the homepage, scroll to the top. From any other page, follow the home link.
   * @param {import("react").MouseEvent<HTMLAnchorElement>} event Click event.
   * @returns {void}
   */
  function handleBrandClick(event) {
    const path = window.location.pathname;
    const onHome = path === "/" || path === "/index.html";
    if (onHome) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    closeMenu();
  }

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-sm"
      data-testid="site-header"
    >
      <div className="hidden bg-[var(--color-primary-blue)] text-white lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-sm">
          <p className="truncate text-white">
            <a href="#kontak" className="text-white no-underline">
              {labels.headerSecretariat}
            </a>
            <span aria-hidden="true" className="whitespace-pre">
              {"   |   "}
            </span>
            <a href="#jadwal" className="text-white no-underline" data-testid="header-jadwal-link">
              {labels.headerSchedule}
            </a>
          </p>
          <SocialLinks links={page.socialLinks} labels={labels} />
        </div>
      </div>

      <div className="border-b border-slate-100 bg-white">
        <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-4 px-4 py-2 lg:justify-between">
          <button
            type="button"
            className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[var(--color-black)] lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? labels.menuClose : labels.menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className="block h-[2px] w-full bg-current" />
              <span className="block h-[2px] w-full bg-current" />
              <span className="block h-[2px] w-full bg-current" />
            </span>
          </button>

          <a
            href={page.homeHref}
            className="flex items-center no-underline"
            onClick={handleBrandClick}
            aria-label={`${labels.brandName} ${labels.brandParish}`}
            data-testid="brand-home-link"
          >
            <img
              src={page.assets.logo}
              alt=""
              className="h-14 w-14 object-contain lg:h-12 lg:w-12"
              data-filename="logo-stella-maris.png"
            />
            <span className="ml-2 hidden flex-col justify-center text-[var(--color-black)] lg:flex">
              <span className="text-[15px] font-bold leading-tight">{labels.brandName}</span>
              <span className="mt-0.5 text-[11px] font-semibold tracking-[0.16em]">
                {labels.brandParish}
              </span>
            </span>
          </a>

          <nav
            className={`${menuOpen ? "flex" : "hidden"} fixed inset-x-0 bottom-0 top-[4.5rem] z-40 flex-col overflow-y-auto bg-white px-8 pb-10 pt-8 lg:static lg:flex lg:h-auto lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:bg-transparent lg:p-0`}
            aria-label={labels.siteTitle}
            data-testid="site-nav"
          >
            {page.navigation.map(renderNavItem)}
          </nav>
        </div>
      </div>
    </header>
  );
}
