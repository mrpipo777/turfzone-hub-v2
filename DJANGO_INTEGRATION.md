# Django Integration Guide

This React frontend is designed to work with a Django REST API backend. Follow this guide to set up the Django integration.

## Quick Start

1. Set environment variable: `VITE_DJANGO_API_URL=http://your-django-server/api`
2. In `src/services/api.ts`, set `USE_DJANGO_API = true`
3. Build and deploy

## Required Django API Endpoints

### Venues

```
GET  /api/venues/              - List all venues
GET  /api/venues/:id/          - Get venue details
GET  /api/venues/:id/slots/    - Get available time slots
     Query params: ?date=YYYY-MM-DD
```

### Bookings (Admin Approval Required)

```
GET    /api/bookings/          - List user bookings
POST   /api/bookings/          - Create new booking (status: pending)
GET    /api/bookings/:id/      - Get booking details
PATCH  /api/bookings/:id/cancel/ - Cancel booking
```

**Booking Statuses:**
- `pending` - Waiting for admin approval
- `approved` - Confirmed by admin
- `denied` - Rejected by admin
- `cancelled` - Cancelled by user

### Products

```
GET  /api/products/            - List all products
GET  /api/products/:id/        - Get product details
```

### Orders

```
GET   /api/orders/             - List user orders
POST  /api/orders/             - Create new order
GET   /api/orders/:id/         - Get order details
```

## Django Models

### Venue Model

```python
from django.db import models

class Venue(models.Model):
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=500)
    image = models.URLField()
    sports = models.JSONField(default=list)  # ['football', 'basketball']
    price_per_hour = models.DecimalField(max_digits=10, decimal_places=2)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0)
    amenities = models.JSONField(default=list)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class TimeSlot(models.Model):
    venue = models.ForeignKey(Venue, on_delete=models.CASCADE)
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_available = models.BooleanField(default=True)

    class Meta:
        unique_together = ['venue', 'date', 'start_time']
```

### Booking Model

```python
class Booking(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending Approval'),
        ('approved', 'Approved'),
        ('denied', 'Denied'),
        ('cancelled', 'Cancelled'),
    ]
    
    PAYMENT_CHOICES = [
        ('online', 'Online Payment'),
        ('onsite', 'Pay On-Site'),
    ]

    user_id = models.CharField(max_length=100)  # Supabase user ID
    user_email = models.EmailField(blank=True)
    user_name = models.CharField(max_length=200, blank=True)
    venue = models.ForeignKey(Venue, on_delete=models.CASCADE)
    venue_name = models.CharField(max_length=200)
    sport = models.CharField(max_length=100)
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=20, choices=PAYMENT_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    admin_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.venue_name} - {self.date} ({self.status})"

    class Meta:
        ordering = ['-created_at']
```

### Product Model

```python
class Product(models.Model):
    name = models.CharField(max_length=200)
    brand = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    image = models.URLField()
    images = models.JSONField(default=list)
    description = models.TextField()
    sizes = models.JSONField(default=list)
    colors = models.JSONField(default=list)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0)
    reviews = models.IntegerField(default=0)
    in_stock = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.brand} - {self.name}"
```

### Order Model

```python
class Order(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    user_id = models.CharField(max_length=100, blank=True)
    full_name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    address = models.TextField()
    city = models.CharField(max_length=100)
    postal_code = models.CharField(max_length=20)
    notes = models.TextField(blank=True)
    payment_method = models.CharField(max_length=50)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.id} - {self.full_name}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    product_name = models.CharField(max_length=200)
    quantity = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    size = models.CharField(max_length=20, blank=True)
    color = models.CharField(max_length=50, blank=True)
```

## Django Admin Configuration

```python
# admin.py
from django.contrib import admin
from .models import Venue, TimeSlot, Booking, Product, Order, OrderItem

@admin.register(Venue)
class VenueAdmin(admin.ModelAdmin):
    list_display = ['name', 'location', 'price_per_hour', 'rating', 'is_active']
    list_filter = ['is_active', 'sports']
    search_fields = ['name', 'location']

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['id', 'venue_name', 'user_name', 'date', 'start_time', 'status', 'created_at']
    list_filter = ['status', 'date', 'payment_method']
    search_fields = ['venue_name', 'user_name', 'user_email']
    list_editable = ['status']  # Quick status changes from list view
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Booking Info', {
            'fields': ('venue', 'venue_name', 'sport', 'date', 'start_time', 'end_time')
        }),
        ('Customer', {
            'fields': ('user_id', 'user_name', 'user_email')
        }),
        ('Payment', {
            'fields': ('total_price', 'payment_method')
        }),
        ('Status', {
            'fields': ('status', 'admin_notes')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    actions = ['approve_bookings', 'deny_bookings']
    
    @admin.action(description='Approve selected bookings')
    def approve_bookings(self, request, queryset):
        queryset.update(status='approved')
    
    @admin.action(description='Deny selected bookings')
    def deny_bookings(self, request, queryset):
        queryset.update(status='denied')

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'brand', 'category', 'price', 'in_stock', 'rating']
    list_filter = ['brand', 'category', 'in_stock']
    search_fields = ['name', 'brand']

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['product_name', 'quantity', 'price', 'size', 'color']

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'full_name', 'city', 'total', 'status', 'created_at']
    list_filter = ['status', 'city', 'payment_method']
    search_fields = ['full_name', 'phone', 'address']
    list_editable = ['status']
    inlines = [OrderItemInline]
```

## Serializers (Django REST Framework)

```python
# serializers.py
from rest_framework import serializers
from .models import Venue, TimeSlot, Booking, Product, Order, OrderItem

class VenueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Venue
        fields = ['id', 'name', 'location', 'image', 'sports', 
                  'price_per_hour', 'rating', 'amenities']

class TimeSlotSerializer(serializers.ModelSerializer):
    time = serializers.SerializerMethodField()
    available = serializers.BooleanField(source='is_available')
    
    class Meta:
        model = TimeSlot
        fields = ['id', 'time', 'available']
    
    def get_time(self, obj):
        return f"{obj.start_time.strftime('%H:%M')} - {obj.end_time.strftime('%H:%M')}"

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['status', 'created_at', 'updated_at']

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['product_id', 'product_name', 'quantity', 'price', 'size', 'color']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    
    class Meta:
        model = Order
        fields = '__all__'
        read_only_fields = ['status', 'created_at', 'updated_at']
```

## CORS Configuration

Add to Django `settings.py`:

```python
INSTALLED_APPS = [
    # ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ... other middleware
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:8080",
    "http://localhost:5173",
    "https://your-lovable-app.lovable.app",
]

# Or for development:
CORS_ALLOW_ALL_ORIGINS = True
```

## Environment Setup

React `.env`:
```
VITE_DJANGO_API_URL=http://localhost:8000/api
```

## Testing the Integration

1. Start Django server: `python manage.py runserver`
2. Update `src/services/api.ts`: `USE_DJANGO_API = true`
3. Test each endpoint using the app
4. Check Django Admin for booking approval workflow
