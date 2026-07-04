import { useState } from "react";
import { testPanels } from "../data/book-a-test";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export function useBookTest() {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedPanel, setSelectedPanel] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    // Personal Information
    name: "",
    email: "",
    phone: "",
    emergencyContact: "",
    age: "",
    gender: "",

    // Address Information
    address: "",
    city: "",
    pincode: "",
    landmarks: "",

    // Collection Schedule
    preferredDate: "",
    preferredTime: "",
    collectionInstructions: "",

    // Medical Information
    hasExistingReports: false,
    isOnMedication: false,
    hasFastingRequirement: false,
    medicalHistory: "",
    notes: "",

    // Test & Payment
    testPanel: "",
    labTestName: "", // New field for specific lab test name
    price: 0,
  });

  const handleBookingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBookingForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const openBookingForm = (panelTitle = "") => {
    const selectedPanelData = testPanels.find(
      (panel) => panel.title === panelTitle,
    );
    setSelectedPanel(panelTitle);
    setBookingForm((prev) => ({
      ...prev,
      testPanel: panelTitle,
      labTestName: "", // Reset lab test name when opening form
      price: selectedPanelData?.price || 0,
    }));
    setShowBookingForm(true);
  };

  const closeBookingForm = () => {
    setShowBookingForm(false);
    setBookingForm({
      // Personal Information
      name: "",
      email: "",
      phone: "",
      emergencyContact: "",
      age: "",
      gender: "",

      // Address Information
      address: "",
      city: "",
      pincode: "",
      landmarks: "",

      // Collection Schedule
      preferredDate: "",
      preferredTime: "",
      collectionInstructions: "",

      // Medical Information
      hasExistingReports: false,
      isOnMedication: false,
      hasFastingRequirement: false,
      medicalHistory: "",
      notes: "",

      // Test & Payment
      testPanel: "",
      labTestName: "", // Reset lab test name when closing form
      price: 0,
    });
    setSelectedPanel("");
  };

  const handlePayment = async () => {
    // Validate required fields
    const requiredFields = [
      "name",
      "email",
      "phone",
      "age",
      "gender",
      "address",
      "city",
      "pincode",
      "preferredDate",
      "preferredTime",
    ];
    const missingFields = requiredFields.filter((field) => !bookingForm[field]);

    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(", ")}`);
      return;
    }

    setIsProcessingPayment(true);

    try {
      const res = await loadRazorpay();
      if (!res) {
        alert(
          "Razorpay SDK failed to load. Please check your internet connection.",
        );
        setIsProcessingPayment(false);
        return;
      }

      const response = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: bookingForm.price,
          testPanel: bookingForm.testPanel,
          customerDetails: {
            name: bookingForm.name,
            email: bookingForm.email,
            phone: bookingForm.phone,
            emergencyContact: bookingForm.emergencyContact,
            age: bookingForm.age,
            gender: bookingForm.gender,
            address: bookingForm.address,
            city: bookingForm.city,
            pincode: bookingForm.pincode,
            landmarks: bookingForm.landmarks,
            preferredDate: bookingForm.preferredDate,
            preferredTime: bookingForm.preferredTime,
            collectionInstructions: bookingForm.collectionInstructions,
            medicalHistory: bookingForm.medicalHistory,
            labTestName: bookingForm.labTestName, // Include lab test name
          },
        }),
      });

      if (!response.ok) throw new Error("Failed to create payment order");

      const orderData = await response.json();

      const options = {
        key:
          process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_live_RL6XYWDW9QPlST",
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Lab2Life",
        description: `${bookingForm.testPanel} - Home Collection Lab Test`,
        order_id: orderData.id,
        image:
          "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/",
        handler: async (response) => {
          try {
            const verifyResponse = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                bookingDetails: bookingForm,
              }),
            });

            if (verifyResponse.ok) {
              alert(
                "Payment successful! Your home collection has been booked. Our team will contact you within 2 hours to confirm the appointment.",
              );
              closeBookingForm();
            } else {
              throw new Error("Payment verification failed");
            }
          } catch (error) {
            console.error("Payment verification error:", error);
            alert(
              "Payment completed but verification failed. Please contact support.",
            );
          } finally {
            setIsProcessingPayment(false);
          }
        },
        prefill: {
          name: bookingForm.name,
          email: bookingForm.email,
          contact: bookingForm.phone,
        },
        notes: {
          testPanel: bookingForm.testPanel,
          labTestName: bookingForm.labTestName, // Include lab test name in notes
          address: `${bookingForm.address}, ${bookingForm.city} - ${bookingForm.pincode}`,
          preferredDate: bookingForm.preferredDate,
          preferredTime: bookingForm.preferredTime,
          age: bookingForm.age,
          gender: bookingForm.gender,
          hasExistingReports: bookingForm.hasExistingReports.toString(),
          isOnMedication: bookingForm.isOnMedication.toString(),
          medicalHistory: bookingForm.medicalHistory,
          notes: bookingForm.notes,
        },
        theme: { color: "#28a745" },
        modal: {
          ondismiss: () => {
            setIsProcessingPayment(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Error processing payment. Please try again or contact support.");
      setIsProcessingPayment(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    await handlePayment();
  };

  return {
    showBookingForm,
    openBookingForm,
    closeBookingForm,
    selectedPanel,
    bookingForm,
    handleBookingChange,
    handleBookingSubmit,
    isProcessingPayment,
  };
}
