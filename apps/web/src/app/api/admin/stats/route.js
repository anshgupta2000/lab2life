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

    // Get overview statistics
    const [
      assessmentStats,
      bookingStats,
      recentBookings,
      assessmentsByType,
      monthlyBookings,
    ] = await sql.transaction([
      // Total assessments
      sql`SELECT COUNT(*) as total, COUNT(CASE WHEN created_at >= NOW() - INTERVAL '30 days' THEN 1 END) as monthly FROM health_assessments`,

      // Booking statistics
      sql`SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN created_at >= NOW() - INTERVAL '30 days' THEN 1 END) as monthly,
        COUNT(CASE WHEN payment_status = 'completed' THEN 1 END) as completed,
        SUM(CASE WHEN payment_status = 'completed' THEN price ELSE 0 END) as total_revenue,
        SUM(CASE WHEN payment_status = 'completed' AND created_at >= NOW() - INTERVAL '30 days' THEN price ELSE 0 END) as monthly_revenue
      FROM test_bookings`,

      // Recent bookings (last 10)
      sql`SELECT id, name, email, test_panel, price, payment_status, created_at
      FROM test_bookings 
      ORDER BY created_at DESC 
      LIMIT 10`,

      // Assessments by type
      sql`SELECT type, COUNT(*) as count 
      FROM health_assessments 
      GROUP BY type 
      ORDER BY count DESC`,

      // Monthly booking trends (last 6 months)
      sql`SELECT 
        DATE_TRUNC('month', created_at) as month,
        COUNT(*) as bookings,
        SUM(CASE WHEN payment_status = 'completed' THEN price ELSE 0 END) as revenue
      FROM test_bookings 
      WHERE created_at >= NOW() - INTERVAL '6 months'
      GROUP BY DATE_TRUNC('month', created_at)
      ORDER BY month DESC`,
    ]);

    const stats = {
      overview: {
        totalAssessments: parseInt(assessmentStats[0].total),
        monthlyAssessments: parseInt(assessmentStats[0].monthly),
        totalBookings: parseInt(bookingStats[0].total),
        monthlyBookings: parseInt(bookingStats[0].monthly),
        completedBookings: parseInt(bookingStats[0].completed),
        totalRevenue: parseInt(bookingStats[0].total_revenue || 0),
        monthlyRevenue: parseInt(bookingStats[0].monthly_revenue || 0),
        conversionRate:
          bookingStats[0].total > 0
            ? Math.round(
                (bookingStats[0].completed / bookingStats[0].total) * 100,
              )
            : 0,
      },
      recentBookings: recentBookings.map((booking) => ({
        id: booking.id,
        name: booking.name,
        email: booking.email,
        testPanel: booking.test_panel,
        price: booking.price,
        status: booking.payment_status,
        createdAt: booking.created_at,
      })),
      assessmentsByType: assessmentsByType.map((assessment) => ({
        type: assessment.type,
        count: parseInt(assessment.count),
      })),
      monthlyTrends: monthlyBookings.map((month) => ({
        month: month.month,
        bookings: parseInt(month.bookings),
        revenue: parseInt(month.revenue || 0),
      })),
    };

    return Response.json(stats);
  } catch (error) {
    console.error("Admin stats error:", error);
    return Response.json(
      { error: "Failed to fetch admin statistics" },
      { status: 500 },
    );
  }
}
