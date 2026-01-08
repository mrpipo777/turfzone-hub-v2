import { jsPDF } from 'jspdf';
import { CartItem } from '@/context/CartContext';

interface OrderPDFData {
  orderId: string;
  items: CartItem[];
  total: number;
  orderDate: string;
  orderTime: string;
  customerName?: string;
  customerEmail?: string;
}

export function generateOrderPDF(order: OrderPDFData): void {
  const doc = new jsPDF();
  const orderRef = `ORD-${order.orderId.slice(0, 8).toUpperCase()}`;

  // Header background
  doc.setFillColor(34, 197, 94);
  doc.rect(0, 0, 210, 45, 'F');

  // Header text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(26);
  doc.setFont('helvetica', 'bold');
  doc.text('Order Confirmation', 105, 22, { align: 'center' });

  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text('FootStore', 105, 35, { align: 'center' });

  // Order Reference
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Order Reference: ${orderRef}`, 105, 55, { align: 'center' });

  // Status badge
  doc.setFillColor(34, 197, 94);
  doc.roundedRect(85, 60, 40, 8, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.text('CONFIRMED', 105, 66, { align: 'center' });

  // Order Details Section
  let yPos = 85;
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(15, yPos - 5, 180, 30, 3, 3, 'F');

  doc.setTextColor(34, 197, 94);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Order Details', 20, yPos + 5);

  doc.setTextColor(55, 65, 81);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  yPos += 18;
  doc.text(`Date: ${order.orderDate}`, 20, yPos);
  doc.text(`Time: ${order.orderTime}`, 110, yPos);

  // Items Section
  yPos = 125;
  doc.setTextColor(34, 197, 94);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Items Ordered', 20, yPos);

  // Table Header
  yPos += 10;
  doc.setFillColor(229, 231, 235);
  doc.rect(15, yPos - 5, 180, 10, 'F');
  doc.setTextColor(55, 65, 81);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Product', 20, yPos);
  doc.text('Size', 100, yPos);
  doc.text('Qty', 130, yPos);
  doc.text('Price', 160, yPos);

  // Table Items
  doc.setFont('helvetica', 'normal');
  yPos += 8;

  order.items.forEach((item) => {
    yPos += 10;
    
    // Truncate long product names
    let productName = item.product.name;
    if (productName.length > 35) {
      productName = productName.substring(0, 32) + '...';
    }
    
    doc.setTextColor(55, 65, 81);
    doc.text(productName, 20, yPos);
    doc.text(item.size || '-', 100, yPos);
    doc.text(item.quantity.toString(), 130, yPos);
    doc.text(`${(item.product.price * item.quantity).toFixed(2)} MAD`, 160, yPos);

    // Draw separator line
    doc.setDrawColor(229, 231, 235);
    doc.line(15, yPos + 3, 195, yPos + 3);
  });

  // Total Section
  yPos += 20;
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(15, yPos - 5, 180, 25, 3, 3, 'F');

  doc.setTextColor(55, 65, 81);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', 20, yPos + 5);
  doc.text(`${order.total.toFixed(2)} MAD`, 160, yPos + 5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(34, 197, 94);
  doc.text('Total:', 20, yPos + 15);
  doc.text(`${order.total.toFixed(2)} MAD`, 160, yPos + 15);

  // Footer
  doc.setFillColor(243, 244, 246);
  doc.rect(0, 275, 210, 25, 'F');

  doc.setTextColor(107, 114, 128);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for shopping with FootStore!', 105, 283, { align: 'center' });
  doc.text('For any questions, please contact our support team.', 105, 290, { align: 'center' });

  // Download the PDF
  doc.save(`order-${orderRef}.pdf`);
}
