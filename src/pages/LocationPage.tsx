import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Compass, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';

export const LocationPage: React.FC = () => {
  return (
    <div className="bg-[var(--bg-ivory)] min-h-screen pb-20">
      <section className="marble-surface border-b border-[var(--border-hairline)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
            Find Us in South Mumbai
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
            Location &amp; Opening Hours
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-2 max-w-2xl">
            Easy-to-reach ground-level shop on Bora Bazar Street in the historic Borabazar
            Precinct, Fort.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--accent-rose-deep)] shrink-0 mt-1" />
                <div>
                  <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                    Parlour Address
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                    {SALON_INFO.address}
                  </p>
                  <p className="text-xs font-medium text-[var(--accent-cobalt)] mt-2">
                    Google Plus Code: {SALON_INFO.plusCode}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-xs font-semibold px-5 py-2.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] text-xs font-semibold text-[var(--ink-charcoal)] px-4 py-2.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--accent-cobalt)]" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[var(--accent-rose-deep)]" />
                <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                  Weekly Schedule
                </h2>
              </div>
              <ul className="space-y-2 text-sm">
                {OPENING_HOURS.map((row) => (
                  <li
                    key={row.day}
                    className="flex items-center justify-between py-2 border-b border-[var(--border-hairline)]/60 last:border-b-0"
                  >
                    <span className="font-medium text-[var(--ink-charcoal)]">{row.day}</span>
                    <span
                      className={
                        row.isClosed
                          ? 'text-[var(--accent-rose-deep)] font-semibold'
                          : 'text-[var(--ink-muted)]'
                      }
                    >
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Landmarks & Parking */}
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-[var(--accent-cobalt)]" />
                <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                  Getting Here
                </h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-muted)] list-disc pl-5">
                {SALON_INFO.directionsLandmarks.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="rounded-2xl bg-[var(--surface-blush)]/45 border border-dashed border-[var(--accent-rose)] p-3.5 text-xs text-[var(--ink-charcoal)]">
                {SALON_INFO.parkingNotePlaceholder}
              </div>
            </div>
          </div>

          {/* Right Map & Real Exterior/Interior Context */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-white)] shadow-sm">
              <iframe
                title="Simran Beauty Parlour Google Map"
                src={SALON_INFO.googleMapsEmbedUrl}
                className="w-full h-[420px] sm:h-[500px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 flex flex-col sm:flex-row items-center gap-6">
              <img
                src="/images/simran-parlour-interior-chairs-01.jpg"
                alt="Inside Simran Beauty Parlour at Shop No 01 Bora Bazar Street"
                className="w-full sm:w-40 h-32 object-cover rounded-2xl shrink-0"
                loading="lazy"
              />
              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                  Real Parlour Photo (Google Maps)
                </span>
                <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                  Spot Our Bright Ivory &amp; Blush Interior
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                  Visiting for the first time? Call{' '}
                  <a href={SALON_INFO.phoneHref} className="font-semibold text-[var(--ink-charcoal)] underline">
                    {SALON_INFO.phoneDisplay}
                  </a>{' '}
                  when you reach Bora Bazar Street and we will guide you straight to Shop No 01, or
                  reserve a slot online first.
                </p>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-charcoal)] text-white text-xs font-semibold px-4 py-2"
                >
                  Book a Visit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
