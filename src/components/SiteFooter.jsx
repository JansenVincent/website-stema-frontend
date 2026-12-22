import SocialLinks from "./SocialLinks.jsx";

/**
 * Blue footer with secretariat details, address, social icons, and Google Maps.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Site footer.
 */
export default function SiteFooter({ labels, page }) {
  return (
    <footer
      id="kontak"
      className="bg-[var(--color-primary-blue)] text-white"
      data-testid="site-footer"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-12 text-center md:grid md:grid-cols-3 md:items-start md:gap-8 md:text-left">
        <section className="order-2 w-full md:order-none">
          <h2 className="text-2xl font-medium">{labels.footerSecretariat}</h2>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide">
            {labels.footerHoursLabel}
          </p>
          <p className="mt-1 text-sm font-normal">{labels.footerHoursWeek}</p>
          <p className="text-sm font-normal">{labels.footerHoursSunday}</p>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide">
            {labels.footerContactLabel}
          </p>
          <p className="mt-1 text-sm font-semibold">{labels.footerPhoneLabel}</p>
          <p className="text-sm font-normal">{labels.footerPhone}</p>
          <p className="mt-4 text-sm font-semibold">{labels.footerHotlineLabel}</p>
          <a
            href={page.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-normal text-white underline"
          >
            {labels.footerHotline}
          </a>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide">
            {labels.footerLocationLabel}
          </p>
          <p className="mt-1 text-sm font-normal leading-relaxed">
            {labels.footerLocationLine1}
            <br />
            {labels.footerLocationLine2}
          </p>
        </section>

        <section className="order-3 w-full md:order-none">
          <h2 className="text-2xl font-medium">{labels.footerAddressTitle}</h2>
          <p className="mt-4 text-sm font-normal leading-relaxed">
            {labels.footerAddressLine1}
            <br />
            {labels.footerAddressLine2}
          </p>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide">
            {labels.footerRouteLabel}
          </p>
          <p className="mt-1 text-sm font-normal">{labels.footerRoute1Name}</p>
          <p className="text-sm font-normal">{labels.footerRoute1Stop}</p>
          <p className="mt-4 text-sm font-normal">{labels.footerRoute9Name}</p>
          <p className="text-sm font-normal">{labels.footerRoute9Stop}</p>

          <h2 className="mt-8 text-2xl font-medium">{labels.footerFollow}</h2>
          <div className="mt-3 flex justify-center md:justify-start">
            <SocialLinks links={page.socialLinks} labels={labels} />
          </div>
        </section>

        <section className="order-1 flex w-full flex-col items-center md:order-none md:items-stretch">
          <div className="flex items-center justify-center gap-3 md:justify-start">
            <img
              src={page.assets.logoWhite}
              alt=""
              className="h-16 w-16 object-contain"
              data-filename="logo-stella-maris-white.png"
            />
            <div className="hidden text-left md:block">
              <p className="text-xl font-medium leading-tight">{labels.brandName}</p>
              <p className="mt-1 text-sm font-semibold tracking-[0.14em]">{labels.brandParish}</p>
            </div>
          </div>
          <a
            href={page.map.destinationUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 hidden overflow-hidden rounded-lg bg-white md:block"
            data-testid="map-link"
            aria-label={labels.footerMapAlt}
          >
            <iframe
              title={labels.footerMapAlt}
              src={page.map.embedUrl}
              className="pointer-events-none h-52 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </a>
        </section>
      </div>
      <div className="border-t border-dotted border-white/60 px-4 py-5 text-center text-sm font-normal">
        {labels.footerCopyright}
      </div>
    </footer>
  );
}
