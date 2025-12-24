import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Venue {
  id: string;
  name: string;
  location: string;
  image: string;
  sports: string[];
  pricePerHour: number;
  rating: number;
  amenities: string[];
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface BookingDetails {
  venue: Venue | null;
  sport: string;
  date: Date | null;
  slots: TimeSlot[];
  paymentMethod: 'online' | 'onsite' | null;
}

interface BookingContextType {
  booking: BookingDetails;
  setVenue: (venue: Venue) => void;
  setSport: (sport: string) => void;
  setDate: (date: Date) => void;
  addSlot: (slot: TimeSlot) => void;
  removeSlot: (slotId: string) => void;
  setPaymentMethod: (method: 'online' | 'onsite') => void;
  clearBooking: () => void;
  getTotalPrice: () => number;
}

const initialBooking: BookingDetails = {
  venue: null,
  sport: '',
  date: null,
  slots: [],
  paymentMethod: null,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [booking, setBooking] = useState<BookingDetails>(initialBooking);

  const setVenue = (venue: Venue) => {
    setBooking((prev) => ({ ...prev, venue }));
  };

  const setSport = (sport: string) => {
    setBooking((prev) => ({ ...prev, sport }));
  };

  const setDate = (date: Date) => {
    setBooking((prev) => ({ ...prev, date }));
  };

  const addSlot = (slot: TimeSlot) => {
    setBooking((prev) => ({
      ...prev,
      slots: [...prev.slots, slot],
    }));
  };

  const removeSlot = (slotId: string) => {
    setBooking((prev) => ({
      ...prev,
      slots: prev.slots.filter((s) => s.id !== slotId),
    }));
  };

  const setPaymentMethod = (method: 'online' | 'onsite') => {
    setBooking((prev) => ({ ...prev, paymentMethod: method }));
  };

  const clearBooking = () => {
    setBooking(initialBooking);
  };

  const getTotalPrice = () => {
    if (!booking.venue) return 0;
    return booking.slots.length * booking.venue.pricePerHour;
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        setVenue,
        setSport,
        setDate,
        addSlot,
        removeSlot,
        setPaymentMethod,
        clearBooking,
        getTotalPrice,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
