import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CheckCircle, Download, ShoppingBag, ArrowLeft, Truck } from 'lucide-react';
import { generateOrderPDF } from '@/lib/generateOrderPDF';

interface ShippingDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

const Checkout = () => {
  const { items, getTotal, clearCart } = useCart();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<'form' | 'completed'>('form');
  const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
  const [shippingDetails, setShippingDetails] = useState<ShippingDetails>({
    fullName: profile?.display_name || '',
    phone: profile?.phone || '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  
  const [orderId, setOrderId] = useState('');
  const [orderDate, setOrderDate] = useState('');
  const [orderTime, setOrderTime] = useState('');
  const [orderItems, setOrderItems] = useState(items);
  const [orderTotal, setOrderTotal] = useState(getTotal());
  const [savedShipping, setSavedShipping] = useState<ShippingDetails | null>(null);

  const handleInputChange = (field: keyof ShippingDetails, value: string) => {
    setShippingDetails(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    return (
      shippingDetails.fullName.trim().length > 0 &&
      shippingDetails.phone.trim().length >= 8 &&
      shippingDetails.address.trim().length > 0 &&
      shippingDetails.city.trim().length > 0
    );
  };

  const handleConfirmOrder = () => {
    if (!isFormValid()) return;

    const newOrderId = crypto.randomUUID();
    const now = new Date();
    const date = now.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    });
    const time = now.toLocaleTimeString('en-GB', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    setOrderId(newOrderId);
    setOrderDate(date);
    setOrderTime(time);
    setOrderItems([...items]);
    setOrderTotal(getTotal());
    setSavedShipping({ ...shippingDetails });
    setStep('completed');
    clearCart();
  };

  const handleDownloadPDF = () => {
    generateOrderPDF({
      orderId,
      items: orderItems,
      total: orderTotal,
      orderDate,
      orderTime,
      customerName: savedShipping?.fullName || profile?.display_name || undefined,
      customerEmail: user?.email || undefined,
    });
  };

  if (items.length === 0 && step !== 'completed') {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some items to proceed to checkout.</p>
          <Button onClick={() => navigate('/shop')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'completed') {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="border-primary/20">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="text-2xl">Order Confirmed!</CardTitle>
              <p className="text-muted-foreground mt-2">
                Thank you for your purchase. Your order will be delivered soon.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Order Reference</span>
                  <span className="font-mono font-semibold">ORD-{orderId.slice(0, 8).toUpperCase()}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Date</span>
                  <span>{orderDate}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Time</span>
                  <span>{orderTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Payment</span>
                  <span className="flex items-center gap-1">
                    <Truck className="w-4 h-4" />
                    Cash on Delivery
                  </span>
                </div>
              </div>

              {savedShipping && (
                <div className="bg-secondary/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Delivery Address</h3>
                  <p className="text-sm text-muted-foreground">
                    {savedShipping.fullName}<br />
                    {savedShipping.phone}<br />
                    {savedShipping.address}<br />
                    {savedShipping.city}{savedShipping.postalCode && `, ${savedShipping.postalCode}`}
                  </p>
                  {savedShipping.notes && (
                    <p className="text-sm text-muted-foreground mt-2">
                      <span className="font-medium">Notes:</span> {savedShipping.notes}
                    </p>
                  )}
                </div>
              )}

              <div>
                <h3 className="font-semibold mb-3">Items Ordered</h3>
                <div className="space-y-3">
                  {orderItems.map((item) => (
                    <div key={item.product.id} className="flex gap-3 p-3 bg-secondary/30 rounded-lg">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.product.name}</h4>
                        <p className="text-xs text-muted-foreground">{item.product.brand}</p>
                        {item.size && <p className="text-xs text-muted-foreground">Size: {item.size}</p>}
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                          <span className="text-sm font-semibold">{(item.product.price * item.quantity).toFixed(2)} MAD</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{orderTotal.toFixed(2)} MAD</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleDownloadPDF} className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipt (PDF)
                </Button>
                <Button variant="outline" onClick={() => navigate('/shop')} className="flex-1">
                  Continue Shopping
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/shop')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Button>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Delivery Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Your full name"
                      value={shippingDetails.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      maxLength={100}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      placeholder="+212 600 000 000"
                      value={shippingDetails.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    placeholder="Street address"
                    value={shippingDetails.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    maxLength={200}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="City"
                      value={shippingDetails.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      maxLength={50}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      placeholder="Optional"
                      value={shippingDetails.postalCode}
                      onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      maxLength={10}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Delivery Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special instructions for delivery..."
                    value={shippingDetails.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    maxLength={500}
                    rows={3}
                  />
                </div>

                <div className="pt-4 border-t border-border">
                  <Label className="mb-3 block">Payment Method *</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-3 p-4 border border-border rounded-lg bg-secondary/30">
                      <RadioGroupItem value="cash_on_delivery" id="cash" />
                      <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Truck className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">Cash on Delivery</p>
                          <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 object-cover rounded-md"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold">{(item.product.price * item.quantity).toFixed(2)} MAD</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{getTotal().toFixed(2)} MAD</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="text-primary">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">{getTotal().toFixed(2)} MAD</span>
                  </div>
                </div>

                <Button 
                  onClick={handleConfirmOrder} 
                  size="lg" 
                  className="w-full"
                  disabled={!isFormValid()}
                >
                  Confirm Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
