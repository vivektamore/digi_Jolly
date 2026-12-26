import jollyClampsLogo from '../assets/jolly-clamps-logo.png';

/**
 * Sticky enterprise navigation bar featuring the official Jolly Clamps logo,
 * portal title, and internal portal status badge.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-30 w-full bg-brand-burgundy/95 backdrop-blur-xl border-b border-light-on-primary/15 shadow-sm">
      <div className="max-w-6xl mx-auto px-gutter-lg sm:px-gutter-xl h-24 sm:h-28 flex items-center justify-between gap-gutter-md">
        {/* Left: Official Logo + Digital Workplace */}
        <a
          href="#home"
          className="flex items-center gap-gutter-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary rounded-DEFAULT"
        >
          <span className="inline-flex items-center justify-center shrink-0">
            <img
              src={jollyClampsLogo}
              alt="Jolly Clamps"
              className="h-14 sm:h-16 w-auto object-contain brightness-0 invert"
            />
          </span>
          <span className="font-headline text-label-lg sm:text-title-lg text-light-on-primary tracking-tight">
            Digital Workplace
          </span>
        </a>

        {/* Right: Green Internal Portal Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-gutter-md sm:gap-gutter-xl"
        >
          <span
            role="status"
            className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-brand-burgundy-dark/70 border border-light-on-primary/20 shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full bg-status-online"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm text-light-on-primary whitespace-nowrap">
              Internal Portal
            </span>
          </span>
        </nav>
      </div>
    </header>
  );
}
