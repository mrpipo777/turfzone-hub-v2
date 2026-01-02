import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useNavigate } from 'react-router-dom';
import { useBooking, Venue } from '@/context/BookingContext';
import { sports, venues } from '@/data/mockData';
import { cn } from '@/lib/utils';

const BookingWidget = () => {
  const navigate = useNavigate();
  const { booking, setSport, setDate, setVenue } = useBooking();
  const [selectedSport, setSelectedSport] = useState(booking.sport || '');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(booking.date || undefined);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(booking.venue);
  const [sportOpen, setSportOpen] = useState(false);
  const [venueOpen, setVenueOpen] = useState(false);

  const filteredVenues = selectedSport
    ? venues.filter((v) => v.sports.includes(selectedSport))
    : venues;

  const handleSearch = () => {
    if (selectedSport) setSport(selectedSport);
    if (selectedDate) setDate(selectedDate);
    if (selectedVenue) setVenue(selectedVenue);

    if (selectedVenue && selectedDate) {
      navigate('/slots');
    }
  };

  const isValid = selectedSport && selectedDate && selectedVenue;

  return (
    <div className="bg-card rounded-2xl shadow-turf-lg p-6 md:p-8 animate-fade-up">
      <h3 className="font-semibold text-lg mb-6">Find Your Perfect Turf</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Sport Selection */}
        <Popover open={sportOpen} onOpenChange={setSportOpen}>
          <PopoverTrigger asChild>
            <button className="flex items-center justify-between gap-2 w-full h-12 px-4 bg-secondary rounded-xl text-left hover:bg-secondary/80 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-xl">
                  {selectedSport ? sports.find(s => s.id === selectedSport)?.icon : '🏟️'}
                </span>
                <span className={cn("text-sm", !selectedSport && "text-muted-foreground")}>
                  {selectedSport ? sports.find(s => s.id === selectedSport)?.name : 'Select Sport'}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-56 p-2" align="start">
            {sports.map((sport) => (
              <button
                key={sport.id}
                onClick={() => {
                  setSelectedSport(sport.id);
                  setSelectedVenue(null);
                  setSportOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors",
                  selectedSport === sport.id ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
                )}
              >
                <span className="text-lg">{sport.icon}</span>
                {sport.name}
              </button>
            ))}
          </PopoverContent>
        </Popover>

        {/* Date Selection */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex items-center justify-between gap-2 w-full h-12 px-4 bg-secondary rounded-xl text-left hover:bg-secondary/80 transition-colors">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <span className={cn("text-sm", !selectedDate && "text-muted-foreground")}>
                  {selectedDate ? format(selectedDate, 'EEE, MMM d') : 'Select Date'}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={(date) => date < new Date()}
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>

        {/* Venue Selection */}
        <Popover open={venueOpen} onOpenChange={setVenueOpen}>
          <PopoverTrigger asChild>
            <button className="flex items-center justify-between gap-2 w-full h-12 px-4 bg-secondary rounded-xl text-left hover:bg-secondary/80 transition-colors">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className={cn("text-sm truncate", !selectedVenue && "text-muted-foreground")}>
                  {selectedVenue ? selectedVenue.name : 'Select Venue'}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-2" align="start">
            {filteredVenues.length === 0 ? (
              <p className="text-sm text-muted-foreground p-3 text-center">
                No venues available for this sport
              </p>
            ) : (
              filteredVenues.map((venue) => (
                <button
                  key={venue.id}
                  onClick={() => {
                    setSelectedVenue(venue);
                    setVenueOpen(false);
                  }}
                  className={cn(
                    "flex items-start gap-3 w-full p-3 rounded-lg text-left transition-colors",
                    selectedVenue?.id === venue.id ? "bg-accent" : "hover:bg-secondary"
                  )}
                >
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-medium text-sm truncate">{venue.name}</h4>
                    <p className="text-xs text-muted-foreground truncate">{venue.location}</p>
                    <p className="text-xs font-medium text-primary mt-1">{venue.pricePerHour} MAD/hr</p>
                  </div>
                </button>
              ))
            )}
          </PopoverContent>
        </Popover>

        {/* Search Button */}
        <Button
          size="lg"
          className="h-12"
          disabled={!isValid}
          onClick={handleSearch}
        >
          Find Slots
        </Button>
      </div>
    </div>
  );
};

export default BookingWidget;
