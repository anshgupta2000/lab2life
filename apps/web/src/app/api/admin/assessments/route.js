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

    // Get all health assessments
    const assessments = await sql`
      SELECT 
        id,
        type,
        answers,
        score,
        created_at,
        user_agent,
        ip_address
      FROM health_assessments 
      ORDER BY created_at DESC
    `;

    return Response.json(assessments);
  } catch (error) {
    console.error("Admin assessments error:", error);
    return Response.json(
      { error: "Failed to fetch assessments" },
      { status: 500 }
    );
  }
}