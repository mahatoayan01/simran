import React, { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  CalendarCheck,
  CreditCard,
  IndianRupee,
  LogOut,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { BookingStatus, SALON_INFO } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_BADGE_STYLES: Record<BookingStatus, string> = {
  Pending: 'bg-[#fff8e6] text-[#9a6b06] border-[#f6d98c]',
  Confirmed: 'bg-[#eef4ff] text-[#1a3a68] border-[#bfd3f8]',
  Completed: 'bg-[#eef8f2] text-[#1f7a4c] border-[#b7e4c7]',
  Cancelled: 'bg-[#fef3f2] text-[#b42318] border-[#fecdca]',
};

export const OwnerDashboardPage: React.FC = () => {
  const {
    bookings,
    updateBookingStatus,
    resetDemoBookings,
    isOwnerAuthenticated,
    logoutOwner,
  } = useSalon();

  const [activeTab, setActiveTab] = useState<'bookings' | 'payments'>('bookings');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [search, setSearch] = useState('');

  const todayIso = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const todaysAppointments = bookings.filter(
      (b) => b.date === todayIso && b.status !== 'Cancelled',
    ).length;
    const revenue = bookings
      .filter((b) => b.status === 'Confirmed' || b.status === 'Completed')
      .reduce((sum, b) => sum + b.totalAmount, 0);
    const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
    return {
      todaysAppointments,
      revenue,
      pendingCount,
      totalCount: bookings.length,
    };
  }, [bookings, todayIso]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        b.customerName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.serviceNames.some((s) => s.toLowerCase().includes(q));
      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, search]);

  if (!isOwnerAuthenticated) {
    return <Navigate to="/owner/login" replace />;
  }

  return (
    <div className="bg-[var(--bg-ivory)] min-h-screen pb-20">
      {/* Header */}
      <section className="bg-[var(--ink-charcoal)] text-white py-10 border-b-4 border-[var(--accent-rose)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-mustard)]">
              Owner Portal · Sample &amp; Local Demo Data
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold mt-1">
              {SALON_INFO.name} — Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={resetDemoBookings}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
            <button
              type="button"
              onClick={logoutOwner}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-blush)] text-[var(--ink-charcoal)] text-xs font-semibold px-4 py-2 hover:bg-white transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                Today’s Appointments
              </span>
              <CalendarCheck className="w-4 h-4 text-[var(--accent-cobalt)]" />
            </div>
            <p className="font-serif-display text-4xl font-bold text-[var(--ink-charcoal)] mt-2">
              {stats.todaysAppointments}
            </p>
            <p className="text-[11px] text-[var(--ink-muted)] mt-1">Active non-cancelled today</p>
          </div>

          <div className="rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                Demo Revenue (Confirmed/Done)
              </span>
              <IndianRupee className="w-4 h-4 text-[#1f7a4c]" />
            </div>
            <p className="font-serif-display text-4xl font-bold text-[var(--ink-charcoal)] mt-2">
              ₹{stats.revenue.toLocaleString('en-IN')}
            </p>
            <p className="text-[11px] text-[var(--ink-muted)] mt-1">Simulated demo figures only</p>
          </div>

          <div className="rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                Pending Approvals
              </span>
              <Sparkles className="w-4 h-4 text-[var(--accent-mustard)]" />
            </div>
            <p className="font-serif-display text-4xl font-bold text-[var(--ink-charcoal)] mt-2">
              {stats.pendingCount}
            </p>
            <p className="text-[11px] text-[var(--ink-muted)] mt-1">Awaiting owner confirmation</p>
          </div>

          <div className="rounded-2xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                Total Demo Bookings
              </span>
              <CreditCard className="w-4 h-4 text-[var(--accent-rose-deep)]" />
            </div>
            <p className="font-serif-display text-4xl font-bold text-[var(--ink-charcoal)] mt-2">
              {stats.totalCount}
            </p>
            <p className="text-[11px] text-[var(--ink-muted)] mt-1">Saved in browser storage</p>
          </div>
        </div>

        {/* Main Panel Tabs */}
        <div className="rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-5 sm:p-6 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  activeTab === 'bookings'
                    ? 'bg-[var(--accent-cobalt)] text-white'
                    : 'bg-[var(--bg-ivory)] text-[var(--ink-charcoal)]'
                }`}
              >
                Appointments ({bookings.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('payments')}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  activeTab === 'payments'
                    ? 'bg-[var(--accent-cobalt)] text-white'
                    : 'bg-[var(--bg-ivory)] text-[var(--ink-charcoal)]'
                }`}
              >
                Payment History (Demo)
              </button>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer, ID, or service..."
                className="w-full rounded-full bg-[var(--bg-ivory)] border border-[var(--border-hairline)] pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[var(--accent-cobalt)]"
              />
            </div>
          </div>

          {activeTab === 'bookings' ? (
            <>
              <div className="flex flex-wrap gap-2">
                {(['All', ...STATUS_OPTIONS] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                      statusFilter === st
                        ? 'bg-[var(--ink-charcoal)] text-white border-[var(--ink-charcoal)]'
                        : 'bg-[var(--bg-ivory)] text-[var(--ink-charcoal)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredBookings.map((bk) => (
                  <div
                    key={bk.id}
                    className="rounded-2xl bg-[var(--bg-ivory)]/70 border border-[var(--border-hairline)] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-[var(--accent-cobalt)]">
                          #{bk.id}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_STYLES[bk.status]}`}
                        >
                          {bk.status}
                        </span>
                        <span className="text-xs text-[var(--ink-muted)]">
                          {bk.date} · {bk.timeSlot}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[var(--ink-charcoal)]">
                        {bk.customerName}{' '}
                        <span className="font-normal text-xs text-[var(--ink-muted)]">
                          ({bk.customerPhone})
                        </span>
                      </h3>
                      <p className="text-xs text-[var(--ink-charcoal)]">
                        <strong>Services:</strong> {bk.serviceNames.join(', ')}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        <strong>Stylist:</strong> {bk.stylistName} ·{' '}
                        <strong>Est:</strong> ₹{bk.totalAmount.toLocaleString('en-IN')} (
                        {bk.paymentMethod})
                      </p>
                      {bk.notes && (
                        <p className="text-xs italic text-[var(--ink-muted)]">Note: {bk.notes}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <label className="text-[11px] font-semibold text-[var(--ink-muted)]">
                        Update Status:
                      </label>
                      <select
                        value={bk.status}
                        onChange={(e) =>
                          updateBookingStatus(bk.id, e.target.value as BookingStatus)
                        }
                        aria-label={`Change status for ${bk.customerName}`}
                        className="rounded-xl bg-[var(--surface-white)] border border-[var(--border-hairline)] px-3 py-2 text-xs font-semibold text-[var(--ink-charcoal)] focus:outline-none focus:border-[var(--accent-cobalt)]"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                    <th className="py-3 pr-4 font-semibold">Booking ID</th>
                    <th className="py-3 pr-4 font-semibold">Client</th>
                    <th className="py-3 pr-4 font-semibold">Date</th>
                    <th className="py-3 pr-4 font-semibold">Method (Demo)</th>
                    <th className="py-3 pr-4 font-semibold">Payment Status</th>
                    <th className="py-3 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]/60">
                  {filteredBookings.map((bk) => (
                    <tr key={bk.id}>
                      <td className="py-3 pr-4 font-bold text-[var(--accent-cobalt)]">#{bk.id}</td>
                      <td className="py-3 pr-4 font-medium text-[var(--ink-charcoal)]">
                        {bk.customerName}
                      </td>
                      <td className="py-3 pr-4 text-[var(--ink-muted)]">{bk.date}</td>
                      <td className="py-3 pr-4 text-[var(--ink-charcoal)]">{bk.paymentMethod}</td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-2.5 py-0.5 text-[11px] font-semibold">
                          {bk.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 font-bold text-right text-[var(--ink-charcoal)]">
                        ₹{bk.totalAmount.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
