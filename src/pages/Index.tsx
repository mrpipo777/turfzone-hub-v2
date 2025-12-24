import { ArrowRight, Trophy, Clock, Shield, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import BookingWidget from '@/components/BookingWidget';
import VenueCard from '@/components/VenueCard';
import { venues } from '@/data/mockData';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/50 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-up">
              🏟️ Book Your Next Match
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Find & Book the Best
              <span className="text-gradient-turf block">Sports Venues</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Premium turfs, courts, and arenas at your fingertips. Book instantly, play passionately.
            </p>
          </div>

          {/* Booking Widget */}
          <div className="max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <BookingWidget />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mt-12">
            {[
              { value: '500+', label: 'Venues' },
              { value: '50k+', label: 'Bookings' },
              { value: '4.9', label: 'Rating', icon: Star },
            ].map((stat, i) => (
              <div key={i} className="text-center animate-fade-up" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-2xl md:text-3xl font-bold text-primary-foreground">{stat.value}</span>
                  {stat.icon && <stat.icon className="w-5 h-5 text-turf-warning fill-turf-warning" />}
                </div>
                <p className="text-sm text-primary-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose TurfZone?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We make booking sports venues simple, fast, and reliable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Clock,
                title: 'Instant Booking',
                description: 'Book your slot in seconds with real-time availability.',
              },
              {
                icon: Trophy,
                title: 'Premium Venues',
                description: 'Curated selection of top-quality sports facilities.',
              },
              {
                icon: Shield,
                title: 'Secure Payments',
                description: 'Safe and secure payment options for peace of mind.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-card rounded-2xl p-6 md:p-8 shadow-turf hover:shadow-turf-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-turf rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Venues */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Popular Venues</h2>
              <p className="text-muted-foreground">Top-rated sports facilities near you</p>
            </div>
            <Button variant="outline" className="hidden md:flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {venues.map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Button variant="outline" className="flex items-center gap-2 mx-auto">
              View All Venues <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* FootStore CTA */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              ⚽ Pro Equipment
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Gear Up at FootStore
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8">
              Shop premium football boots, apparel, and accessories from top brands.
            </p>
            <Link to="/shop">
              <Button variant="hero" size="xl">
                Shop Now <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
