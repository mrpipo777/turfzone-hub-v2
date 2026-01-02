import { jsPDF } from 'jspdf';

interface BookingPDFData {
  id: string;
  venueName: string;
  sport: string;
  date: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  paymentMethod: string;
  status: string;
  userName?: string;
  userEmail?: string;
}

export function generateBookingPDF(booking: BookingPDFData): void {
  const doc = new jsPDF();
  const bookingRef = `BK-${booking.id.slice(0, 8).toUpperCase()}`;

  // Header background
  doc.setFillColor(34, 197, 94);
  doc.rect(0, 0, 210, 45, 'F');

  // Header text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(26);
  doc.setFont('helvetica', 'bold');
  doc.text('Booking Confirmation', 105, 28, { align: 'center' });

  // Booking Reference
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Reference: ${bookingRef}`, 105, 55, { align: 'center' });

  // Status badge
  const statusColor = booking.status === 'confirmed' ? [34, 197, 94] : [156, 163, 175];
  doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.roundedRect(85, 60, 40, 8, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.text(booking.status.toUpperCase(), 105, 66, { align: 'center' });

  // Venue Section
  let yPos = 85;
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(15, yPos - 5, 180, 50, 3, 3, 'F');

  doc.setTextColor(34, 197, 94);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Venue Details', 20, yPos + 5);

  doc.setTextColor(55, 65, 81);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  yPos += 18;
  doc.text(`Venue: ${booking.venueName}`, 20, yPos);
  yPos += 10;
  doc.text(`Sport: ${booking.sport}`, 20, yPos);

  // Booking Details Section
  yPos = 150;
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(15, yPos - 5, 180, 60, 3, 3, 'F');

  doc.setTextColor(34, 197, 94);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Booking Details', 20, yPos + 5);

  doc.setTextColor(55, 65, 81);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  yPos += 18;
  doc.text(`Date: ${booking.date}`, 20, yPos);
  yPos += 10;
  doc.text(`Time: ${booking.startTime} - ${booking.endTime}`, 20, yPos);
  yPos += 10;

  // Calculate duration
  const start = parseInt(booking.startTime.split(':')[0]);
  const end = parseInt(booking.endTime.split(':')[0]);
  const duration = end - start;
  doc.text(`Duration: ${duration} hour(s)`, 20, yPos);

  // Payment Section
  yPos = 225;
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(15, yPos - 5, 180, 45, 3, 3, 'F');

  doc.setTextColor(34, 197, 94);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Payment Information', 20, yPos + 5);

  doc.setTextColor(55, 65, 81);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  yPos += 18;
  doc.text(`Payment Method: ${booking.paymentMethod === 'online' ? 'Online Payment' : 'Pay On-Site'}`, 20, yPos);
  yPos += 12;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`Total Amount: ${booking.totalPrice} MAD`, 20, yPos);

  // Footer
  doc.setFillColor(243, 244, 246);
  doc.rect(0, 275, 210, 25, 'F');

  doc.setTextColor(107, 114, 128);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for your booking!', 105, 283, { align: 'center' });
  doc.text('Please arrive 10 minutes before your scheduled time.', 105, 290, { align: 'center' });

  // Download the PDF
  doc.save(`booking-${bookingRef}.pdf`);
}
