import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Service Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Simran Beauty Parlour (Fort), I have a question regarding ${topic}.`,
  )}`;

  return (
    <div className="bg-[var(--bg-ivory)] min-h-screen pb-20">
      <section className="marble-surface border-b border-[var(--border-hairline)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
            Get in Touch
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
            Contact Simran Beauty Parlour
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-2 max-w-2xl">
            Call us directly for same-day walk-in availability, bridal trial inquiries, or custom
            service quotes.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 space-y-4">
              <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                Direct Parlour Contacts
              </h2>

              <a
                href={SALON_INFO.phoneHref}
                className="flex items-center gap-4 rounded-2xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] p-4 hover:border-[var(--accent-cobalt)] transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-[var(--accent-cobalt)] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                    Phone (Verified on Google Maps)
                  </p>
                  <p className="text-base font-bold text-[var(--ink-charcoal)]">
                    {SALON_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] p-4 hover:border-[#1f7a4c] transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-[#1f7a4c] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1f7a4c]">
                    WhatsApp Chat (Placeholder link via phone)
                  </p>
                  <p className="text-sm font-semibold text-[var(--ink-charcoal)]">
                    Message +{SALON_INFO.whatsappNumber}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-[var(--bg-ivory)] border border-dashed border-[var(--accent-rose)] p-4">
                <div className="w-11 h-11 rounded-full bg-[var(--surface-blush)] text-[var(--accent-rose-deep)] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose-deep)]">
                    Email (Placeholder)
                  </p>
                  <p className="text-sm font-medium text-[var(--ink-charcoal)]">
                    {SALON_INFO.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-[var(--bg-ivory)] border border-dashed border-[var(--accent-rose)] p-4">
                <div className="w-11 h-11 rounded-full bg-[var(--surface-blush)] text-[var(--accent-rose-deep)] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose-deep)]">
                    Instagram / Social (Placeholder)
                  </p>
                  <p className="text-sm font-medium text-[var(--ink-charcoal)]">
                    {SALON_INFO.instagramHandle} — update in salonData.ts
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[var(--ink-charcoal)] text-white p-6 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--accent-mustard)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">{SALON_INFO.name}</p>
                  <p className="text-xs text-white/75 mt-1 leading-relaxed">{SALON_INFO.address}</p>
                </div>
              </div>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-mustard)] hover:underline"
              >
                <span>View Listing on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif-display text-3xl font-semibold text-[var(--ink-charcoal)]">
                Send a Quick Inquiry
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
                Demo contact form—submissions show an instant confirmation and let you forward the
                message via WhatsApp or phone.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl bg-[#eef8f2] border border-[#1f7a4c]/30 p-6 space-y-4">
                  <div className="flex items-center gap-3 text-[#1f7a4c]">
                    <CheckCircle2 className="w-6 h-6" />
                    <h3 className="font-serif-display text-2xl font-semibold">
                      Thank you, {name}!
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--ink-charcoal)]">
                    Your inquiry about <strong>{topic}</strong> has been recorded in this demo
                    session. For immediate confirmation during parlour hours (Tue–Sun, 10:30 AM –
                    8:30 PM), please call{' '}
                    <a href={SALON_INFO.phoneHref} className="font-bold underline">
                      {SALON_INFO.phoneDisplay}
                    </a>{' '}
                    or send it on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Simran Beauty Parlour, I am ${name} (${phone}). Topic: ${topic}. ${message}`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1f7a4c] text-white text-xs font-semibold px-5 py-2.5"
                    >
                      <MessageCircle className="w-4 h-4" /> Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-full border border-[var(--border-hairline)] bg-white text-xs font-semibold px-4 py-2.5 text-[var(--ink-charcoal)]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 98200 12345"
                        className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                      Inquiry Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                    >
                      <option>General Service Inquiry</option>
                      <option>Bridal &amp; Wedding Prep Quote</option>
                      <option>Group / Family Booking</option>
                      <option>Exact Price List Request</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred date, services, or bridal questions..."
                      className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-sm font-semibold px-7 py-3 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
