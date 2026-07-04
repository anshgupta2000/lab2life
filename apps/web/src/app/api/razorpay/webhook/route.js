import crypto from 'crypto';
import sql from '../../utils/sql.js';

// Webhook endpoint to handle Razorpay events
export async function POST(request) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-razorpay-signature');
    
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    
    if (!webhookSecret) {
      console.error('Webhook secret not configured');
      return Response.json({ error: 'Webhook not configured' }, { status: 500 });
    }

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex');

    if (signature !== expectedSignature) {
      console.error('Invalid webhook signature');
      return Response.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(body);

    // Handle different webhook events
    switch (event.event) {
      case 'payment.captured':
        await handlePaymentCaptured(event.payload.payment.entity);
        break;
      case 'payment.failed':
        await handlePaymentFailed(event.payload.payment.entity);
        break;
      case 'order.paid':
        await handleOrderPaid(event.payload.order.entity);
        break;
      default:
        console.log(`Unhandled event type: ${event.event}`);
    }

    return Response.json({ status: 'success' });

  } catch (error) {
    console.error('Webhook error:', error);
    return Response.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

async function handlePaymentCaptured(payment) {
  try {
    // Update booking status when payment is captured
    await sql`
      UPDATE test_bookings 
      SET 
        payment_status = 'captured',
        razorpay_payment_id = ${payment.id},
        updated_at = NOW()
      WHERE razorpay_order_id = ${payment.order_id}
    `;
    
    console.log(`Payment captured for order: ${payment.order_id}`);
  } catch (error) {
    console.error('Error handling payment.captured:', error);
  }
}

async function handlePaymentFailed(payment) {
  try {
    // Update booking status when payment fails
    await sql`
      UPDATE test_bookings 
      SET 
        payment_status = 'failed',
        updated_at = NOW()
      WHERE razorpay_order_id = ${payment.order_id}
    `;
    
    console.log(`Payment failed for order: ${payment.order_id}`);
  } catch (error) {
    console.error('Error handling payment.failed:', error);
  }
}

async function handleOrderPaid(order) {
  try {
    // Update booking status when entire order is paid
    await sql`
      UPDATE test_bookings 
      SET 
        payment_status = 'paid',
        updated_at = NOW()
      WHERE razorpay_order_id = ${order.id}
    `;
    
    console.log(`Order paid: ${order.id}`);
  } catch (error) {
    console.error('Error handling order.paid:', error);
  }
}