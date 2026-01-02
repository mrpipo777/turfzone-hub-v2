import { MapPin, Star } from 'lucide-react';
import { Venue } from '@/context/BookingContext';

interface VenueCardProps {
  venue: Venue;
  isSelected?: boolean;
  onClick?: () => void;
}

const VenueCard = ({ venue, isSelected, onClick }: VenueCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`group bg-card rounded-2xl overflow-hidden shadow-turf hover:shadow-turf-lg transition-all duration-300 cursor-pointer ${
        isSelected ? 'ring-2 ring-primary shadow-glow' : ''
      }`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={venue.image}
          alt={venue.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-lg">
          <Star className="w-4 h-4 fill-turf-warning text-turf-warning" />
          <span className="text-sm font-semibold">{venue.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{venue.name}</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4" />
          {venue.location}
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {venue.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-xs bg-secondary px-2 py-1 rounded-md text-muted-foreground"
            >
              {amenity}
            </span>
          ))}
          {venue.amenities.length > 3 && (
            <span className="text-xs bg-secondary px-2 py-1 rounded-md text-muted-foreground">
              +{venue.amenities.length - 3}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="text-muted-foreground text-sm">Per hour</span>
          <span className="font-bold text-xl text-primary">{venue.pricePerHour} MAD</span>
        </div>
      </div>
    </div>
  );
};

export default VenueCard;
