import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Instagram, MapPin, Phone, Star } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--ink-charcoal)] text-[#f6f2ea] pt-16 pb-28 md:pb-12 border-t-4 border-[var(--accent-rose)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div>
              <p className="font-devanagari text-xs tracking-wider text-[var(--accent-rose)] uppercase">
                {SALON_INFO.devanagariName}
              </p>
              <h3 className="font-serif-display text-3xl font-semibold text-white mt-1">
                {SALON_INFO.name}
              </h3>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              A friendly, pocket-friendly neighbourhood beauty parlour on Bora Bazar Street, Fort,
              led by Karishma mam.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-xs">
              <Star className="w-3.5 h-3.5 fill-[var(--accent-mustard)] text-[var(--accent-mustard)]" />
              <span className="font-semibold text-white">{SALON_INFO.rating}★</span>
              <span className="text-white/70">across {SALON_INFO.totalReviews} Google reviews</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif-display text-xl font-semibold text-white mb-4">
              Explore Parlour
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[var(--accent-mustard)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[var(--accent-mustard)] transition-colors">
                  Services &amp; Rates
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[var(--accent-mustard)] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-[var(--accent-mustard)] transition-colors">
                  Directions &amp; Map
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--accent-mustard)] transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
              <li>
                <Link to="/owner/login" className="hover:text-[var(--accent-rose)] transition-colors">
                  Owner Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif-display text-xl font-semibold text-white mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-1.5 text-sm">
              {OPENING_HOURS.map((item) => (
                <li key={item.day} className="flex items-center justify-between gap-4">
                  <span className="text-white/75">{item.day}</span>
                  <span
                    className={
                      item.isClosed ? 'text-[var(--accent-rose)] font-medium' : 'text-white/95'
                    }
                  >
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-4">
            <h4 className="font-serif-display text-xl font-semibold text-white">
              Visit Us in Fort
            </h4>
            <p className="text-sm text-white/75 flex items-start gap-2.5 leading-relaxed">
              <MapPin className="w-4 h-4 text-[var(--accent-rose)] shrink-0 mt-1" />
              <span>{SALON_INFO.address}</span>
            </p>
            <p className="text-sm">
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[var(--accent-mustard)] hover:text-white transition-colors font-medium"
              >
                <Phone className="w-4 h-4" />
                <span>{SALON_INFO.phoneDisplay}</span>
              </a>
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-xs font-medium px-3.5 py-2 transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3.5 py-2 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
                <span>{SALON_INFO.instagramHandle} (Placeholder)</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.name} · Bora Bazar St, Fort, Mumbai 400001
          </p>
          <p>
            Demo website — real salon profile &amp; reviews from Google Maps; marked sample images &amp; placeholder rates are editable in one data file.
          </p>
        </div>
      </div>
    </footer>
  );
};
