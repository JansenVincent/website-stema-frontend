import { useState } from "react";
import SocialLinks from "./SocialLinks.jsx";

/**
 * Sticky blue-and-white site header with parish navigation.
 * @param {object} props Component props.
 * @param {string} props.locale Active locale code.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @param {(locale: string) => void} props.onLocaleChange Locale switch handler.
 * @returns {JSX.Element} Frozen header.
 */
export default function SiteHeader({ locale, labels, page, onLocaleChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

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

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-sm"
      data-testid="site-header"
    >
      <div className="bg-[var(--color-primary-blue)] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-sm">
          <a href={page.contact.phoneHref} className="truncate text-white no-underline">
            {labels.headerPhone}
          </a>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs" aria-label={labels.languageSwitch}>
              <button
                type="button"
                className={`px-1 ${locale === "id" ? "font-bold" : "opacity-80"}`}
                onClick={() => onLocaleChange("id")}
              >
                {labels.languageId}
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                className={`px-1 ${locale === "en" ? "font-bold" : "opacity-80"}`}
                onClick={() => onLocaleChange("en")}
              >
                {labels.languageEn}
              </button>
            </div>
            <SocialLinks links={page.socialLinks} labels={labels} />
          </div>
        </div>
      </div>

      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <a href="#beranda" className="flex items-center gap-2 no-underline" onClick={closeMenu}>
            <img
              src={page.assets.logo}
              alt={labels.siteTitle}
              className="h-12 w-12 object-contain"
              data-filename="logo-stella-maris.png"
            />
            <span className="hidden text-sm font-semibold text-[var(--color-primary-blue)] sm:block">
              {labels.siteTitle}
            </span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[var(--color-primary-blue)] text-[var(--color-primary-blue)] lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? labels.menuClose : labels.menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="text-xl leading-none">
              {menuOpen ? "×" : "☰"}
            </span>
          </button>

          <nav
            className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-slate-100 bg-white px-4 py-3 lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 lg:border-0 lg:p-0`}
            aria-label={labels.siteTitle}
          >
            {page.navigation.map((item) => (
              <div key={item.id} className="relative">
                {item.children ? (
                  <button
                    type="button"
                    className="flex w-full items-center gap-1 py-2 text-left text-[15px] font-medium text-[var(--color-primary-blue)] lg:w-auto lg:py-1"
                    aria-expanded={openDropdown === item.id}
                    onClick={() => toggleDropdown(item.id)}
                  >
                    {labels[item.labelKey]}
                    <img
                      src={page.assets.iconArrowDown}
                      alt=""
                      className="h-3 w-3 object-contain"
                      data-filename="icon-arrow-down.png"
                    />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="block py-2 text-[15px] font-medium text-[var(--color-primary-blue)] no-underline lg:py-1"
                    onClick={closeMenu}
                  >
                    {labels[item.labelKey]}
                  </a>
                )}
                {item.children && openDropdown === item.id ? (
                  <div className="lg:absolute lg:left-0 lg:top-full lg:min-w-48 lg:rounded lg:border lg:border-slate-100 lg:bg-white lg:py-2 lg:shadow-md">
                    {item.children.map((child) => (
                      <a
                        key={child.labelKey}
                        href={child.href}
                        className="block px-3 py-2 text-sm text-[var(--color-primary-label)] no-underline hover:bg-slate-50"
                        onClick={closeMenu}
                      >
                        {labels[child.labelKey]}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
