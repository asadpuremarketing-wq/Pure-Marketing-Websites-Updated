/** The Pure Marketing diamond, traced from the logo mark. */
export const BRAND_MARK_PATH = "M41 1Q52 25 81 35.5Q52 46 41 70Q30 46 1 35.5Q30 25 41 1Z";

export default function BrandMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 82 71" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <path d={BRAND_MARK_PATH} fill="currentColor" />
    </svg>
  );
}
