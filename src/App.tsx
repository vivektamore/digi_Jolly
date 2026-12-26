import {
  ApplicationCard,
  LockedApplicationCard,
} from './components/ApplicationCard';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { APPLICATIONS, LOCKED_SLOTS_COUNT } from './data/applications';

export function App() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Subtle Ambient Background & Abstract Geometric Patterns */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-brand-burgundy/55 blur-3xl opacity-80" />
        <div className="absolute -bottom-32 -right-32 w-[580px] h-[580px] rounded-full bg-brand-burgundy-dark/60 blur-3xl opacity-80" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="jc-geo-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#jc-geo-grid)" />
        </svg>
        <svg
          className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 w-[960px] h-[420px] opacity-[0.12]"
          viewBox="0 0 960 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="480"
            cy="180"
            r="240"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="480" cy="180" r="340" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </div>

      <Navbar />

      {/* Main Content */}
      <main
        id="home"
        className="flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto px-gutter-lg sm:px-gutter-xl py-gutter-xl sm:py-section"
      >
        <Hero />

        {/* Application Cards Section */}
        <section
          id="applications"
          aria-label="Company Applications"
          className="w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-card-gap items-stretch">
            {APPLICATIONS.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
              />
            ))}
            {Array.from({ length: LOCKED_SLOTS_COUNT }).map((_, index) => (
              <LockedApplicationCard key={`locked-${index}`} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
