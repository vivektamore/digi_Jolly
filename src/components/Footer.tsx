/**
 * Minimal enterprise footer with copyright and solution attribution.
 */
export function Footer() {
  return (
    <footer className="w-full border-t border-light-on-primary/15 bg-brand-burgundy-dark">
      <div className="max-w-6xl mx-auto px-gutter-lg sm:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
        <p className="font-label text-label-sm text-light-on-primary/85">
          © 2026 Jolly Clamps. All Rights Reserved.
        </p>
        <p className="font-label text-label-sm text-light-on-primary/85">
          Powered by Jolly Clamps Digital Solutions
        </p>
      </div>
    </footer>
  );
}
