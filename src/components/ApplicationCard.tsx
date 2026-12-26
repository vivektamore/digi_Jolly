import type { ApplicationConfig, ApplicationId } from '../data/applications';

function ApplicationIcon({ id }: { id: ApplicationId }) {
  if (id === 'lms') {
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Open Book */}
        <path
          d="M14 45C14 42.7909 15.7909 41 18 41H37C38.6569 41 40 42.3431 40 44V65C40 65 33.5 62 18 62C15.7909 62 14 60.2091 14 58V45Z"
          fill="#FFFFFF"
          stroke="#0056B3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M66 45C66 42.7909 64.2091 41 62 41H43C41.3431 41 40 42.3431 40 44V65C40 65 46.5 62 62 62C64.2091 62 66 60.2091 66 58V45Z"
          fill="#D6E8FF"
          stroke="#0056B3"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M21 49H32M21 54.5H29"
          stroke="#3B82F6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M48 49H59M48 54.5H56"
          stroke="#0056B3"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Graduation Cap */}
        <path d="M40 13L68 25L40 37L12 25L40 13Z" fill="#0056B3" />
        <path
          d="M23 30V38.5C23 42.2 30.6 45 40 45C49.4 45 57 42.2 57 38.5V30"
          stroke="#003D82"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M62 28V39.5"
          stroke="#2563EB"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="62" cy="41.5" r="2.8" fill="#2563EB" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Factory Silhouette */}
      <path
        d="M13 64V35L27 43V35L41 43V25H55V64H13Z"
        fill="#FFFFFF"
        stroke="#800020"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M45 25V16H51V25"
        stroke="#800020"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Live Status Pulse */}
      <circle cx="59" cy="17" r="3" fill="#10B981" />
      <path
        d="M54 12C56.8 10.2 61.2 10.2 64 12"
        stroke="#C8102E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Analytics Performance Bars */}
      <rect x="20" y="51" width="5" height="9" rx="1.5" fill="#E11D48" />
      <rect x="28" y="46" width="5" height="14" rx="1.5" fill="#C8102E" />
      <rect x="36" y="41" width="5" height="19" rx="1.5" fill="#800020" />
      {/* Trend Line */}
      <path
        d="M19 33L30 26L39 30L49 20"
        stroke="#C8102E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Industrial Gear */}
      <circle
        cx="58"
        cy="52"
        r="11"
        fill="#FFFFFF"
        stroke="#C8102E"
        strokeWidth="2.4"
      />
      <circle cx="58" cy="52" r="4" stroke="#800020" strokeWidth="2.4" />
      <path
        d="M58 43.5V45.5M58 58.5V60.5M49.5 52H51.5M64.5 52H66.5M52 46L53.4 47.4M62.6 56.6L64 58M64 46L62.6 47.4M53.4 56.6L52 58"
        stroke="#C8102E"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface ApplicationCardProps {
  application: ApplicationConfig;
}

/**
 * Clickable enterprise application card that navigates in the same browser tab.
 */
export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <a
      href={application.launchUrl}
      aria-label={application.ariaLabel}
      className="app-card-shell group relative flex flex-col justify-between h-full rounded-card bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg sm:p-card-pad shadow-[0_14px_38px_-10px_rgba(0,0,0,0.22)] hover:shadow-[0_24px_52px_-12px_rgba(0,0,0,0.34)] transition-all duration-card-hover ease-card-hover hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-4 focus-visible:ring-offset-brand-burgundy cursor-pointer"
    >
      <div className="flex flex-col gap-gutter-lg">
        {/* Custom Application SVG Icon */}
        <div
          className={`w-20 h-20 rounded-md border flex items-center justify-center p-3.5 ${application.iconBgClass}`}
        >
          <ApplicationIcon id={application.id} />
        </div>

        {/* Title & Full Name */}
        <header className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md sm:text-headline-lg text-dark-text">
            {application.name}
          </h2>
          <p
            className={`font-label text-label-lg ${application.subtitleColorClass}`}
          >
            {application.fullName}
          </p>
        </header>

        {/* Description */}
        <p className="font-body text-body-md text-muted-text text-pretty">
          {application.description}
        </p>
      </div>

      {/* Action Button Row */}
      <footer className="mt-gutter-xl pt-gutter-lg border-t border-light-outline-variant/50 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-sm text-light-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change ${application.buttonColorClass}`}
        >
          <span>{application.buttonLabel}</span>
          <span
            className="launch-arrow inline-block transition-transform duration-arrow-shift ease-arrow-shift group-hover:translate-x-1.5"
            aria-hidden="true"
          >
            →
          </span>
        </span>
        <span className="font-mono text-mono-sm text-muted-text">
          {application.portLabel}
        </span>
      </footer>
    </a>
  );
}

/**
 * Locked application slot matching the approved 2x2 Stitch grid layout.
 */
export function LockedApplicationCard() {
  return (
    <div
      aria-disabled="true"
      aria-label="Locked Application"
      className="relative flex items-center justify-center min-h-[240px] sm:min-h-[300px] h-full rounded-card bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg sm:p-card-pad shadow-[0_14px_38px_-10px_rgba(0,0,0,0.22)] cursor-not-allowed select-none"
    >
      <div className="w-28 h-28 rounded-xl bg-card-surface border border-light-outline-variant/50 flex items-center justify-center">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16"
          aria-hidden="true"
        >
          <path
            d="M21 28V21C21 14.9249 25.9249 10 32 10C38.0751 10 43 14.9249 43 21V28"
            stroke="#697386"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x="14"
            y="28"
            width="36"
            height="26"
            rx="6"
            fill="#697386"
            fillOpacity="0.14"
            stroke="#697386"
            strokeWidth="4"
          />
          <circle cx="32" cy="39" r="3.5" fill="#697386" />
          <path
            d="M32 42.5V47"
            stroke="#697386"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
