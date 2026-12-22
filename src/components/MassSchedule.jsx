import PrimaryButton from "./PrimaryButton.jsx";

/**
 * Three-column Mass schedule: daily, weekly, and language Masses.
 * @param {object} props Component props.
 * @param {Record<string, string>} props.labels Localized labels.
 * @param {object} props.page Homepage data.
 * @returns {JSX.Element} Schedule section.
 */
export default function MassSchedule({ labels, page }) {
  return (
    <section
      id="jadwal"
      className="home-section flex items-center bg-white px-4 py-16"
      data-testid="jadwal"
    >
      <div className="mx-auto w-full max-w-5xl text-center">
        <h2 className="text-3xl font-semibold text-[var(--color-primary-blue)] md:text-4xl">
          {labels.scheduleTitle}
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {page.schedule.map((column) => (
            <article key={column.id} className="px-2">
              <img
                src={column.icon}
                alt=""
                className="mx-auto h-12 w-12 object-contain"
                data-filename={
                  column.id === "harian"
                    ? "icon-jadwal-harian.png"
                    : column.id === "mingguan"
                      ? "icon-jadwal-minggu.png"
                      : "icon-jadwal-bahasa.png"
                }
              />
              <h3 className="mt-3 text-xl font-semibold text-[var(--color-primary-label)]">
                {labels[column.titleKey]}
              </h3>
              <dl className="mt-4 space-y-3 text-left">
                {column.rows.map((row) => (
                  <div
                    key={`${column.id}-${row.labelKey}`}
                    className="flex items-baseline justify-between gap-3 border-b border-slate-200 pb-2"
                  >
                    <dt className="text-sm md:text-base">
                      {labels[row.labelKey]}
                      {row.dayKey ? ` · ${labels[row.dayKey]}` : ""}
                    </dt>
                    <dd className="text-sm font-semibold md:text-base">{row.time}</dd>
                  </div>
                ))}
              </dl>
              {column.noteKey ? (
                <p className="mt-3 text-left text-xs text-[var(--color-primary-label)] md:text-sm">
                  {labels[column.noteKey]}
                </p>
              ) : null}
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-2xl text-sm text-[var(--color-primary-label)]">
          <p>
            <b>{labels.scheduleConfessionTitle}</b> {labels.scheduleConfessionBody}
          </p>
          <p className="mt-3">
            {labels.scheduleNote}
            <br />
            {labels.scheduleNoteInstagram}
          </p>
        </div>
        <PrimaryButton
          className="mt-6"
          label={labels.scheduleButton}
          href={page.scheduleInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        />
      </div>
    </section>
  );
}
