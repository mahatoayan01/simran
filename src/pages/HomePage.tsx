import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  FAQS,
  GALLERY_ITEMS,
  GalleryItem,
  INSTAGRAM_POSTS,
  OPENING_HOURS,
  PACKAGES,
  REAL_REVIEWS,
  SALON_INFO,
  SERVICES,
  TEAM_MEMBERS,
} from '../data/salonData';
import { useSalon } from '../context/SalonContext';
import { Reveal } from '../components/Reveal';

export const HomePage: React.FC = () => {
  const { selectedServiceIds, toggleServiceSelection } = useSalon();
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const popularServices = SERVICES.filter((s) => s.popular).slice(0, 6);
  const galleryCategories = ['All', 'Parlour Interior', 'Hair & Spa', 'Skin & Brows', 'Nails', 'Bridal'];
  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  return (
    <div>
      {/* 1. EDITORIAL ASYMMETRIC HERO */}
      <section className="marble-surface border-b border-[var(--border-hairline)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[var(--surface-white)] border border-[var(--border-hairline)] px-4 py-1.5 text-xs font-medium text-[var(--ink-charcoal)] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-rose)]" />
                <span className="font-devanagari">{SALON_INFO.devanagariName}</span>
                <span className="text-[var(--ink-muted)]">· Bora Bazar, Fort</span>
              </div>

              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--ink-charcoal)] leading-[1.06]">
                Warm, Honest{' '}
                <span className="italic text-[var(--accent-rose-deep)]">Beauty Care</span> in the
                Heart of Fort.
              </h1>

              <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-xl">
                A calm, spotless neighbourhood parlour on Bora Bazar Street led by{' '}
                <strong className="font-semibold text-[var(--ink-charcoal)]">Karishma mam</strong>—loved
                across South Mumbai for everyday brow threading, haircuts, glowing facials, hygienic
                waxing, and thoughtful bridal prep at pocket-friendly prices.
              </p>

              {/* Dual Pill CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-sm font-semibold px-7 py-3.5 shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 text-[var(--accent-mustard)]" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-white)] hover:bg-[var(--surface-blush)]/60 border border-[var(--ink-charcoal)]/20 text-[var(--ink-charcoal)] text-sm font-semibold px-6 py-3.5 transition-colors"
                >
                  <span>Explore Services</span>
                </Link>
              </div>

              {/* Real Google Rating Proof Bar */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] px-4 py-2.5 shadow-2xs hover:border-[var(--accent-cobalt)]/50 transition-colors"
                >
                  <div className="flex items-center gap-1 text-[var(--accent-mustard)]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--accent-mustard)]" />
                    ))}
                  </div>
                  <div className="text-xs leading-tight">
                    <span className="font-bold text-[var(--ink-charcoal)] text-sm">
                      {SALON_INFO.rating}★ on Google
                    </span>
                    <span className="block text-[var(--ink-muted)]">
                      {SALON_INFO.totalReviews} verified customer reviews
                    </span>
                  </div>
                </a>

                <div className="text-xs text-[var(--ink-muted)] leading-snug">
                  <span className="font-semibold text-[var(--ink-charcoal)] block">
                    Tue–Sun · 10:30 AM – 8:30 PM
                  </span>
                  <span>Closed Mondays · Call {SALON_INFO.phoneDisplay}</span>
                </div>
              </div>
            </div>

            {/* Hero Visual — Arched Real Interior Frame + Overlapping Inset */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-lg">
                {/* Decorative Rose Aura */}
                <div className="absolute -inset-4 rounded-full bg-[var(--surface-blush)]/70 blur-2xl -z-10" />

                {/* Primary Arched Frame (Real Maps Interior Photo 1) */}
                <div className="arch-frame overflow-hidden border-4 border-[var(--surface-white)] shadow-2xl bg-[var(--bg-marble)] aspect-[4/5] relative">
                  <img
                    src="/images/simran-parlour-interior-chairs-01.jpg"
                    alt="Simran Beauty Parlour interior styling chairs, arched mirrors, and blush curtains in Fort Mumbai"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--ink-charcoal)]/85 backdrop-blur-sm text-white text-[11px] font-medium px-3.5 py-1 whitespace-nowrap">
                    Real Parlour Photo · Google Maps
                  </div>
                </div>

                {/* Overlapping Inset Card (Real Maps Interior Photo 2) */}
                <div className="hidden sm:block absolute -left-8 bottom-8 w-44 rounded-2xl overflow-hidden border-4 border-[var(--surface-white)] shadow-xl bg-[var(--surface-white)] animate-gentle-float">
                  <img
                    src="/images/simran-parlour-interior-washroom-02.jpg"
                    alt="Curtained hair-wash area and cobalt blue floor inside Simran Beauty Parlour"
                    className="w-full h-36 object-cover"
                    loading="lazy"
                  />
                  <div className="p-2.5 text-[11px] leading-tight bg-[var(--surface-white)]">
                    <span className="font-semibold text-[var(--ink-charcoal)] block">
                      Back Wash &amp; Steamer
                    </span>
                    <span className="text-[var(--ink-muted)]">Curtained privacy zone</span>
                  </div>
                </div>

                {/* Cobalt Hours Pill */}
                <div className="absolute -right-2 sm:-right-4 top-14 rounded-2xl bg-[var(--accent-cobalt)] text-white px-4 py-2.5 shadow-xl border border-white/20">
                  <p className="text-[10px] uppercase tracking-widest text-[var(--accent-mustard)] font-semibold">
                    Fort, Mumbai 400001
                  </p>
                  <p className="text-xs font-medium mt-0.5">Walk-ins &amp; Bookings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN HAIRLINE USP STRIP */}
      <section className="bg-[var(--surface-white)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
            {[
              {
                title: 'Led by Karishma Mam',
                desc: 'Praised on Maps for gentle, cooperative care and personal attention.',
                badge: 'Owner-Led Studio',
              },
              {
                title: 'Pocket-Friendly Rates',
                desc: 'Honest Fort neighbourhood pricing—quality self-care without overcharging.',
                badge: 'Customer Value',
              },
              {
                title: 'Clean & Curtained Space',
                desc: 'Bright marble walls, sanitized tools, and a private back wash & spa lounge.',
                badge: 'Hygienic Care',
              },
              {
                title: 'Everyday to Bridal',
                desc: 'Quick 15-min brow threading to complete wedding & festive preparation.',
                badge: '6 Core Categories',
              },
            ].map((usp) => (
              <div key={usp.title} className="py-7 px-4 sm:px-6">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-rose-deep)]">
                  {usp.badge}
                </span>
                <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)] mt-1">
                  {usp.title}
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1.5 leading-relaxed">{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-16 lg:py-24 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Real Interior Bento */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="rounded-3xl overflow-hidden border border-[var(--border-hairline)] shadow-sm bg-white col-span-2 aspect-[16/11]">
                  <img
                    src="/images/simran-parlour-interior-washroom-02.jpg"
                    alt="Full interior of Simran Beauty Parlour showing cobalt floor and styling stations"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl bg-[var(--surface-blush)]/70 border border-[var(--accent-rose)]/40 p-4">
                  <p className="font-serif-display text-3xl font-semibold text-[var(--ink-charcoal)]">
                    4.7★
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-1">
                    59 five-star reviews out of 64 on Google Maps
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--accent-cobalt)] text-white p-4">
                  <p className="font-serif-display text-2xl font-semibold">Tue – Sun</p>
                  <p className="text-xs text-white/80 mt-1">10:30 AM to 8:30 PM · Mon Closed</p>
                </div>
              </div>

              {/* Editorial Story */}
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
                  About the Parlour
                </p>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] leading-tight">
                  {SALON_INFO.storyTitle}
                </h2>
                {SALON_INFO.storyParagraphs.map((para, idx) => (
                  <p key={idx} className="text-base text-[var(--ink-muted)] leading-relaxed">
                    {para}
                  </p>
                ))}

                {/* Review Topic Chips from Google Maps */}
                <div className="pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-charcoal)] mb-2.5">
                    What clients highlight most on Google Maps:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SALON_INFO.reviewTopics.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-white)] border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-charcoal)]"
                      >
                        <Sparkles className="w-3 h-3 text-[var(--accent-mustard)]" />
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clear Editable Placeholder Cue */}
                <div className="rounded-2xl bg-[var(--surface-blush)]/45 border border-dashed border-[var(--accent-rose)] px-4 py-3 text-xs text-[var(--ink-charcoal)]">
                  <strong>Editable Placeholder:</strong> {SALON_INFO.storyPlaceholderNote}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. POPULAR SERVICES (PILL-ARCHED CARDS) */}
      <section className="py-16 lg:py-24 bg-[var(--surface-white)] border-y border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
                Parlour Menu
              </p>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
                Popular Everyday &amp; Bridal Services
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-2 max-w-2xl">
                Categories reflect services verified in real client reviews. Prices shown are editable
                placeholder starting rates aligned with typical Maps visit bands (₹1–500, ₹200–400,
                ₹2,000–2,500).
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--ink-charcoal)]/20 bg-[var(--bg-ivory)] hover:bg-[var(--surface-blush)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-charcoal)] shrink-0 transition-colors"
            >
              <span>View All {SERVICES.length} Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularServices.map((srv, idx) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              return (
                <Reveal key={srv.id} delayMs={idx * 60}>
                  <article className="group rounded-3xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] p-4 flex flex-col h-full hover:shadow-lg transition-all duration-300">
                    <div className="arch-card-img overflow-hidden aspect-[4/3] relative bg-[var(--bg-marble)]">
                      <img
                        src={srv.image}
                        alt={srv.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[var(--surface-white)]/90 backdrop-blur-xs text-[10px] font-semibold px-2.5 py-1 text-[var(--ink-charcoal)]">
                        {srv.category}
                      </span>
                      {srv.isSampleImage && (
                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[var(--ink-charcoal)]/75 text-white text-[10px] px-2.5 py-0.5">
                          Sample Image
                        </span>
                      )}
                    </div>

                    <div className="pt-4 px-1 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)] leading-snug">
                            {srv.name}
                          </h3>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                          {srv.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[var(--accent-cobalt)]">
                            {srv.priceLabel}
                          </p>
                          <p className="text-[11px] text-[var(--ink-muted)] inline-flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" /> {srv.duration}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleServiceSelection(srv.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'bg-[#1f7a4c] text-white'
                              : 'bg-[var(--ink-charcoal)] hover:bg-[var(--accent-cobalt)] text-white'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" /> Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PACKAGES & OFFERS (MATTE-BLACK CONTRAST BAND) */}
      <section className="py-16 lg:py-24 bg-[var(--ink-charcoal)] text-[#f6f2ea]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-mustard)]">
              Curated Combos &amp; Bridal Prep
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white mt-1">
              Packages &amp; Seasonal Offers
            </h2>
            <p className="text-sm text-white/70 mt-2">
              Note: Package names, inclusions, and prices below are editable{' '}
              <strong className="text-[var(--accent-rose)]">placeholders</strong>—replace them with
              your exact parlour combos in <code className="text-white/90">salonData.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delayMs={idx * 75}>
                <div className="rounded-3xl bg-white/[0.05] border border-white/15 overflow-hidden flex flex-col h-full hover:border-[var(--accent-rose)]/70 transition-colors">
                  <div className="h-48 relative overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[var(--accent-mustard)] text-[var(--ink-charcoal)] text-[10px] font-bold uppercase tracking-wider px-3 py-1">
                      {pkg.badge}
                    </span>
                    {pkg.isSampleImage && (
                      <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 text-white text-[10px] px-2.5 py-0.5">
                        Sample Image
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <p className="text-xs text-[var(--accent-rose)] font-medium">{pkg.subtitle}</p>
                      <h3 className="font-serif-display text-3xl font-semibold text-white mt-1">
                        {pkg.title}
                      </h3>
                      <p className="text-sm font-semibold text-[var(--accent-mustard)] mt-2">
                        {pkg.priceLabel} · {pkg.duration}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-white/80">
                        {pkg.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[var(--accent-rose)] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/book"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--surface-blush)] hover:bg-white text-[var(--ink-charcoal)] text-sm font-semibold py-3 px-5 transition-colors"
                    >
                      <span>Inquire / Book Package</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORK & PARLOUR GALLERY */}
      <section id="gallery" className="py-16 lg:py-24 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
                Inside &amp; Lookbook
              </p>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
                Parlour &amp; Sample Work Gallery
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-1.5">
                Real Google Maps interior photos are clearly badged; sample service images show where
                to upload your own client portfolio later.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  galleryFilter === cat
                    ? 'bg-[var(--accent-cobalt)] text-white'
                    : 'bg-[var(--surface-white)] border border-[var(--border-hairline)] text-[var(--ink-charcoal)] hover:bg-[var(--surface-blush)]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left rounded-2xl overflow-hidden bg-[var(--surface-white)] border border-[var(--border-hairline)] shadow-2xs hover:shadow-md transition-all"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-[var(--bg-marble)]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-full text-[10px] font-semibold px-2.5 py-1 ${
                      item.isSampleImage
                        ? 'bg-[var(--ink-charcoal)]/80 text-white'
                        : 'bg-[var(--accent-cobalt)] text-white'
                    }`}
                  >
                    {item.sourceLabel}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="font-serif-display text-xl font-semibold text-[var(--ink-charcoal)]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-1 line-clamp-2">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEET THE TEAM (NO FAKE STOCK PEOPLE PHOTOS) */}
      <section className="py-16 lg:py-24 bg-[var(--surface-white)] border-y border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
              Friendly Hands
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
              Meet Our Parlour Team
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-2">
              Karishma mam is directly praised by customers on Google Maps. Additional team cards
              below are neutral placeholders ready for real staff names and bios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-3xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] p-6 flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center font-serif-display text-2xl font-bold border-2 ${
                        member.verifiedFromMaps
                          ? 'bg-[var(--surface-blush)] border-[var(--accent-rose)] text-[var(--ink-charcoal)]'
                          : 'bg-[var(--surface-white)] border-[var(--border-hairline)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {member.initials}
                    </div>
                    {member.verifiedFromMaps ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-cobalt)] text-white text-[10px] font-semibold px-3 py-1">
                        <ShieldCheck className="w-3 h-3 text-[var(--accent-mustard)]" />
                        Mentioned in Maps Reviews
                      </span>
                    ) : (
                      <span className="rounded-full bg-[var(--surface-blush)] text-[var(--accent-rose-deep)] text-[10px] font-semibold px-3 py-1">
                        Placeholder Slot
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)] mt-4">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--accent-rose-deep)] uppercase tracking-wider mt-0.5">
                    {member.role}
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] mt-3 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-hairline)]">
                  {member.specialties.map((sp) => (
                    <span
                      key={sp}
                      className="rounded-full bg-[var(--surface-white)] border border-[var(--border-hairline)] px-3 py-1 text-[11px] font-medium text-[var(--ink-charcoal)]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REAL GOOGLE MAPS REVIEWS */}
      <section id="reviews" className="py-16 lg:py-24 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
                Verified Google Maps Feedback
              </p>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
                What Fort Regulars Say
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-2">
                Every testimonial below is an exact, real review published on Simran Beauty Parlour’s
                Google Maps listing.
              </p>
            </div>

            {/* Honest Star Breakdown Box */}
            <div className="lg:col-span-5 rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5 shadow-2xs">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-serif-display text-4xl font-bold text-[var(--ink-charcoal)]">
                    {SALON_INFO.rating}★
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {SALON_INFO.totalReviews} Google reviews
                  </p>
                </div>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-cobalt)] text-white text-xs font-semibold px-4 py-2 hover:bg-[var(--accent-cobalt-deep)] transition-colors"
                >
                  <span>Read All on Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="mt-4 space-y-1.5">
                {SALON_INFO.ratingBreakdown.map((row) => {
                  const pct = Math.round((row.count / SALON_INFO.totalReviews) * 100);
                  return (
                    <div key={row.stars} className="flex items-center gap-2 text-xs">
                      <span className="w-8 font-medium text-[var(--ink-charcoal)]">{row.stars}★</span>
                      <div className="flex-1 h-2 rounded-full bg-[var(--bg-marble)] overflow-hidden">
                        <div
                          className="h-full bg-[var(--accent-mustard)] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-7 text-right text-[var(--ink-muted)]">{row.count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REAL_REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[var(--accent-mustard)]">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[var(--accent-mustard)]" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[var(--ink-muted)]">{rev.relativeDate}</span>
                  </div>
                  <p className="text-sm text-[var(--ink-charcoal)] mt-3 leading-relaxed">
                    “{rev.text}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                  <cite className="not-italic text-xs font-semibold text-[var(--ink-charcoal)]">
                    — {rev.author}
                  </cite>
                  <div className="flex flex-wrap gap-1.5">
                    {rev.priceTag && (
                      <span className="rounded-full bg-[var(--surface-blush)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--ink-charcoal)]">
                        {rev.priceTag}
                      </span>
                    )}
                    {rev.serviceTags?.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-2.5 py-0.5 text-[10px] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM PREVIEW (CLEARLY LABELED PLACEHOLDER HANDLE) */}
      <section className="py-16 bg-[var(--surface-white)] border-y border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
                Social Feed Preview
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[var(--ink-charcoal)] mt-1">
                Follow Our Fort Studio
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                Instagram was not listed on Google Maps—replace{' '}
                <code className="text-[var(--ink-charcoal)] font-semibold">
                  {SALON_INFO.instagramHandle}
                </code>{' '}
                with your real handle in <code className="text-[var(--ink-charcoal)]">salonData.ts</code>.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-blush)] hover:bg-[var(--accent-rose)]/30 text-[var(--ink-charcoal)] text-xs font-semibold px-4 py-2.5 self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4 text-[var(--accent-rose-deep)]" />
              <span>{SALON_INFO.instagramHandle} (Placeholder)</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_POSTS.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-ivory)]"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-[var(--ink-charcoal)]/80 text-white text-[10px] font-medium px-2.5 py-0.5">
                    {post.tag}
                  </span>
                </div>
                <p className="p-3 text-xs text-[var(--ink-muted)] leading-snug">{post.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ & OPENING HOURS TEASER */}
      <section className="py-16 lg:py-24 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* FAQ Accordion */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
                Good to Know
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[var(--ink-charcoal)]">
                Frequently Asked Questions
              </h2>
              <div className="pt-2 space-y-3">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-semibold text-sm text-[var(--ink-charcoal)]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--ink-muted)] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-[var(--ink-muted)] leading-relaxed border-t border-[var(--border-hairline)]/60 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hours & Quick Visit Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-cobalt)]">
                    Visit Bora Bazar Street
                  </p>
                  <h3 className="font-serif-display text-3xl font-semibold text-[var(--ink-charcoal)] mt-1">
                    Opening Hours
                  </h3>
                </div>

                <ul className="space-y-2.5 text-sm">
                  {OPENING_HOURS.map((row) => (
                    <li
                      key={row.day}
                      className="flex items-center justify-between py-1.5 border-b border-[var(--border-hairline)]/60 last:border-b-0"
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

                <div className="rounded-2xl bg-[var(--bg-ivory)] p-4 text-xs text-[var(--ink-muted)] space-y-2">
                  <p className="flex items-start gap-2 text-[var(--ink-charcoal)] font-medium">
                    <MapPin className="w-4 h-4 text-[var(--accent-rose-deep)] shrink-0 mt-0.5" />
                    <span>{SALON_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[var(--accent-cobalt)] shrink-0" />
                    <a href={SALON_INFO.phoneHref} className="font-semibold hover:underline">
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/book"
                    className="flex-1 text-center rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-sm font-semibold py-3 px-5 transition-colors"
                  >
                    Book Online
                  </Link>
                  <Link
                    to="/location"
                    className="rounded-full border border-[var(--border-hairline)] hover:bg-[var(--surface-blush)]/60 text-[var(--ink-charcoal)] text-sm font-semibold py-3 px-5 transition-colors"
                  >
                    Map &amp; Directions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-xl w-full rounded-3xl overflow-hidden bg-[var(--surface-white)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-[var(--ink-charcoal)]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                  {lightboxItem.sourceLabel}
                </span>
                <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)] mt-0.5">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] mt-1">{lightboxItem.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
