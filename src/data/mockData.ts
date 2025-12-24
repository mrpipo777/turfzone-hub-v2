import { Venue, TimeSlot } from '@/context/BookingContext';
import { Product } from '@/context/CartContext';

// Sports available
export const sports = [
  { id: 'football', name: 'Football', icon: '⚽' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
  { id: 'tennis', name: 'Tennis', icon: '🎾' },
  { id: 'badminton', name: 'Badminton', icon: '🏸' },
  { id: 'cricket', name: 'Cricket', icon: '🏏' },
];

// Mock Venues
export const venues: Venue[] = [
  {
    id: 'v1',
    name: 'Champions Arena',
    location: 'Downtown Sports Complex',
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&q=80',
    sports: ['football', 'basketball'],
    pricePerHour: 120,
    rating: 4.8,
    amenities: ['Parking', 'Changing Rooms', 'Floodlights', 'Cafe'],
  },
  {
    id: 'v2',
    name: 'Victory Ground',
    location: 'Westside Park',
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80',
    sports: ['football', 'cricket'],
    pricePerHour: 90,
    rating: 4.5,
    amenities: ['Parking', 'Changing Rooms', 'Equipment Rental'],
  },
  {
    id: 'v3',
    name: 'Elite Sports Hub',
    location: 'Central Business District',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    sports: ['football', 'basketball', 'tennis', 'badminton'],
    pricePerHour: 150,
    rating: 4.9,
    amenities: ['Parking', 'Changing Rooms', 'Floodlights', 'Cafe', 'Pro Shop'],
  },
  {
    id: 'v4',
    name: 'Grassroots Field',
    location: 'Suburban Area',
    image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800&q=80',
    sports: ['football', 'cricket'],
    pricePerHour: 60,
    rating: 4.2,
    amenities: ['Parking', 'Changing Rooms'],
  },
];

// Generate time slots for a day
export const generateTimeSlots = (date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const baseHour = 6; // Starting from 6 AM
  const endHour = 23; // Until 11 PM

  for (let hour = baseHour; hour < endHour; hour++) {
    const startTime = `${hour.toString().padStart(2, '0')}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
    slots.push({
      id: `slot-${hour}`,
      time: `${startTime} - ${endTime}`,
      available: Math.random() > 0.3, // 70% availability
    });
  }

  return slots;
};

// Mock Products for FootStore
export const products: Product[] = [
  {
    id: 'p1',
    name: 'Phantom Elite Football Boots',
    brand: 'Nike',
    category: 'Footwear',
    price: 249,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    description: 'Engineered for precision and speed. The Phantom Elite features our revolutionary grip technology for unmatched ball control.',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black/Gold', 'White/Red', 'Blue/Silver'],
    rating: 4.8,
    reviews: 342,
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Predator Pro Gloves',
    brand: 'Adidas',
    category: 'Accessories',
    price: 89,
    image: 'https://images.unsplash.com/photo-1614632537423-5e1c3a0d752a?w=800&q=80',
    description: 'Professional-grade goalkeeper gloves with enhanced grip and superior protection.',
    sizes: ['7', '8', '9', '10', '11'],
    rating: 4.6,
    reviews: 128,
    inStock: true,
  },
  {
    id: 'p3',
    name: 'Pro Training Jersey',
    brand: 'Puma',
    category: 'Apparel',
    price: 65,
    originalPrice: 80,
    image: 'https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?w=800&q=80',
    description: 'Lightweight, breathable training jersey with moisture-wicking technology.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Navy', 'Red'],
    rating: 4.4,
    reviews: 89,
    inStock: true,
  },
  {
    id: 'p4',
    name: 'Match Ball Pro',
    brand: 'Nike',
    category: 'Equipment',
    price: 160,
    image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=800&q=80',
    description: 'Official match ball with aerodynamic design for consistent flight.',
    rating: 4.9,
    reviews: 256,
    inStock: true,
  },
  {
    id: 'p5',
    name: 'Speed Training Shorts',
    brand: 'Under Armour',
    category: 'Apparel',
    price: 45,
    image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&q=80',
    description: 'Ultra-light training shorts designed for maximum mobility and comfort.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Grey', 'Navy'],
    rating: 4.3,
    reviews: 67,
    inStock: true,
  },
  {
    id: 'p6',
    name: 'Elite Shin Guards',
    brand: 'Adidas',
    category: 'Accessories',
    price: 35,
    image: 'https://images.unsplash.com/photo-1600679472829-3044539ce8ed?w=800&q=80',
    description: 'Lightweight protection with ergonomic fit and shock absorption.',
    sizes: ['S', 'M', 'L'],
    rating: 4.5,
    reviews: 145,
    inStock: true,
  },
  {
    id: 'p7',
    name: 'Classic Football Socks',
    brand: 'Nike',
    category: 'Apparel',
    price: 18,
    image: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?w=800&q=80',
    description: 'Cushioned football socks with arch support and moisture management.',
    sizes: ['S', 'M', 'L'],
    colors: ['White', 'Black', 'Red', 'Blue'],
    rating: 4.2,
    reviews: 203,
    inStock: true,
  },
  {
    id: 'p8',
    name: 'Pro Training Bag',
    brand: 'Puma',
    category: 'Accessories',
    price: 75,
    originalPrice: 95,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    description: 'Spacious training bag with dedicated shoe compartment and water-resistant material.',
    rating: 4.7,
    reviews: 89,
    inStock: true,
  },
];

export const categories = ['All', 'Footwear', 'Apparel', 'Accessories', 'Equipment'];
export const brands = ['All', 'Nike', 'Adidas', 'Puma', 'Under Armour'];

// API-like fetch functions (to be replaced with actual API calls)
export const fetchVenues = async (): Promise<Venue[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return venues;
};

export const fetchVenueById = async (id: string): Promise<Venue | undefined> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return venues.find((v) => v.id === id);
};

export const fetchProducts = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return products;
};

export const fetchProductById = async (id: string): Promise<Product | undefined> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return products.find((p) => p.id === id);
};

export const fetchTimeSlots = async (venueId: string, date: Date): Promise<TimeSlot[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return generateTimeSlots(date);
};
