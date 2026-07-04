import sql from '../utils/sql.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { type, answers, score, timestamp } = body;

    if (!type || !answers) {
      return Response.json(
        { error: 'Missing required fields: type and answers' },
        { status: 400 }
      );
    }

    // Store the assessment in the database
    const result = await sql`
      INSERT INTO health_assessments (
        type, 
        answers, 
        score, 
        created_at,
        user_agent,
        ip_address
      ) VALUES (
        ${type}, 
        ${JSON.stringify(answers)}, 
        ${score || 0}, 
        ${timestamp || new Date().toISOString()},
        ${request.headers.get('user-agent') || 'Unknown'},
        ${request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'Unknown'}
      ) RETURNING id
    `;

    return Response.json({
      success: true,
      assessmentId: result[0].id,
      message: 'Assessment submitted successfully'
    });

  } catch (error) {
    console.error('Error submitting health assessment:', error);
    return Response.json(
      { error: 'Failed to submit assessment. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    // Get assessment statistics
    const stats = await sql`
      SELECT 
        type,
        COUNT(*) as total_assessments,
        AVG(score) as average_score,
        MIN(created_at) as first_assessment,
        MAX(created_at) as latest_assessment
      FROM health_assessments 
      WHERE created_at > NOW() - INTERVAL '30 days'
      GROUP BY type
      ORDER BY total_assessments DESC
    `;

    return Response.json({
      success: true,
      stats: stats
    });

  } catch (error) {
    console.error('Error fetching assessment stats:', error);
    return Response.json(
      { error: 'Failed to fetch assessment statistics' },
      { status: 500 }
    );
  }
}