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
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <section>
          <h2 className="text-lg font-semibold">{labels.footerSecretariat}</h2>
          <p className="mt-3 text-sm font-semibold">{labels.footerHoursLabel}</p>
          <p className="text-sm">{labels.footerHoursWeek}</p>
          <p className="text-sm">{labels.footerHoursSunday}</p>
          <p className="mt-3 text-sm font-semibold">{labels.footerPhoneLabel}</p>
          <p className="text-sm">{labels.footerPhone}</p>
          <h2 className="mt-6 text-lg font-semibold">{labels.footerAddressTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed">{labels.footerAddress}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{labels.footerFollow}</h2>
          <div className="mt-4">
            <SocialLinks links={page.socialLinks} labels={labels} />
          </div>
          <p className="mt-6 text-lg font-semibold">{labels.siteTitle}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{labels.footerMapTitle}</h2>
          <a
            href={page.map.destinationUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block overflow-hidden rounded-md bg-white"
            data-testid="map-link"
          >
            <iframe
              title={labels.footerMapAlt}
              src={page.map.embedUrl}
              className="pointer-events-none h-48 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </a>
          <a
            href={page.map.destinationUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-white underline"
            data-testid="map-destination"
          >
            {labels.footerMapLink}
          </a>
        </section>
      </div>
      <div className="border-t border-white/30 px-4 py-4 text-center text-sm">
        {labels.footerCopyright}
      </div>
    </footer>
  );
}
