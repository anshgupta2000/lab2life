import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const formData = await request.formData();

    // Extract form fields
    const name = formData.get("name");
    const age = formData.get("age");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const reportFile = formData.get("reportFile");

    // Validate required fields
    if (!name || !age || !email || !phone || !reportFile) {
      return Response.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    // Validate file
    if (!reportFile || reportFile.size === 0) {
      return Response.json(
        { error: "Please upload a valid lab report file" },
        { status: 400 },
      );
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (reportFile.size > maxSize) {
      return Response.json(
        { error: "File size must be less than 10MB" },
        { status: 400 },
      );
    }

    // Check file type
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png",
    ];
    if (!allowedTypes.includes(reportFile.type)) {
      return Response.json(
        { error: "File must be PDF, JPG, or PNG format" },
        { status: 400 },
      );
    }

    // Generate a case ID
    const caseId = `LAB${Date.now().toString().slice(-6)}`;

    // Get client info
    const clientIP =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";

    try {
      // Save lab report submission to database
      const result = await sql`
        INSERT INTO lab_reports (
          case_id, patient_name, patient_age, patient_email, patient_phone,
          file_name, file_size, file_type, ip_address, user_agent
        ) VALUES (
          ${caseId}, ${name}, ${parseInt(age)}, ${email}, ${phone},
          ${reportFile.name}, ${reportFile.size}, ${reportFile.type}, ${clientIP}, ${userAgent}
        )
        RETURNING id, case_id
      `;

      console.log("Lab report saved to database:", {
        id: result[0].id,
        caseId: result[0].case_id,
        patient: name,
        timestamp: new Date().toISOString(),
      });

      // TODO: In a complete implementation, you would also:
      // 1. Upload the file to secure storage (AWS S3, etc.) and store the file_url
      // 2. Send confirmation emails to the patient and medical team
      // 3. Queue the report for analysis by medical professionals

      return Response.json(
        {
          message:
            "Lab report submitted successfully! Our medical team will analyze your report and contact you within 24-48 hours with detailed insights.",
          caseId: caseId,
          success: true,
        },
        { status: 200 },
      );
    } catch (dbError) {
      console.error("Database error saving lab report:", dbError);
      return Response.json(
        { error: "Failed to save your submission. Please try again." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error processing lab report submission:", error);
    return Response.json(
      {
        error:
          "Something went wrong while processing your report. Please try again later.",
      },
      { status: 500 },
    );
  }
}
