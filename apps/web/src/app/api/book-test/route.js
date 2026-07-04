import sql from "../utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();

    // Extract comprehensive form fields
    const {
      // Personal Information
      name,
      email,
      phone,
      emergencyContact,
      age,
      gender,

      // Address Information
      address,
      city,
      pincode,
      landmarks,

      // Collection Schedule
      preferredDate,
      preferredTime,
      collectionInstructions,

      // Medical Information
      hasExistingReports,
      isOnMedication,
      hasFastingRequirement,
      medicalHistory,
      notes,

      // Test & Payment
      testPanel,
      labTestName, // New field for specific lab test name
    } = body;

    // Validate required fields
    const requiredFields = {
      name,
      email,
      phone,
      age,
      gender,
      address,
      city,
      pincode,
      preferredDate,
      preferredTime,
      testPanel,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(([key, value]) => !value)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      return Response.json(
        {
          error: `Please fill in all required fields: ${missingFields.join(", ")}`,
        },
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

    // Validate phone number (basic validation for Indian numbers)
    const phoneRegex = /^(\+91[-\s]?)?[0]?(91)?[6789]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ""))) {
      return Response.json(
        { error: "Please provide a valid phone number" },
        { status: 400 },
      );
    }

    // Validate pincode (6 digits)
    const pincodeRegex = /^[0-9]{6}$/;
    if (!pincodeRegex.test(pincode)) {
      return Response.json(
        { error: "Please provide a valid 6-digit pincode" },
        { status: 400 },
      );
    }

    // Validate age
    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      return Response.json(
        { error: "Please provide a valid age between 1 and 120" },
        { status: 400 },
      );
    }

    // Validate preferred date (not in the past)
    const selectedDate = new Date(preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      return Response.json(
        { error: "Preferred collection date cannot be in the past" },
        { status: 400 },
      );
    }

    // Get request metadata
    const userAgent = request.headers.get("user-agent") || "";
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIP = request.headers.get("x-real-ip");
    const ipAddress = forwardedFor?.split(",")[0] || realIP || "unknown";

    // Find test panel price from our data
    const testPanels = [
      // You would import this from your data file in a real scenario
      // For now, we'll use a simple price lookup
    ];

    // Get test panel price (you might want to validate this against your test panels data)
    let price = 0;
    // In a real implementation, you'd look up the price from your test panels data
    // For now, we'll accept whatever price was sent from the frontend
    if (body.price) {
      price = parseInt(body.price);
    }

    // Save comprehensive booking details to database
    const result = await sql`
      INSERT INTO test_bookings (
        name, email, phone, city, test_panel, preferred_time, 
        has_existing_reports, notes, price, ip_address, user_agent,
        emergency_contact, age, gender, address, pincode, landmarks,
        preferred_date, collection_instructions, is_on_medication,
        has_fasting_requirement, medical_history, lab_test_name
      ) VALUES (
        ${name}, ${email}, ${phone}, ${city}, ${testPanel}, ${preferredTime},
        ${hasExistingReports || false}, ${notes || ""}, ${price}, ${ipAddress}, ${userAgent},
        ${emergencyContact || ""}, ${ageNum}, ${gender}, ${address}, ${pincode}, ${landmarks || ""},
        ${preferredDate}, ${collectionInstructions || ""}, ${isOnMedication || false},
        ${hasFastingRequirement || false}, ${medicalHistory || ""}, ${labTestName || ""}
      ) RETURNING id
    `;

    const bookingId = result[0].id;

    // Generate a booking reference
    const bookingRef = `LAB${bookingId.toString().padStart(6, "0")}`;

    // In a real implementation, you would:
    // 1. Send confirmation emails to the patient and team
    // 2. Send SMS confirmations with booking details
    // 3. Schedule follow-up calls for appointment confirmation
    // 4. Integrate with lab partner APIs for scheduling
    // 5. Create calendar events for the collection team
    // 6. Send pre-collection instructions based on test requirements

    console.log("New comprehensive home collection booking:", {
      bookingId,
      bookingRef,
      name,
      email,
      phone,
      address: `${address}, ${city} - ${pincode}`,
      testPanel,
      preferredDate,
      preferredTime,
      timestamp: new Date().toISOString(),
    });

    return Response.json(
      {
        message:
          "Home collection booking confirmed! Our team will contact you within 2 hours to confirm the appointment details.",
        bookingRef: bookingRef,
        bookingId: bookingId,
        success: true,
        estimatedContact: "within 2 hours",
        collectionDate: preferredDate,
        nextSteps: [
          "Our lab coordination team will call you to confirm timing and address",
          "You'll receive collection instructions via SMS and email 24 hours before",
          "Our trained phlebotomist will visit your address at the scheduled time",
          "Test results will be available within 24-48 hours via email and SMS",
          "Follow-up consultation will be scheduled to discuss your results",
        ],
        preparationInstructions:
          testPanel.includes("fasting") ||
          testPanel.includes("Lipid") ||
          testPanel.includes("Glucose")
            ? "Please ensure 12-hour fasting before sample collection (water is allowed)"
            : "No special preparation required for your selected tests",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error processing comprehensive test booking:", error);
    return Response.json(
      {
        error:
          "Something went wrong while processing your booking. Please try again or call us at 9687603795.",
        details:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 },
    );
  }
}
