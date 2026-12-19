import labels from "../locales/labels.json";

/**
 * Return the label dictionary for a locale, falling back to Indonesian.
 * @param {string} locale Locale code, either "id" or "en".
 * @returns {Record<string, string>} Visible labels for the requested locale.
 */
export function getLabels(locale) {
  const code = labels.supportedLocales.includes(locale) ? locale : labels.defaultLocale;
  return labels[code];
}

/**
 * Return the site default locale.
 * @returns {string} Default locale code.
 */
export function getDefaultLocale() {
  return labels.defaultLocale;
}
