/**
 * Brand lockup made from the original logo artwork (not typed text), so the
 * "ELEMARK IMPEX LLP" wordmark always matches the logo exactly.
 *  - tone="dark":  navy + gold artwork, for white backgrounds
 *  - tone="light": white + gold artwork, for navy backgrounds
 */
export default function BrandLogo({
  tone = 'dark',
  showMark = true,
  className = '',
}: {
  tone?: 'dark' | 'light';
  showMark?: boolean;
  className?: string;
}) {
  const light = tone === 'light';
  return (
    <span className={`brand-logo ${className}`}>
      {showMark && (
        <img
          src={light ? '/logo-mark-light.png' : '/logo-mark-transparent.png'}
          alt=""
          width="240"
          height="173"
          className="brand-logo-mark"
        />
      )}
      <img
        src={light ? '/logo-wordmark-light.png' : '/logo-wordmark.png'}
        alt="Elemark Impex LLP"
        width="720"
        height="153"
        className="brand-logo-word"
      />
    </span>
  );
}
