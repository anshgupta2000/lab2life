import { sendEmail } from "@/app/api/utils/send-email";
import sql from "../utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, name = "", source = "website" } = body;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return Response.json(
        { error: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    // Get client info
    const clientIP =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "";

    try {
      // Check if email already exists
      const existingSubscriber = await sql`
        SELECT id FROM newsletter_subscribers 
        WHERE LOWER(email) = LOWER(${email})
      `;

      if (existingSubscriber.length > 0) {
        return Response.json(
          { message: "You're already subscribed to our newsletter!" },
          { status: 200 },
        );
      }

      // Add to newsletter
      await sql`
        INSERT INTO newsletter_subscribers (
          email, name, source, ip_address, user_agent, status, created_at
        ) VALUES (
          ${email}, ${name}, ${source}, ${clientIP}, ${userAgent}, 'active', NOW()
        )
      `;

      // Send welcome email
      try {
        await sendEmail({
          to: email,
          from: "Lab2Life <contact@lab2.life>",
          subject: "Welcome to Lab2Life Newsletter! 🌟",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #f3e8ff 0%, #fdf2f8 100%);">
              <div style="background: white; border-radius: 20px; padding: 30px; box-shadow: 0 10px 25px rgba(139, 92, 246, 0.1);">
                <div style="text-align: center; margin-bottom: 30px;">
                  <h1 style="color: #8b5cf6; margin: 0; font-size: 28px; font-weight: 300;">Welcome to Lab2Life!</h1>
                  <p style="color: #6b7280; margin: 5px 0 0 0; font-size: 14px;">Transform Your Health Through Lab Analysis</p>
                </div>
                
                <div style="background: linear-gradient(135deg, #10b981 0%, #34d399 100%); border-radius: 12px; padding: 20px; margin-bottom: 30px; text-align: center;">
                  <h2 style="color: white; margin: 0; font-size: 24px; font-weight: 500;">🎉 Thank you for subscribing!</h2>
                  <p style="color: #d1fae5; margin: 10px 0 0 0; font-size: 16px;">You're now part of our health transformation community</p>
                </div>
                
                <h3 style="color: #1f2937; font-size: 20px; margin: 0 0 20px 0;">${name ? `Hello ${name}` : "Hello"}!</h3>
                
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                  Welcome to the Lab2Life community! You'll now receive exclusive insights, health tips, and updates from our team of board-certified lifestyle medicine physicians.
                </p>
                
                <div style="background: #f9fafb; border-radius: 12px; padding: 20px; margin: 20px 0;">
                  <h3 style="color: #1f2937; font-size: 18px; margin: 0 0 15px 0;">What to expect in your inbox:</h3>
                  <ul style="color: #6b7280; font-size: 14px; line-height: 1.8; margin: 0; padding-left: 20px;">
                    <li>Weekly health insights from Dr. Shaifali & Dr. Pravina</li>
                    <li>Evidence-based tips for better lab results</li>
                    <li>Exclusive access to new programs and resources</li>
                    <li>Success stories from our community</li>
                    <li>Special offers on consultations and programs</li>
                  </ul>
                </div>
                
                <div style="background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); border-radius: 12px; padding: 20px; margin: 20px 0; text-align: center;">
                  <p style="color: white; margin: 0; font-size: 16px; font-weight: 500;">
                    🎁 Special Welcome Gift: Free Health Assessment
                  </p>
                  <a href="https://lab2life.com/assessments/metabolic-health" style="display: inline-block; margin-top: 10px; padding: 10px 20px; background: white; color: #8b5cf6; text-decoration: none; border-radius: 25px; font-weight: 500;">
                    Take Your Free Assessment
                  </a>
                </div>
                
                <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                  <p style="color: #6b7280; font-size: 14px; margin: 0;">
                    📞 Questions? Call us at 9687603795 | 📧 contact@lab2.life
                  </p>
                  <p style="color: #9ca3af; font-size: 12px; margin: 10px 0 0 0;">
                    You can unsubscribe at any time by clicking the link in our emails.
                  </p>
                </div>
              </div>
            </div>
          `,
          text: `Welcome to Lab2Life Newsletter!

${name ? `Hello ${name}` : "Hello"}!

Thank you for subscribing to our newsletter! You're now part of our health transformation community.

What to expect:
- Weekly health insights from Dr. Shaifali & Dr. Pravina
- Evidence-based tips for better lab results
- Exclusive access to new programs and resources
- Success stories from our community
- Special offers on consultations and programs

Special Welcome Gift: Take your free health assessment at https://lab2life.com/assessments/metabolic-health

Questions? Call us at 9687603795 or email contact@lab2.life

You can unsubscribe at any time.

Best regards,
Lab2Life Team`,
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError);
        // Continue even if email fails
      }

      return Response.json(
        {
          message:
            "Successfully subscribed! Check your email for a welcome message.",
          success: true,
        },
        { status: 200 },
      );
    } catch (dbError) {
      console.error("Database error:", dbError);
      return Response.json(
        { error: "Something went wrong. Please try again later." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return Response.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
