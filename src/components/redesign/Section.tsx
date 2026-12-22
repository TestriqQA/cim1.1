/** Shared page furniture for the new look. */

/** The site's standard content width. */
export const WRAP = "mx-auto w-full max-w-screen-2xl px-4 sm:px-6 md:px-12 xl:px-20";
export const SECTION = "py-14 md:py-20 lg:py-24";
export const H2 = "text-[1.875rem] sm:text-4xl lg:text-[2.75rem]";

/** Section label, heading and intro. The intro sits beside the heading on wide screens. */
export function SectionHead({
  label,
  title,
  titleId,
  intro,
  onBrand,
}: {
  label: string;
  title: React.ReactNode;
  titleId?: string;
  intro?: React.ReactNode;
  onBrand?: boolean;
}) {
  return (
    <div className="mb-9 grid items-end gap-x-12 gap-y-4 md:mb-12 lg:grid-cols-12">
      <div className={intro ? "lg:col-span-7" : "lg:col-span-9"}>
        <p className={`mb-3 font-semibold ${onBrand ? "text-(--rd-cta)" : "text-(--rd-brand-text)"}`}>{label}</p>
        <h2 id={titleId} className="rd-big">{title}</h2>
      </div>
      {intro && (
        <p className={`max-w-[62ch] lg:col-span-5 ${onBrand ? "text-(--rd-on-brand-muted)" : "text-(--rd-muted)"}`}>{intro}</p>
      )}
    </div>
  );
}
