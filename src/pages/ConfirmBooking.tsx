import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { ArrowLeft, MapPin, CreditCard, Banknote, Check, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBooking } from '@/context/BookingContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const ConfirmBooking = () => {
  const navigate = useNavigate();
  const { booking, setPaymentMethod, clearBooking, getTotalPrice } = useBooking();
  const { toast } = useToast();
  const [selectedPayment, setSelectedPayment] = useState<'online' | 'onsite' | null>(booking.paymentMethod);
  const [loading, setLoading] = useState(false);

  if (!booking.venue || !booking.date || booking.slots.length === 0) {
    navigate('/');
    return null;
  }

  const handleConfirm = async () => {
    if (!selectedPayment) return;
    
    setPaymentMethod(selectedPayment);
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Booking Confirmed! 🎉",
      description: `Your booking at ${booking.venue?.name} has been confirmed.`,
    });

    clearBooking();
    navigate('/');
    setLoading(false);
  };

  const totalPrice = getTotalPrice();

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/slots')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Slots
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl shadow-turf overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-turf p-6 md:p-8 text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
                Confirm Your Booking
              </h1>
              <p className="text-primary-foreground/80">
                Review your details and choose payment method
              </p>
            </div>

            <div className="p-6 md:p-8">
              {/* Venue Details */}
              <div className="flex gap-4 mb-8 pb-6 border-b border-border">
                <img
                  src={booking.venue.image}
                  alt={booking.venue.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{booking.venue.name}</h3>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                    <MapPin className="w-4 h-4" />
                    {booking.venue.location}
                  </div>
                  <div className="flex flex-wrap gap-4 mt-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      {format(booking.date, 'EEEE, MMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      {booking.slots.length} hour(s)
                    </div>
                  </div>
                </div>
              </div>

              {/* Time Slots */}
              <div className="mb-8 pb-6 border-b border-border">
                <h4 className="font-semibold mb-3">Selected Time Slots</h4>
                <div className="flex flex-wrap gap-2">
                  {booking.slots.map((slot) => (
                    <span
                      key={slot.id}
                      className="bg-accent text-accent-foreground font-medium px-4 py-2 rounded-lg text-sm"
                    >
                      {slot.time}
                    </span>
                  ))}
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4">Payment Method</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setSelectedPayment('online')}
                    className={cn(
                      "relative p-4 rounded-xl border-2 text-left transition-all",
                      selectedPayment === 'online'
                        ? "border-primary bg-accent"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        selectedPayment === 'online' ? "bg-primary text-primary-foreground" : "bg-secondary"
                      )}>
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-semibold">Pay Online</h5>
                        <p className="text-xs text-muted-foreground">Secure card payment</p>
                      </div>
                    </div>
                    {selectedPayment === 'online' && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedPayment('onsite')}
                    className={cn(
                      "relative p-4 rounded-xl border-2 text-left transition-all",
                      selectedPayment === 'onsite'
                        ? "border-primary bg-accent"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        selectedPayment === 'onsite' ? "bg-primary text-primary-foreground" : "bg-secondary"
                      )}>
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-semibold">Pay On-Site</h5>
                        <p className="text-xs text-muted-foreground">Cash or card at venue</p>
                      </div>
                    </div>
                    {selectedPayment === 'onsite' && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-secondary/50 rounded-xl p-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    {booking.slots.length} hour(s) × ${booking.venue.pricePerHour}
                  </span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Service fee</span>
                  <span>$0</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-border mt-2">
                  <span>Total</span>
                  <span className="text-primary">${totalPrice}</span>
                </div>
              </div>

              {/* Confirm Button */}
              <Button
                className="w-full"
                size="xl"
                disabled={!selectedPayment || loading}
                onClick={handleConfirm}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  `Confirm & ${selectedPayment === 'online' ? 'Pay Now' : 'Book'}`
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmBooking;
