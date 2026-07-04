import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    // Fetch all lab reports with latest first
    const reports = await sql`
      SELECT 
        id,
        case_id,
        patient_name,
        patient_age,
        patient_email,
        patient_phone,
        file_name,
        file_size,
        file_type,
        file_url,
        analysis_status,
        analysis_notes,
        analyzed_by,
        analyzed_at,
        priority_level,
        follow_up_required,
        created_at,
        updated_at
      FROM lab_reports 
      ORDER BY created_at DESC
    `;

    return Response.json({
      success: true,
      reports: reports,
      total: reports.length,
    });
  } catch (error) {
    console.error("Error fetching lab reports:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to fetch lab reports",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { reportId, status, notes } = body;

    if (!reportId || !status) {
      return Response.json(
        {
          success: false,
          error: "Report ID and status are required",
        },
        { status: 400 }
      );
    }

    // Validate status
    const validStatuses = ['pending', 'in_progress', 'completed', 'requires_follow_up'];
    if (!validStatuses.includes(status)) {
      return Response.json(
        {
          success: false,
          error: "Invalid status value",
        },
        { status: 400 }
      );
    }

    // Update the report
    const updateFields = [];
    const updateValues = [];
    let paramIndex = 1;

    updateFields.push(`analysis_status = $${paramIndex++}`);
    updateValues.push(status);

    if (notes) {
      updateFields.push(`analysis_notes = $${paramIndex++}`);
      updateValues.push(notes);
    }

    if (status === 'completed' || status === 'requires_follow_up') {
      updateFields.push(`analyzed_at = NOW()`);
    }

    updateFields.push(`updated_at = NOW()`);
    updateValues.push(reportId);

    const updateQuery = `
      UPDATE lab_reports 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING id, analysis_status, updated_at
    `;

    const result = await sql(updateQuery, updateValues);

    if (result.length === 0) {
      return Response.json(
        {
          success: false,
          error: "Report not found",
        },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Report status updated successfully",
      report: result[0],
    });
  } catch (error) {
    console.error("Error updating lab report:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to update lab report",
      },
      { status: 500 }
    );
  }
}