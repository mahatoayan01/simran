import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Info,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  User,
} from 'lucide-react';
import {
  BookingRecord,
  SALON_INFO,
  SERVICES,
  TEAM_MEMBERS,
  TIME_SLOTS,
} from '../data/salonData';
import { useSalon } from '../context/SalonContext';

function getNextOpenDateIso(): string {
  const d = new Date();
  // If today is Monday (1), advance to Tuesday
  if (d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

function isMondayDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 1;
}

export const BookingPage: React.FC = () => {
  const {
    selectedServiceIds,
    selectedServices,
    toggleServiceSelection,
    clearSelectedServices,
    addBooking,
  } = useSalon();

  const [date, setDate] = useState<string>(getNextOpenDateIso);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1]);
  const [stylistName, setStylistName] = useState<string>(TEAM_MEMBERS[0].name);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'UPI (Demo)' | 'Card (Demo)' | 'Pay at Parlour'
  >('Pay at Parlour');
  const [demoUpiId, setDemoUpiId] = useState('demo@upi');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const mondayBlocked = useMemo(() => isMondayDate(date), [date]);
  const totalEstimate = selectedServices.reduce((sum, s) => sum + s.startingPrice, 0);

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (selectedServices.length === 0) {
      setFormError('Please select at least one service to book.');
      return;
    }
    if (mondayBlocked) {
      setFormError('Simran Beauty Parlour is closed on Mondays. Please choose Tuesday–Sunday.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and phone number.');
      return;
    }

    const created = addBooking({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || 'guest@demo.local',
      serviceIds: selectedServices.map((s) => s.id),
      serviceNames: selectedServices.map((s) => s.name),
      stylistName,
      date,
      timeSlot,
      notes: notes.trim() || undefined,
      totalAmount: totalEstimate,
      paymentMethod,
      paymentStatus: paymentMethod === 'Pay at Parlour' ? 'Pay at Visit' : 'Demo Paid',
    });

    clearSelectedServices();
    setConfirmedBooking(created);
  };

  if (confirmedBooking) {
    const whatsappMessage = encodeURIComponent(
      `Hello Simran Beauty Parlour (Fort), I booked a demo appointment (${confirmedBooking.id}) for ${confirmedBooking.serviceNames.join(', ')} on ${confirmedBooking.date} at ${confirmedBooking.timeSlot} with ${confirmedBooking.stylistName}. Name: ${confirmedBooking.customerName}.`,
    );

    return (
      <div className="bg-[var(--bg-ivory)] min-h-screen py-14 px-4">
        <div className="max-w-2xl mx-auto rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 sm:p-10 shadow-md space-y-6">
          <div className="flex items-center gap-3 text-[#1f7a4c]">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                Demo Booking Recorded
              </p>
              <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[var(--ink-charcoal)]">
                Booking Reference #{confirmedBooking.id}
              </h1>
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--surface-blush)]/45 border border-[var(--accent-rose)]/60 p-4 text-xs text-[var(--ink-charcoal)] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[var(--accent-rose-deep)] shrink-0 mt-0.5" />
            <span>
              <strong>Demo Notice:</strong> This appointment is saved locally in your browser for
              previewing the Owner Dashboard. No real payment was charged. Please call{' '}
              <a href={SALON_INFO.phoneHref} className="font-semibold underline">
                {SALON_INFO.phoneDisplay}
              </a>{' '}
              or send via WhatsApp to confirm a real parlour slot.
            </span>
          </div>

          <div className="rounded-2xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] p-5 space-y-3 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Client</span>
              <span className="font-semibold text-[var(--ink-charcoal)]">
                {confirmedBooking.customerName} ({confirmedBooking.customerPhone})
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Date &amp; Time</span>
              <span className="font-semibold text-[var(--ink-charcoal)]">
                {confirmedBooking.date} · {confirmedBooking.timeSlot}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Preferred Stylist</span>
              <span className="font-semibold text-[var(--ink-charcoal)]">
                {confirmedBooking.stylistName}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Services</span>
              <span className="font-semibold text-right text-[var(--ink-charcoal)]">
                {confirmedBooking.serviceNames.join(', ')}
              </span>
            </div>
            <div className="flex justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
              <span className="text-[var(--ink-muted)]">Demo Total / Payment</span>
              <span className="font-bold text-[var(--accent-cobalt)]">
                ₹{confirmedBooking.totalAmount.toLocaleString('en-IN')} ·{' '}
                {confirmedBooking.paymentMethod} ({confirmedBooking.paymentStatus})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1f7a4c] text-white text-xs sm:text-sm font-semibold px-5 py-3"
            >
              <MessageCircle className="w-4 h-4" /> Share via WhatsApp
            </a>
            <Link
              to="/owner/login"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] text-white text-xs sm:text-sm font-semibold px-5 py-3"
            >
              View in Owner Dashboard
            </Link>
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="rounded-full border border-[var(--border-hairline)] bg-white text-xs sm:text-sm font-semibold px-5 py-3 text-[var(--ink-charcoal)]"
            >
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--bg-ivory)] min-h-screen pb-24">
      <section className="marble-surface border-b border-[var(--border-hairline)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
            Appointment &amp; Demo Checkout
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[var(--ink-charcoal)] mt-1">
            Book Your Visit at Bora Bazar, Fort
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-2 max-w-2xl">
            Open Tuesday–Sunday, 10:30 AM – 8:30 PM (Closed Mondays). Online checkout is a{' '}
            <strong className="text-[var(--ink-charcoal)]">demo preview only</strong>—no real
            payment is charged.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleConfirmBooking} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Form Steps */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Select Services */}
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--ink-charcoal)]">
                  1. Choose Services
                </h2>
                <span className="text-xs font-semibold text-[var(--accent-cobalt)]">
                  {selectedServices.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((srv) => {
                  const checked = selectedServiceIds.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleServiceSelection(srv.id)}
                      className={`text-left rounded-2xl border p-3.5 flex items-start justify-between gap-3 transition-all ${
                        checked
                          ? 'bg-[var(--surface-blush)]/45 border-[var(--accent-cobalt)] shadow-2xs'
                          : 'bg-[var(--bg-ivory)]/60 border-[var(--border-hairline)] hover:bg-[var(--bg-ivory)]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink-charcoal)]">{srv.name}</p>
                        <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                          {srv.category} · {srv.duration} · From ₹{srv.startingPrice}
                        </p>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          checked
                            ? 'bg-[var(--accent-cobalt)] text-white'
                            : 'border border-[var(--border-hairline)] bg-white text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Date, Time Slot & Stylist */}
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 space-y-6">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--ink-charcoal)]">
                2. Date, Time Slot &amp; Stylist
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-rose-deep)]" />
                    <span>Preferred Date (Tue–Sun) *</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                  />
                  {mondayBlocked && (
                    <p className="mt-2 text-xs font-medium text-[#b42318] flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      Closed on Mondays. Please select Tuesday–Sunday.
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                    <User className="w-3.5 h-3.5 text-[var(--accent-rose-deep)]" />
                    <span>Preferred Stylist</span>
                  </label>
                  <select
                    value={stylistName}
                    onChange={(e) => setStylistName(e.target.value)}
                    className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                  >
                    {TEAM_MEMBERS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} {m.isPlaceholder ? '(Placeholder Staff)' : '(Owner)'}
                      </option>
                    ))}
                    <option value="Any Available Stylist">Any Available Stylist</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-charcoal)] mb-2">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-rose-deep)]" />
                  <span>Select Time Slot *</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl py-2.5 px-3 text-xs font-semibold border transition-colors ${
                        timeSlot === slot
                          ? 'bg-[var(--accent-cobalt)] text-white border-[var(--accent-cobalt)]'
                          : 'bg-[var(--bg-ivory)] text-[var(--ink-charcoal)] border-[var(--border-hairline)] hover:bg-[var(--surface-blush)]/50'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Your Details */}
            <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 space-y-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--ink-charcoal)]">
                3. Your Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Riya Patel"
                    className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 98200 12345"
                    className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
                  Special Notes (Skin sensitivity, bridal trial, etc.)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional note for Karishma mam..."
                  className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
                />
              </div>
            </div>
          </div>

          {/* Right Summary & Demo Checkout */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-charcoal)]">
                  Booking Summary
                </h2>
                <Sparkles className="w-4 h-4 text-[var(--accent-mustard)]" />
              </div>

              {/* Explicit Demo Payment Banner */}
              <div className="rounded-2xl bg-[#fff8e6] border border-[var(--accent-mustard)] p-3.5 text-xs text-[var(--ink-charcoal)] flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-[#9a6b06] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#7a5404]">DEMO PAYMENT ONLY</strong>
                  Online checkout is simulated for preview purposes. No real payment or UPI/card
                  transaction takes place.
                </div>
              </div>

              {selectedServices.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)] py-3 border-y border-[var(--border-hairline)]">
                  Select one or more services on the left to calculate an estimated total.
                </p>
              ) : (
                <ul className="space-y-2 py-3 border-y border-[var(--border-hairline)] text-xs">
                  {selectedServices.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-2">
                      <span className="text-[var(--ink-charcoal)] font-medium">{s.name}</span>
                      <span className="text-[var(--ink-muted)]">₹{s.startingPrice}*</span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)]/60 text-sm font-bold text-[var(--ink-charcoal)]">
                    <span>Estimated Total (Placeholder)</span>
                    <span className="text-[var(--accent-cobalt)]">
                      ₹{totalEstimate.toLocaleString('en-IN')}
                    </span>
                  </li>
                </ul>
              )}

              {/* Payment Mode Selector */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[var(--ink-charcoal)] flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[var(--accent-cobalt)]" />
                  <span>Checkout Option (Demo)</span>
                </p>
                {(['Pay at Parlour', 'UPI (Demo)', 'Card (Demo)'] as const).map((mode) => (
                  <label
                    key={mode}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium cursor-pointer ${
                      paymentMethod === mode
                        ? 'bg-[var(--surface-blush)]/45 border-[var(--accent-cobalt)] text-[var(--ink-charcoal)]'
                        : 'bg-[var(--bg-ivory)] border-[var(--border-hairline)] text-[var(--ink-muted)]'
                    }`}
                  >
                    <span>{mode}</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === mode}
                      onChange={() => setPaymentMethod(mode)}
                      className="accent-[var(--accent-cobalt)]"
                    />
                  </label>
                ))}

                {paymentMethod === 'UPI (Demo)' && (
                  <input
                    type="text"
                    value={demoUpiId}
                    onChange={(e) => setDemoUpiId(e.target.value)}
                    placeholder="Demo UPI ID (e.g. name@upi)"
                    className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-3.5 py-2 text-xs"
                  />
                )}
              </div>

              {formError && (
                <div className="rounded-xl bg-[#fef3f2] border border-[#fecdca] p-3 text-xs text-[#b42318] font-medium">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={mondayBlocked}
                className="w-full rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] disabled:opacity-50 text-white text-sm font-semibold py-3.5 px-6 shadow-md transition-colors"
              >
                Confirm Demo Appointment
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
};
