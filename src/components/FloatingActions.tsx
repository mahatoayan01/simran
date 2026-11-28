import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarHeart, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const FloatingActions: React.FC = () => {
  const { selectedServices } = useSalon();
  const { pathname } = useLocation();
  const isOwnerArea = pathname.startsWith('/owner');

  if (isOwnerArea) return null;

  const whatsappText = encodeURIComponent(
    `Hello Simran Beauty Parlour (Fort), I would like to inquire about booking an appointment.`,
  );
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${whatsappText}`;

  return (
    <>
      {/* Floating WhatsApp & Call Cluster */}
      <div className="fixed right-4 bottom-20 md:bottom-6 z-40 flex flex-col gap-2.5 items-end">
        <a
          href={SALON_INFO.phoneHref}
          aria-label={`Call ${SALON_INFO.name}`}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-charcoal)] text-white px-4 py-2.5 text-xs font-medium shadow-lg border border-white/15 hover:bg-[var(--accent-cobalt)] transition-colors"
        >
          <Phone className="w-4 h-4 text-[var(--accent-mustard)]" />
          <span className="hidden sm:inline">Call {SALON_INFO.phoneDisplay}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Message on WhatsApp"
          title="WhatsApp (Placeholder number — uses salon phone)"
          className="inline-flex items-center gap-2 rounded-full bg-[#1f7a4c] hover:bg-[#18603c] text-white px-4 py-3 text-xs sm:text-sm font-semibold shadow-xl transition-transform hover:scale-105"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Sticky Mobile Book Now Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--surface-white)]/95 backdrop-blur-md border-t border-[var(--border-hairline)] px-4 py-2.5 shadow-[0_-8px_24px_rgba(26,27,31,0.08)]">
        <div className="flex items-center justify-between gap-3">
          <a
            href={SALON_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-charcoal)]"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--accent-cobalt)]" />
            <span>Call</span>
          </a>
          <Link
            to="/book"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-cobalt)] text-white text-sm font-semibold py-2.5 px-5 shadow-sm"
          >
            <CalendarHeart className="w-4 h-4 text-[var(--accent-mustard)]" />
            <span>
              Book Now {selectedServices.length > 0 ? `(${selectedServices.length})` : ''}
            </span>
          </Link>
        </div>
      </div>
    </>
  );
};
