import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { User, Calendar, Clock, MapPin, LogOut, Edit, Check, X, Download, XCircle, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { generateBookingPDF } from '@/lib/generateBookingPDF';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Booking {
  id: string;
  venue_name: string;
  sport: string;
  date: string;
  start_time: string;
  end_time: string;
  total_price: number;
  payment_method: string;
  status: 'pending' | 'approved' | 'denied' | 'cancelled' | 'confirmed';
  created_at: string;
}

const Account = () => {
  const navigate = useNavigate();
  const { user, profile, loading, signOut, updateProfile } = useAuth();
  const { toast } = useToast();
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState('');
  const [savingName, setSavingName] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  useEffect(() => {
    if (profile?.display_name) {
      setNewName(profile.display_name);
    }
  }, [profile]);

  const fetchBookings = async () => {
    if (!user) return;
    
    setLoadingBookings(true);
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('date', { ascending: false });

    if (!error && data) {
      setBookings(data as Booking[]);
    }
    setLoadingBookings(false);
  };

  const handleCancelBooking = async (bookingId: string) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', bookingId);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to cancel booking',
        variant: 'destructive'
      });
    } else {
      toast({
        title: 'Booking Cancelled',
        description: 'Your booking has been cancelled.'
      });
      fetchBookings();
    }
  };

  const getStatusConfig = (status: Booking['status']) => {
    switch (status) {
      case 'pending':
        return { 
          icon: Loader2, 
          label: 'Pending Approval', 
          className: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
          canCancel: true
        };
      case 'approved':
      case 'confirmed':
        return { 
          icon: CheckCircle2, 
          label: 'Approved', 
          className: 'bg-primary/10 text-primary',
          canCancel: true
        };
      case 'denied':
        return { 
          icon: XCircle, 
          label: 'Denied', 
          className: 'bg-destructive/10 text-destructive',
          canCancel: false
        };
      case 'cancelled':
        return { 
          icon: XCircle, 
          label: 'Cancelled', 
          className: 'bg-muted text-muted-foreground',
          canCancel: false
        };
      default:
        return { 
          icon: AlertCircle, 
          label: status, 
          className: 'bg-muted text-muted-foreground',
          canCancel: false
        };
    }
  };

  const handleSaveName = async () => {
    if (!newName.trim()) return;
    
    setSavingName(true);
    const { error } = await updateProfile({ display_name: newName.trim() });
    
    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update profile',
        variant: 'destructive'
      });
    } else {
      toast({
        title: 'Profile Updated',
        description: 'Your display name has been updated.'
      });
      setEditingName(false);
    }
    setSavingName(false);
  };

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: 'Signed out',
      description: 'See you next time!'
    });
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Section */}
          <div className="bg-card rounded-2xl shadow-turf overflow-hidden mb-8">
            <div className="bg-gradient-turf p-6 md:p-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-card/20 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  {editingName ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="bg-card/20 border-card/30 text-primary-foreground placeholder:text-primary-foreground/50 max-w-[200px]"
                        placeholder="Your name"
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={handleSaveName}
                        disabled={savingName}
                        className="text-primary-foreground hover:bg-card/20"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          setEditingName(false);
                          setNewName(profile?.display_name || '');
                        }}
                        className="text-primary-foreground hover:bg-card/20"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl md:text-2xl font-bold text-primary-foreground">
                        {profile?.display_name || 'TurfZone User'}
                      </h1>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditingName(true)}
                        className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-card/20"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                  <p className="text-primary-foreground/80">{user.email}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={handleSignOut}
                  className="bg-card/20 border-card/30 text-primary-foreground hover:bg-card/30"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* Booking History */}
          <div className="bg-card rounded-2xl shadow-turf p-6 md:p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Booking History
            </h2>

            {loadingBookings ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">No bookings yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start by booking your first venue!
                </p>
                <Link to="/">
                  <Button>
                    Browse Venues
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => {
                  const statusConfig = getStatusConfig(booking.status);
                  const StatusIcon = statusConfig.icon;
                  
                  return (
                    <div
                      key={booking.id}
                      className={cn(
                        "border border-border rounded-xl p-4 transition-colors",
                        booking.status === 'cancelled' || booking.status === 'denied'
                          ? "opacity-60"
                          : "hover:bg-secondary/50"
                      )}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{booking.venue_name}</h3>
                            <span className={cn(
                              "text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1",
                              statusConfig.className
                            )}>
                              <StatusIcon className={cn("w-3 h-3", booking.status === 'pending' && "animate-spin")} />
                              {statusConfig.label}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {format(new Date(booking.date), 'MMM d, yyyy')}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {booking.start_time} - {booking.end_time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {booking.sport}
                            </span>
                          </div>
                          {booking.status === 'pending' && (
                            <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-2">
                              Waiting for admin approval. You'll be notified once confirmed.
                            </p>
                          )}
                          {booking.status === 'denied' && (
                            <p className="text-xs text-destructive mt-2">
                              This booking was not approved. Please try a different time slot.
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="font-bold text-lg text-primary">{booking.total_price} MAD</p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {booking.payment_method === 'online' ? 'Paid Online' : 'Pay at Venue'}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => generateBookingPDF({
                                id: booking.id,
                                venueName: booking.venue_name,
                                sport: booking.sport,
                                date: format(new Date(booking.date), 'EEEE, MMM d, yyyy'),
                                startTime: booking.start_time,
                                endTime: booking.end_time,
                                totalPrice: booking.total_price,
                                paymentMethod: booking.payment_method,
                                status: booking.status,
                                userName: profile?.display_name || undefined,
                                userEmail: user?.email || undefined
                              })}
                              className="flex items-center gap-1.5"
                            >
                              <Download className="w-4 h-4" />
                              <span className="hidden sm:inline">PDF</span>
                            </Button>
                            
                            {statusConfig.canCancel && (
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                  >
                                    <XCircle className="w-4 h-4" />
                                    <span className="hidden sm:inline ml-1.5">Cancel</span>
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to cancel your booking at {booking.venue_name} on {format(new Date(booking.date), 'MMM d, yyyy')}? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleCancelBooking(booking.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Yes, Cancel Booking
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
