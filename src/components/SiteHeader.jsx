import { useState } from "react";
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
      <div className="bg-[var(--color-primary-blue)] text-white">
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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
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
              className="h-12 w-12 object-contain"
              data-filename="logo-stella-maris.png"
            />
            <span className="ml-2 flex flex-col justify-center text-[var(--color-black)]">
              <span className="text-[15px] font-bold leading-tight">{labels.brandName}</span>
              <span className="mt-0.5 text-[11px] font-semibold tracking-[0.16em]">
                {labels.brandParish}
              </span>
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
            data-testid="site-nav"
          >
            {page.navigation.map((item) => (
              <div key={item.id} className="relative">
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
                {openDropdown === item.id ? (
                  <div className="lg:absolute lg:left-0 lg:top-full lg:min-w-48 lg:rounded lg:border lg:border-slate-100 lg:bg-white lg:py-2 lg:shadow-md">
                    {item.children.map((child) => (
                      <a
                        key={child.labelKey}
                        href={child.href}
                        className="block px-3 py-2 text-sm text-[var(--color-black)] no-underline hover:bg-slate-50"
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
