/**
 * Render the three parish social icons in Instagram, YouTube, Facebook order.
 * Empty href values stay visible and do not navigate to an invented account.
 * @param {object} props Component props.
 * @param {Array<{id: string, icon: string, href: string, labelKey: string}>} props.links Social link records.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {string} [props.className] Extra class names for the list.
 * @returns {JSX.Element} Social icon row.
 */
export default function SocialLinks({ links, labels, className = "" }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map((link) => {
        const label = labels[link.labelKey];
        const icon = (
          <img src={link.icon} alt="" className="h-4 w-4 object-contain" />
        );

        if (!link.href) {
          return (
            <li key={link.id}>
              <span
                className="inline-flex h-7 w-7 items-center justify-center"
                title={`${label}: ${labels.socialUnconfigured}`}
                aria-label={`${label}. ${labels.socialUnconfigured}`}
                data-social={link.id}
                data-filename={link.id === "instagram" ? "icon-instagram.png" : link.id === "youtube" ? "icon-youtube.png" : "icon-facebook.png"}
              >
                {icon}
              </span>
            </li>
          );
        }

        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-7 w-7 items-center justify-center"
              aria-label={label}
              data-social={link.id}
            >
              {icon}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
