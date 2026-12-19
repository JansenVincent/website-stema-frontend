import idLabels from "../locales/id.json";
import enLabels from "../locales/en.json";

const DEFAULT_LOCALE = "id";
const SUPPORTED_LOCALES = ["id", "en"];

const dictionaries = {
  id: idLabels,
  en: enLabels,
};

/**
 * Return the label dictionary for a locale, falling back to Indonesian.
 * @param {string} locale Locale code, either "id" or "en".
 * @returns {Record<string, string>} Visible labels for the requested locale.
 */
export function getLabels(locale) {
  const code = SUPPORTED_LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
  return dictionaries[code];
}

/**
 * Return the site default locale.
 * @returns {string} Default locale code.
 */
export function getDefaultLocale() {
  return DEFAULT_LOCALE;
}
