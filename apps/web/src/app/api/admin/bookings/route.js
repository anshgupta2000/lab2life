import sql from "@/app/api/utils/sql";
import { getToken } from "@auth/core/jwt";

export async function GET(request) {
  try {
    // Check if user is authenticated
    const token = await getToken({
      req: request,
      secret: process.env.AUTH_SECRET,
      secureCookie: process.env.AUTH_URL?.startsWith("https"),
    });

    if (!token) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get all test bookings with full details
    const bookings = await sql`
      SELECT 
        id,
        name,
        email,
        phone,
        city,
        test_panel,
        preferred_time,
        has_existing_reports,
        notes,
        price,
        razorpay_order_id,
        razorpay_payment_id,
        payment_status,
        created_at,
        updated_at,
        emergency_contact,
        age,
        gender,
        address,
        pincode,
        landmarks,
        preferred_date,
        collection_instructions,
        is_on_medication,
        has_fasting_requirement,
        medical_history,
        ip_address,
        user_agent
      FROM test_bookings 
      ORDER BY created_at DESC
    `;

    return Response.json(bookings);
  } catch (error) {
    console.error("Admin bookings error:", error);
    return Response.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}