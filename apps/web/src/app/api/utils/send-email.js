export async function sendEmail({ to, from, subject, html, text }) {
  try {
    // Check if we have the required environment variable
    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY environment variable is not set");
    }

    console.log("Sending email:", {
      to: Array.isArray(to) ? to.join(", ") : to,
      from: from || "onboarding@resend.dev",
      subject,
      timestamp: new Date().toISOString(),
    });

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: from || "onboarding@resend.dev",
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        text,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Email send failed:", {
        status: response.status,
        statusText: response.statusText,
        error: data,
        to: Array.isArray(to) ? to.join(", ") : to,
        subject,
      });
      throw new Error(
        data.message || `HTTP ${response.status}: ${response.statusText}`,
      );
    }

    console.log("Email sent successfully:", {
      id: data.id,
      to: Array.isArray(to) ? to.join(", ") : to,
      subject,
    });

    return { id: data.id };
  } catch (error) {
    console.error("Email sending error:", {
      error: error.message,
      to: Array.isArray(to) ? to.join(", ") : to,
      subject,
      hasApiKey: !!process.env.RESEND_API_KEY,
    });
    throw error;
  }
}
