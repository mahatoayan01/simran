import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BookingRecord,
  BookingStatus,
  INITIAL_SAMPLE_BOOKINGS,
  OWNER_DEMO_CREDENTIALS,
  SERVICES,
  SalonService,
} from '../data/salonData';

interface SalonContextValue {
  selectedServiceIds: string[];
  selectedServices: SalonService[];
  toggleServiceSelection: (serviceId: string) => void;
  addServiceToBooking: (serviceId: string) => void;
  clearSelectedServices: () => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => BookingRecord;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  resetDemoBookings: () => void;
  isOwnerAuthenticated: boolean;
  loginOwner: (email: string, passcode: string) => boolean;
  logoutOwner: () => void;
}

const SELECTED_SERVICES_KEY = 'simran_parlour_selected_services_v1';
const BOOKINGS_KEY = 'simran_parlour_demo_bookings_v1';
const OWNER_AUTH_KEY = 'simran_parlour_owner_auth_v1';

const SalonContext = createContext<SalonContextValue | undefined>(undefined);

export const SalonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SELECTED_SERVICES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SAMPLE_BOOKINGS;
    } catch {
      return INITIAL_SAMPLE_BOOKINGS;
    }
  });

  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SELECTED_SERVICES_KEY, JSON.stringify(selectedServiceIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [selectedServiceIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota issues
    }
  }, [bookings]);

  const selectedServices = SERVICES.filter((s) => selectedServiceIds.includes(s.id));

  const toggleServiceSelection = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    );
  };

  const addServiceToBooking = (serviceId: string) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const clearSelectedServices = () => {
    setSelectedServiceIds([]);
  };

  const addBooking = (
    payload: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>,
  ): BookingRecord => {
    const newBooking: BookingRecord = {
      ...payload,
      id: `SB-${Math.floor(1050 + Math.random() * 8900)}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((item) => {
        if (item.id !== bookingId) return item;
        const updatedPaymentStatus =
          status === 'Cancelled' && item.paymentStatus === 'Demo Paid'
            ? 'Demo Refunded'
            : item.paymentStatus;
        return { ...item, status, paymentStatus: updatedPaymentStatus };
      }),
    );
  };

  const resetDemoBookings = () => {
    setBookings(INITIAL_SAMPLE_BOOKINGS);
  };

  const loginOwner = (email: string, passcode: string) => {
    const ok =
      email.trim().toLowerCase() === OWNER_DEMO_CREDENTIALS.email.toLowerCase() &&
      passcode.trim() === OWNER_DEMO_CREDENTIALS.passcode;
    if (ok) {
      setIsOwnerAuthenticated(true);
      try {
        localStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // ignore
      }
    }
    return ok;
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
    try {
      localStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServiceIds,
        selectedServices,
        toggleServiceSelection,
        addServiceToBooking,
        clearSelectedServices,
        bookings,
        addBooking,
        updateBookingStatus,
        resetDemoBookings,
        isOwnerAuthenticated,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
};

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used inside SalonProvider');
  }
  return ctx;
}
