import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Plus, Search, Sparkles } from 'lucide-react';
import { SALON_INFO, SERVICE_CATEGORIES, SERVICES, ServiceCategory } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const ServicesPage: React.FC = () => {
  const { selectedServiceIds, selectedServices, toggleServiceSelection } = useSalon();
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return SERVICES.filter((srv) => {
      const matchesCat = activeCategory === 'All' || srv.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        srv.name.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalSelectedEstimate = selectedServices.reduce((sum, s) => sum + s.startingPrice, 0);

  return (
    <div className="bg-[var(--bg-ivory)] min-h-screen pb-24">
      {/* Header Banner */}
      <section className="marble-surface border-b border-[var(--border-hairline)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
              Curated From Real Client Visits
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[var(--ink-charcoal)]">
              Services &amp; Menu
            </h1>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Showing only the categories verified in Simran Beauty Parlour’s Google Maps reviews
              (Hair, Skin, Waxing &amp; Threading, Nails, Spa, and Bridal). Rates marked{' '}
              <span className="font-semibold text-[var(--ink-charcoal)]">(Placeholder)</span> are
              editable starter estimates matching the salon’s pocket-friendly price bands (
              {SALON_INFO.priceBandsObservedOnMaps.join(', ')}).
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === 'All'
                  ? 'bg-[var(--accent-cobalt)] text-white'
                  : 'bg-[var(--surface-white)] border border-[var(--border-hairline)] text-[var(--ink-charcoal)] hover:bg-[var(--surface-blush)]/50'
              }`}
            >
              All ({SERVICES.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => {
              const count = SERVICES.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'bg-[var(--accent-cobalt)] text-white'
                      : 'bg-[var(--surface-white)] border border-[var(--border-hairline)] text-[var(--ink-charcoal)] hover:bg-[var(--surface-blush)]/50'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facial, threading, haircut..."
              className="w-full rounded-full bg-[var(--surface-white)] border border-[var(--border-hairline)] pl-10 pr-4 py-2.5 text-sm text-[var(--ink-charcoal)] focus:outline-none focus:border-[var(--accent-cobalt)]"
            />
          </div>
        </div>

        {/* Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-[var(--surface-white)] rounded-3xl border border-[var(--border-hairline)] mt-8">
            <Sparkles className="w-8 h-8 text-[var(--accent-rose)] mx-auto mb-3" />
            <p className="font-serif-display text-2xl text-[var(--ink-charcoal)]">
              No matching services found
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[var(--accent-cobalt)] text-white text-xs font-semibold px-5 py-2.5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
            {filteredServices.map((srv) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              return (
                <article
                  key={srv.id}
                  className={`rounded-3xl bg-[var(--surface-white)] border p-4 flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-[var(--accent-cobalt)] ring-2 ring-[var(--accent-cobalt)]/15 shadow-md'
                      : 'border-[var(--border-hairline)] hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="arch-card-img overflow-hidden aspect-[4/3] relative bg-[var(--bg-marble)]">
                      <img
                        src={srv.image}
                        alt={srv.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[var(--surface-white)]/95 text-[10px] font-semibold px-3 py-1 text-[var(--ink-charcoal)]">
                        {srv.category}
                      </span>
                      {srv.isSampleImage && (
                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 text-white text-[10px] px-2.5 py-0.5">
                          Sample Image
                        </span>
                      )}
                    </div>

                    <div className="pt-4 px-1">
                      <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                        {srv.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3 px-1">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[var(--accent-cobalt)]">
                        {srv.priceLabel}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1 mt-0.5">
                        <Clock className="w-3.5 h-3.5" /> {srv.duration}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleServiceSelection(srv.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'bg-[#1f7a4c] text-white'
                          : 'bg-[var(--ink-charcoal)] hover:bg-[var(--accent-cobalt)] text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Added to Booking
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" /> Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Selected Services Sticky Summary Bar */}
      {selectedServices.length > 0 && (
        <div className="fixed bottom-16 md:bottom-6 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-[var(--ink-charcoal)] text-white px-5 py-3.5 shadow-2xl border border-white/15 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[var(--accent-mustard)] font-semibold">
              {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} selected
            </p>
            <p className="text-sm font-medium">
              Est. from ₹{totalSelectedEstimate.toLocaleString('en-IN')} (Placeholder rates)
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-blush)] hover:bg-white text-[var(--ink-charcoal)] text-xs sm:text-sm font-semibold px-5 py-2.5 shrink-0 transition-colors"
          >
            <span>Continue to Book</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
};
