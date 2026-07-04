import { sendEmail } from "@/app/api/utils/send-email";
import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      phoneNumber,
      email,
      query,
      healthGoals = "",
      preferredTime = "",
    } = body;

    // Validate required fields
    if (!fullName || !phoneNumber || !email || !query) {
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

    // Get user's IP and user agent for tracking
    const userIp =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";

    // Store in database first (this ensures we don't lose submissions even if email fails)
    let contactId;
    try {
      const result = await sql`
        INSERT INTO contact_submissions (
          full_name, phone_number, email, query, health_goals, 
          preferred_time, ip_address, user_agent, status
        ) VALUES (
          ${fullName}, ${phoneNumber}, ${email}, ${query}, ${healthGoals},
          ${preferredTime}, ${userIp}, ${userAgent}, 'new'
        ) RETURNING id
      `;
      contactId = result[0].id;
      console.log(
        `Contact form submission saved to database with ID: ${contactId}`,
      );
    } catch (dbError) {
      console.error("Failed to save contact submission to database:", dbError);
      // Continue execution even if database fails, but log the error
    }

    // Log the form submission
    console.log("New contact form submission:", {
      id: contactId,
      fullName,
      phoneNumber,
      email,
      query,
      healthGoals,
      preferredTime,
      timestamp: new Date().toISOString(),
    });

    // Send confirmation email to user
    try {
      const userEmailResult = await sendEmail({
        to: email,
        from: "Lab2Life <contact@lab2.life>",
        subject: "Thank you for contacting Lab2Life - We'll be in touch soon!",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #f3e8ff 0%, #fdf2f8 100%);">
            <div style="background: white; border-radius: 20px; padding: 30px; box-shadow: 0 10px 25px rgba(139, 92, 246, 0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #8b5cf6; margin: 0; font-size: 28px; font-weight: 300;">Lab2Life</h1>
                <p style="color: #6b7280; margin: 5px 0 0 0; font-size: 14px;">Transform Your Health Through Lab Analysis</p>
              </div>
              
              <h2 style="color: #1f2937; font-size: 24px; font-weight: 300; margin-bottom: 20px;">Hello ${fullName},</h2>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Thank you for reaching out to Lab2Life! We've received your consultation request and our team of board-certified lifestyle medicine physicians will review your message and get back to you within 24 hours.
              </p>
              
              <div style="background: #f9fafb; border-radius: 12px; padding: 20px; margin: 20px 0;">
                <h3 style="color: #1f2937; font-size: 18px; margin: 0 0 15px 0;">What happens next:</h3>
                <ul style="color: #6b7280; font-size: 14px; line-height: 1.8; margin: 0; padding-left: 20px;">
                  <li>Our medical team will review your health concerns</li>
                  <li>We'll contact you within 24 hours to schedule your consultation</li>
                  <li>You'll receive personalized recommendations based on your needs</li>
                  <li>We'll discuss the best program options for your health goals</li>
                </ul>
              </div>
              
              <div style="background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); border-radius: 12px; padding: 20px; margin: 20px 0; text-align: center;">
                <p style="color: white; margin: 0; font-size: 16px; font-weight: 500;">
                  🩺 Our expert team includes Dr. Shaifali Gupta & Dr. Pravina Kale
                </p>
                <p style="color: #f3e8ff; margin: 5px 0 0 0; font-size: 14px;">
                  Board-certified Lifestyle Medicine Physicians
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 14px; margin: 0;">
                  📞 Call us: <strong>9687603795</strong> | 📧 Email: <strong>contact@lab2.life</strong>
                </p>
              </div>
              
              ${
                contactId
                  ? `<div style="text-align: center; margin-top: 15px; font-size: 12px; color: #9ca3af;">
                <p>Reference ID: ${contactId}</p>
              </div>`
                  : ""
              }
            </div>
          </div>
        `,
        text: `Hello ${fullName},

Thank you for contacting Lab2Life! We've received your consultation request and will get back to you within 24 hours.

Our medical team will review your health concerns and contact you to schedule your consultation.

Contact us: 9687603795 | contact@lab2.life

${contactId ? `Reference ID: ${contactId}` : ""}

Best regards,
Lab2Life Team`,
      });

      // Log email to database
      if (contactId) {
        try {
          await sql`
            INSERT INTO email_logs (to_email, from_email, subject, email_type, status, resend_id)
            VALUES (${email}, 'Lab2Life <contact@lab2.life>', 'Thank you for contacting Lab2Life - We\'ll be in touch soon!', 'contact_confirmation', 'sent', ${userEmailResult.id || ""})
          `;
        } catch (logError) {
          console.error("Failed to log user email:", logError);
        }
      }

      console.log(
        "User confirmation email sent successfully:",
        userEmailResult.id,
      );
    } catch (emailError) {
      console.error("Failed to send user confirmation email:", emailError);
      // Log email failure to database
      if (contactId) {
        try {
          await sql`
            INSERT INTO email_logs (to_email, from_email, subject, email_type, status, error_message)
            VALUES (${email}, 'Lab2Life <contact@lab2.life>', 'Thank you for contacting Lab2Life - We\'ll be in touch soon!', 'contact_confirmation', 'failed', ${emailError.message || "Unknown error"})
          `;
        } catch (logError) {
          console.error("Failed to log email error:", logError);
        }
      }
      // Continue execution even if email fails
    }

    // Send notification to Lab2Life team
    try {
      const teamEmailResult = await sendEmail({
        to: ["lab2life2906@gmail.com"],
        from: "Lab2Life Notifications <contact@lab2.life>",
        subject: `🚨 New Consultation Request from ${fullName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #8b5cf6; margin-bottom: 20px;">🚨 New Consultation Request</h2>
            
            <div style="background: #f9fafb; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #1f2937;">📋 Contact Information</h3>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phoneNumber}</p>
              ${preferredTime ? `<p><strong>Preferred Time:</strong> ${preferredTime}</p>` : ""}
              ${contactId ? `<p><strong>Reference ID:</strong> ${contactId}</p>` : ""}
            </div>
            
            ${
              healthGoals
                ? `
            <div style="background: #f0f9ff; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #1f2937;">🎯 Health Goals</h3>
              <p>${healthGoals}</p>
            </div>
            `
                : ""
            }
            
            <div style="background: #fef3c7; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #1f2937;">💬 Message</h3>
              <p>${query}</p>
            </div>
            
            <div style="background: #fee2e2; border-radius: 12px; padding: 15px; margin-bottom: 20px;">
              <p style="margin: 0; color: #dc2626; font-weight: 600;">⚡ ACTION REQUIRED: Contact within 24 hours</p>
            </div>
            
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280;">
              <p>Submitted: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
              <p>IP Address: ${userIp}</p>
            </div>
          </div>
        `,
        text: `🚨 NEW CONSULTATION REQUEST

Name: ${fullName}
Email: ${email}
Phone: ${phoneNumber}
${preferredTime ? `Preferred Time: ${preferredTime}` : ""}
${contactId ? `Reference ID: ${contactId}` : ""}

${healthGoals ? `Health Goals: ${healthGoals}` : ""}

Message: ${query}

⚡ ACTION REQUIRED: Contact within 24 hours

Submitted: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
IP Address: ${userIp}`,
      });

      // Log team email to database
      if (contactId) {
        try {
          await sql`
            INSERT INTO email_logs (to_email, from_email, subject, email_type, status, resend_id)
            VALUES ('lab2life2906@gmail.com', 'Lab2Life Notifications <contact@lab2.life>', ${"🚨 New Consultation Request from " + fullName}, 'contact_notification', 'sent', ${teamEmailResult.id || ""})
          `;
        } catch (logError) {
          console.error("Failed to log team email:", logError);
        }
      }

      console.log(
        "Team notification email sent successfully:",
        teamEmailResult.id,
      );
    } catch (emailError) {
      console.error(
        "❌ CRITICAL: Failed to send team notification email:",
        emailError,
      );
      // Log email failure to database
      if (contactId) {
        try {
          await sql`
            INSERT INTO email_logs (to_email, from_email, subject, email_type, status, error_message)
            VALUES ('lab2life2906@gmail.com', 'Lab2Life Notifications <contact@lab2.life>', ${"🚨 New Consultation Request from " + fullName}, 'contact_notification', 'failed', ${emailError.message || "Unknown error"})
          `;
        } catch (logError) {
          console.error("Failed to log email error:", logError);
        }
      }

      // This is critical - team should know about failed notifications
      console.error(
        "💥 TEAM NOTIFICATION FAILED - Manual follow-up required for contact ID:",
        contactId,
      );
    }

    return Response.json(
      {
        message:
          "Thank you for reaching out! We'll get back to you within 24 hours.",
        success: true,
        contactId: contactId,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return Response.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
