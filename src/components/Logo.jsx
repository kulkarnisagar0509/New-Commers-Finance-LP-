/**
 * Newcomer Finance brand logo.
 * Renders the official horizontal logo from /public and crossfades between
 * the dark variant (for light backgrounds) and the light variant (for dark
 * backgrounds) based on the `light` prop. Both images are kept in the DOM so
 * the swap on scroll is instant and flash-free.
 *
 * Assets (in /public):
 *   - logo-dark.png   (dark logo — light backgrounds)  2181×721
 *   - logo-light.png  (light logo — dark backgrounds)  2172×724
 */
export default function Logo({ light = false, className = '', height = 38 }) {
  return (
    <a
      href="#top"
      className={`group relative inline-flex items-center ${className}`}
      aria-label="Newcomer Finance — home"
    >
      <span className="relative inline-flex items-center" style={{ height }}>
        {/* Dark variant — shown on light backgrounds */}
        <img
          src="/logo-dark.png"
          alt="Newcomer Finance"
          width={2181}
          height={721}
          draggable={false}
          loading="eager"
          className="h-full w-auto select-none transition-opacity duration-500"
          style={{ opacity: light ? 0 : 1 }}
        />
        {/* Light variant — shown on dark backgrounds, stacked for crossfade */}
        <img
          src="/logo-light.png"
          alt=""
          aria-hidden="true"
          width={2172}
          height={724}
          draggable={false}
          loading="eager"
          className="pointer-events-none absolute left-0 top-0 h-full w-auto select-none transition-opacity duration-500"
          style={{ opacity: light ? 1 : 0 }}
        />
      </span>
    </a>
  )
}