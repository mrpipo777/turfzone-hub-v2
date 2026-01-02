import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { ArrowLeft, Clock, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBooking, TimeSlot } from '@/context/BookingContext';
import { generateTimeSlots } from '@/data/mockData';
import { cn } from '@/lib/utils';

const SlotsGrid = () => {
  const navigate = useNavigate();
  const { booking, addSlot, removeSlot } = useBooking();
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!booking.venue || !booking.date) {
      navigate('/');
      return;
    }

    // Simulate API call
    setLoading(true);
    const slots = generateTimeSlots(booking.date);
    setTimeout(() => {
      setTimeSlots(slots);
      setLoading(false);
    }, 500);
  }, [booking.venue, booking.date, navigate]);

  const isSlotSelected = (slotId: string) => {
    return booking.slots.some((s) => s.id === slotId);
  };

  const toggleSlot = (slot: TimeSlot) => {
    if (!slot.available) return;
    
    if (isSlotSelected(slot.id)) {
      removeSlot(slot.id);
    } else {
      addSlot(slot);
    }
  };

  const handleContinue = () => {
    if (booking.slots.length > 0) {
      navigate('/confirm');
    }
  };

  if (!booking.venue || !booking.date) {
    return null;
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Slots Grid */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl shadow-turf p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-primary" />
                <h1 className="text-2xl font-bold">Select Time Slots</h1>
              </div>

              <p className="text-muted-foreground mb-6">
                Choose one or more consecutive hours for your booking on{' '}
                <span className="font-medium text-foreground">
                  {format(booking.date, 'EEEE, MMMM d, yyyy')}
                </span>
              </p>

              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="h-14 bg-secondary rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => toggleSlot(slot)}
                      disabled={!slot.available}
                      className={cn(
                        "relative h-14 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2",
                        slot.available
                          ? isSlotSelected(slot.id)
                            ? "bg-primary text-primary-foreground shadow-glow"
                            : "bg-secondary hover:bg-secondary/80 text-foreground hover:shadow-md"
                          : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                      )}
                    >
                      {isSlotSelected(slot.id) && (
                        <Check className="w-4 h-4" />
                      )}
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}

              {/* Legend */}
              <div className="flex items-center gap-6 mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-secondary border border-border" />
                  <span className="text-sm text-muted-foreground">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary" />
                  <span className="text-sm text-muted-foreground">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-muted" />
                  <span className="text-sm text-muted-foreground">Booked</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl shadow-turf p-6 sticky top-24">
              <h2 className="font-semibold text-lg mb-4">Booking Summary</h2>

              {/* Venue Info */}
              <div className="flex gap-4 mb-6 pb-6 border-b border-border">
                <img
                  src={booking.venue.image}
                  alt={booking.venue.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-semibold">{booking.venue.name}</h3>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                    <MapPin className="w-4 h-4" />
                    {booking.venue.location}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">{format(booking.date, 'MMM d, yyyy')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sport</span>
                  <span className="font-medium capitalize">{booking.sport}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Price per hour</span>
                  <span className="font-medium">{booking.venue.pricePerHour} MAD</span>
                </div>
              </div>

              {/* Selected Slots */}
              {booking.slots.length > 0 && (
                <div className="mb-6 pb-6 border-b border-border">
                  <p className="text-sm text-muted-foreground mb-3">Selected Slots</p>
                  <div className="flex flex-wrap gap-2">
                    {booking.slots.map((slot) => (
                      <span
                        key={slot.id}
                        className="bg-accent text-accent-foreground text-xs font-medium px-3 py-1.5 rounded-lg"
                      >
                        {slot.time}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-muted-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">
                  {booking.slots.length * booking.venue.pricePerHour} MAD
                </span>
              </div>

              <Button
                className="w-full"
                size="lg"
                disabled={booking.slots.length === 0}
                onClick={handleContinue}
              >
                Continue to Payment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlotsGrid;
