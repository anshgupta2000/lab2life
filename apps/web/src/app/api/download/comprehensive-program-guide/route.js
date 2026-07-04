import { generateProgramGuideHTML } from "./utils/generateProgramGuideHTML";

// This endpoint generates and serves the comprehensive program guide as a PDF
export async function GET(request) {
  try {
    // Generate comprehensive program guide content
    const guideContent = generateProgramGuideHTML();

    // Convert HTML to PDF (in a real implementation, you'd use a PDF generation library)
    // For now, we'll return the HTML content that can be saved as PDF

    return new Response(guideContent, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="Lab2Life-Comprehensive-Program-Guide.html"',
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Error generating program guide:", error);
    return Response.json(
      { error: "Failed to generate program guide" },
      { status: 500 },
    );
  }
}
