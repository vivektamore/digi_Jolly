/**
 * Hero section introducing the Jolly Clamps Digital Workplace portal.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="text-center max-w-3xl mx-auto mb-gutter-xl sm:mb-section"
    >
      <h1
        id="hero-heading"
        className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance mb-gutter-lg"
      >
        Welcome to Jolly Clamps Digital Workplace
      </h1>
      <p className="font-body text-body-md sm:text-body-lg text-light-on-primary/95 text-pretty max-w-2xl mx-auto">
        One central destination to access our smart digital applications and
        workplace solutions.
      </p>
    </section>
  );
}
