import { useEffect, useMemo, useState } from "react";
import HomePage from "./pages/HomePage.jsx";
import { getDefaultLocale, getLabels } from "./i18n/getLabels.js";
import { getHomePage } from "./repositories/homeRepository.js";

/**
 * Root application shell. Loads homepage data and the active locale.
 * @returns {JSX.Element} The parish homepage.
 */
export default function App() {
  const [locale, setLocale] = useState(getDefaultLocale);
  const labels = useMemo(() => getLabels(locale), [locale]);
  const page = useMemo(() => getHomePage(), []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = labels.siteTitle;
  }, [locale, labels.siteTitle]);

  return (
    <HomePage
      locale={locale}
      labels={labels}
      page={page}
      onLocaleChange={setLocale}
    />
  );
}
