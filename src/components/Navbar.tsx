import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CalendarHeart, MapPin, Menu, Phone, ShieldCheck, Sparkles, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, isOwnerAuthenticated } = useSalon();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Location', to: '/location' },
    { label: 'Contact', to: '/contact' },
    {
      label: isOwnerAuthenticated ? 'Dashboard' : 'Owner Login',
      to: isOwnerAuthenticated ? '/owner/dashboard' : '/owner/login',
    },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-[var(--accent-cobalt)] underline decoration-[var(--accent-rose)] decoration-2 underline-offset-8'
        : 'text-[var(--ink-charcoal)]/80 hover:text-[var(--ink-charcoal)]'
    }`;

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Heritage Announcement Bar */}
      <div className="bg-[var(--ink-charcoal)] text-[#f6f2ea] text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#f6f2ea]/90">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-mustard)] shrink-0" />
            <span className="truncate">
              Bora Bazar St, Fort, Mumbai · <strong className="font-medium text-white">Tue–Sun 10:30 AM – 8:30 PM</strong>{' '}
              <span className="text-[var(--accent-rose)]">(Closed Mon)</span>
            </span>
          </div>
          <a
            href={SALON_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-[var(--accent-mustard)] hover:text-white transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{SALON_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Hairline Navigation */}
      <nav className="bg-[var(--bg-ivory)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
            <div className="w-10 h-10 rounded-full bg-[var(--surface-blush)] border border-[var(--accent-rose)]/60 flex items-center justify-center text-[var(--ink-charcoal)] shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-[var(--accent-rose-deep)]" />
            </div>
            <div className="leading-tight">
              <span className="font-serif-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-charcoal)] block">
                {SALON_INFO.name}
              </span>
              <span className="font-devanagari text-[11px] text-[var(--ink-muted)] tracking-wide block">
                {SALON_INFO.devanagariName} · Fort, Mumbai
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-sm font-medium px-5 py-2.5 shadow-sm transition-all"
            >
              <CalendarHeart className="w-4 h-4 text-[var(--accent-mustard)]" />
              <span>Book Now</span>
              {selectedServices.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[var(--accent-mustard)] text-[var(--ink-charcoal)] text-xs font-bold">
                  {selectedServices.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-white)] text-[var(--ink-charcoal)]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--surface-white)] px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--surface-blush)] text-[var(--ink-charcoal)]'
                      : 'text-[var(--ink-charcoal)]/80 hover:bg-[var(--bg-ivory)]'
                  }`
                }
              >
                <span>{item.label}</span>
                {item.to.startsWith('/owner') && <ShieldCheck className="w-4 h-4 text-[var(--accent-cobalt)]" />}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-cobalt)] text-white text-sm font-medium px-5 py-3"
            >
              <CalendarHeart className="w-4 h-4 text-[var(--accent-mustard)]" />
              <span>
                Book Appointment {selectedServices.length > 0 ? `(${selectedServices.length})` : ''}
              </span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};
