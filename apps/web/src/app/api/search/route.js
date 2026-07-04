import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const category = searchParams.get("category") || "all";

    if (!query || query.trim().length < 2) {
      return Response.json(
        {
          error: "Search query must be at least 2 characters long",
        },
        { status: 400 },
      );
    }

    const searchTerm = `%${query.toLowerCase()}%`;
    let results = {
      programs: [],
      assessments: [],
      resources: [],
      bookings: [],
    };

    // Search programs (static data for now)
    if (category === "all" || category === "programs") {
      const programs = [
        {
          id: 1,
          title: "Blood Report Analysis",
          description:
            "Complete blood work interpretation and lifestyle recommendations",
          url: "/programs/blood-report",
          category: "Programs",
        },
        {
          id: 2,
          title: "Cholesterol Management",
          description:
            "Heart-healthy lifestyle program for cholesterol optimization",
          url: "/programs/cholesterol",
          category: "Programs",
        },
        {
          id: 3,
          title: "Gut Check Program",
          description:
            "Digestive health assessment and gut microbiome optimization",
          url: "/programs/gut-check",
          category: "Programs",
        },
        {
          id: 4,
          title: "Inflammation Reduction",
          description:
            "Anti-inflammatory lifestyle program for chronic conditions",
          url: "/programs/inflammation",
          category: "Programs",
        },
        {
          id: 5,
          title: "Mind Reset Program",
          description:
            "Mental wellness and stress management through lifestyle medicine",
          url: "/programs/mind-reset",
          category: "Programs",
        },
        {
          id: 6,
          title: "Pain Decoder",
          description:
            "Chronic pain management through lifestyle medicine approach",
          url: "/programs/pain-decoder",
          category: "Programs",
        },
        {
          id: 7,
          title: "Sugar Code Program",
          description: "Diabetes prevention and blood sugar optimization",
          url: "/programs/sugar-code",
          category: "Programs",
        },
        {
          id: 8,
          title: "Weight Rewind",
          description: "Sustainable weight management and metabolic health",
          url: "/programs/weight-rewind",
          category: "Programs",
        },
      ];

      results.programs = programs.filter(
        (program) =>
          program.title.toLowerCase().includes(query.toLowerCase()) ||
          program.description.toLowerCase().includes(query.toLowerCase()),
      );
    }

    // Search assessments
    if (category === "all" || category === "assessments") {
      const assessments = [
        {
          id: 1,
          title: "Metabolic Health Assessment",
          description:
            "Evaluate your metabolic health with our comprehensive questionnaire",
          url: "/assessments/metabolic-health",
          category: "Assessments",
        },
        {
          id: 2,
          title: "Digestive Health Assessment",
          description: "Assess your gut health and digestive wellness",
          url: "/assessments/digestive-health",
          category: "Assessments",
        },
        {
          id: 3,
          title: "Sleep Quality Assessment",
          description: "Evaluate your sleep patterns and quality",
          url: "/assessments/sleep-quality",
          category: "Assessments",
        },
        {
          id: 4,
          title: "Stress & Lifestyle Assessment",
          description: "Assess your stress levels and lifestyle factors",
          url: "/assessments/stress-lifestyle",
          category: "Assessments",
        },
      ];

      results.assessments = assessments.filter(
        (assessment) =>
          assessment.title.toLowerCase().includes(query.toLowerCase()) ||
          assessment.description.toLowerCase().includes(query.toLowerCase()),
      );
    }

    // Search resources
    if (category === "all" || category === "resources") {
      const resources = [
        {
          id: 1,
          title: "Blood Work Interpretation Guide",
          description: "Complete guide to understanding your lab results",
          url: "/downloads/blood-work-guide",
          category: "Resources",
        },
        {
          id: 2,
          title: "Anti-Inflammatory Meal Plans",
          description: "Nutrition guide for reducing inflammation",
          url: "/downloads/anti-inflammatory-meals",
          category: "Resources",
        },
        {
          id: 3,
          title: "Sleep Optimization Checklist",
          description: "Comprehensive checklist for better sleep quality",
          url: "/downloads/sleep-optimization-checklist",
          category: "Resources",
        },
        {
          id: 4,
          title: "Stress Management Toolkit",
          description: "Tools and techniques for managing stress effectively",
          url: "/downloads/stress-management-toolkit",
          category: "Resources",
        },
      ];

      results.resources = resources.filter(
        (resource) =>
          resource.title.toLowerCase().includes(query.toLowerCase()) ||
          resource.description.toLowerCase().includes(query.toLowerCase()),
      );
    }

    // Search health assessments from database
    if (category === "all" || category === "assessments") {
      try {
        const dbAssessments = await sql`
          SELECT DISTINCT type, COUNT(*) as count
          FROM health_assessments 
          WHERE LOWER(type) LIKE ${searchTerm}
          GROUP BY type
          ORDER BY count DESC
          LIMIT 10
        `;

        results.assessmentData = dbAssessments.map((assessment) => ({
          id: assessment.type,
          title: `${assessment.type} Assessment Results`,
          description: `${assessment.count} completed assessments`,
          url: `/assessments/${assessment.type}`,
          category: "Assessment Data",
        }));
      } catch (error) {
        console.error("Error searching assessments:", error);
        results.assessmentData = [];
      }
    }

    // Search test bookings (admin only - would need auth check)
    if (category === "bookings") {
      try {
        const bookings = await sql`
          SELECT id, name, email, test_panel, created_at
          FROM test_bookings 
          WHERE LOWER(name) LIKE ${searchTerm} 
             OR LOWER(email) LIKE ${searchTerm}
             OR LOWER(test_panel) LIKE ${searchTerm}
          ORDER BY created_at DESC
          LIMIT 20
        `;

        results.bookings = bookings.map((booking) => ({
          id: booking.id,
          title: `${booking.name} - ${booking.test_panel}`,
          description: `Booking by ${booking.email} on ${new Date(booking.created_at).toLocaleDateString()}`,
          url: `/admin/bookings/${booking.id}`,
          category: "Bookings",
        }));
      } catch (error) {
        console.error("Error searching bookings:", error);
        results.bookings = [];
      }
    }

    // Calculate total results
    const totalResults = Object.values(results).reduce((total, items) => {
      return total + (Array.isArray(items) ? items.length : 0);
    }, 0);

    return Response.json({
      query,
      category,
      totalResults,
      results,
    });
  } catch (error) {
    console.error("Search error:", error);
    return Response.json(
      { error: "Search failed. Please try again." },
      { status: 500 },
    );
  }
}
