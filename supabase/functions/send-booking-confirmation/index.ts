import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingDetails {
  userEmail: string;
  userName: string;
  venueName: string;
  venueLocation: string;
  sport: string;
  date: string;
  startTime: string;
  endTime: string;
  slots: string[];
  totalPrice: number;
  paymentMethod: string;
  bookingId?: string;
}

function generatePDFContent(booking: BookingDetails): string {
  const bookingRef = booking.bookingId || `BK${Date.now().toString(36).toUpperCase()}`;
  
  // Create a simple text-based PDF using raw PDF format
  const pdfContent = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
6 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
4 0 obj
<< /Length 2000 >>
stream
BT
/F2 24 Tf
220 750 Td
(BOOKING CONFIRMATION) Tj
/F1 10 Tf
-10 -30 Td
(Reference: ${bookingRef}) Tj
/F2 14 Tf
-160 -40 Td
(Venue Details) Tj
/F1 12 Tf
0 -25 Td
(Venue: ${booking.venueName}) Tj
0 -18 Td
(Location: ${booking.venueLocation}) Tj
0 -18 Td
(Sport: ${booking.sport}) Tj
/F2 14 Tf
0 -35 Td
(Booking Details) Tj
/F1 12 Tf
0 -25 Td
(Date: ${booking.date}) Tj
0 -18 Td
(Time: ${booking.startTime} - ${booking.endTime}) Tj
0 -18 Td
(Duration: ${booking.slots.length} hour\\(s\\)) Tj
0 -25 Td
(Time Slots:) Tj
${booking.slots.map((slot, i) => `0 -18 Td\n(  - ${slot}) Tj`).join('\n')}
/F2 14 Tf
0 -35 Td
(Payment Information) Tj
/F1 12 Tf
0 -25 Td
(Payment Method: ${booking.paymentMethod === 'online' ? 'Online Payment' : 'Pay On-Site'}) Tj
/F2 12 Tf
0 -20 Td
(Total Amount: ${booking.totalPrice} MAD) Tj
/F1 10 Tf
0 -60 Td
(Thank you for your booking!) Tj
0 -15 Td
(Please arrive 10 minutes before your scheduled time.) Tj
0 -15 Td
(Generated on ${new Date().toLocaleDateString()}) Tj
ET
endstream
endobj
xref
0 7
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000370 00000 n
0000000270 00000 n
0000000320 00000 n
trailer
<< /Size 7 /Root 1 0 R >>
startxref
2420
%%EOF`;

  // Convert to base64
  const encoder = new TextEncoder();
  const uint8Array = encoder.encode(pdfContent);
  return btoa(String.fromCharCode(...uint8Array));
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Received request to send-booking-confirmation");

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const booking: BookingDetails = await req.json();
    console.log("Booking details received:", JSON.stringify(booking, null, 2));

    // Validate required fields
    if (!booking.userEmail || !booking.venueName || !booking.date) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required booking details" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Generate PDF
    console.log("Generating PDF...");
    const pdfBase64 = generatePDFContent(booking);
    console.log("PDF generated successfully");

    // Send email with PDF attachment using Resend API directly
    console.log("Sending email to:", booking.userEmail);
    
    const emailPayload = {
      from: "Turf Booking <onboarding@resend.dev>",
      to: [booking.userEmail],
      subject: `Booking Confirmed - ${booking.venueName} on ${booking.date}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #22c55e, #16a34a); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">Booking Confirmed! 🎉</h1>
          </div>
          
          <div style="padding: 30px; background: #f9fafb; border-radius: 0 0 10px 10px;">
            <p style="font-size: 16px;">Hi ${booking.userName || 'there'},</p>
            
            <p style="font-size: 16px;">Your booking has been confirmed. Here are the details:</p>
            
            <div style="background: white; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 4px solid #22c55e;">
              <p style="margin: 5px 0;"><strong>Venue:</strong> ${booking.venueName}</p>
              <p style="margin: 5px 0;"><strong>Location:</strong> ${booking.venueLocation}</p>
              <p style="margin: 5px 0;"><strong>Sport:</strong> ${booking.sport}</p>
              <p style="margin: 5px 0;"><strong>Date:</strong> ${booking.date}</p>
              <p style="margin: 5px 0;"><strong>Time:</strong> ${booking.startTime} - ${booking.endTime}</p>
              <p style="margin: 5px 0;"><strong>Total:</strong> ${booking.totalPrice} MAD</p>
            </div>
            
            <p style="font-size: 14px; color: #666;">Please find your booking confirmation PDF attached to this email.</p>
            
            <p style="font-size: 14px; color: #666;">Please arrive 10 minutes before your scheduled time.</p>
            
            <p style="font-size: 16px; margin-top: 30px;">See you on the turf! ⚽</p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: `booking-confirmation-${booking.date}.pdf`,
          content: pdfBase64,
        },
      ],
    };

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify(emailPayload),
    });

    const emailResult = await emailResponse.json();
    
    if (!emailResponse.ok) {
      console.error("Email sending failed:", emailResult);
      throw new Error(emailResult.message || "Failed to send email");
    }

    console.log("Email sent successfully:", emailResult);

    return new Response(
      JSON.stringify({ success: true, emailId: emailResult.id }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-booking-confirmation:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
