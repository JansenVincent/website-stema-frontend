/**
 * Reusable secondary action. Callers mainly pass the visible label wording.
 * @param {object} props Component props.
 * @param {string} props.label Visible button wording.
 * @param {string} [props.href] Destination URL. When set, the control renders as a link.
 * @param {string} [props.target] Link target, for example "_blank".
 * @param {string} [props.rel] Link rel attribute.
 * @param {string} [props.className] Extra classes such as spacing.
 * @param {() => void} [props.onClick] Click handler.
 * @param {"button"|"submit"|"reset"} [props.type] Native button type when href is omitted.
 * @returns {JSX.Element} Secondary button or link.
 */
export default function SecondaryButton({
  label,
  href,
  target,
  rel,
  className = "",
  onClick,
  type = "button",
}) {
  const classes =
    `inline-flex rounded bg-[var(--color-secondary-button)] px-6 py-2 text-sm font-semibold text-[var(--color-black)] no-underline ${className}`.trim();

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes} onClick={onClick}>
        {label}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {label}
    </button>
  );
}
