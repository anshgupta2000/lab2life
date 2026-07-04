import crypto from "crypto";

export async function POST(request) {
  try {
    const body = await request.json();
    const { amount, testPanel, customerDetails } = body;

    if (!amount || !testPanel || !customerDetails) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Razorpay API credentials (set these in your environment variables)
    const razorpayKeyId =
      process.env.RAZORPAY_KEY_ID || "rzp_live_RL6XYWDW9QPlST";
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!razorpayKeyId || !razorpayKeySecret) {
      console.error("Razorpay configuration missing:", {
        hasKeyId: !!razorpayKeyId,
        hasKeySecret: !!razorpayKeySecret,
      });
      return Response.json(
        {
          error:
            "Payment service temporarily unavailable. Please contact support.",
        },
        { status: 500 },
      );
    }

    // Create order data
    const orderData = {
      amount: amount * 100, // Razorpay expects amount in paise (smallest currency unit)
      currency: "INR",
      receipt: `receipt_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      notes: {
        testPanel: testPanel,
        customerName: customerDetails.name,
        customerEmail: customerDetails.email,
        customerPhone: customerDetails.phone,
        customerCity: customerDetails.city,
      },
    };

    // Create Basic Auth header
    const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString(
      "base64",
    );

    // Make request to Razorpay Orders API
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Razorpay API Error:", errorData);
      return Response.json(
        { error: "Failed to create order" },
        { status: 500 },
      );
    }

    const order = await response.json();

    return Response.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
    });
  } catch (error) {
    console.error("Create order error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
