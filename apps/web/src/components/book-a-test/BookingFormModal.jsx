import {
  X,
  IndianRupee,
  CreditCard,
  MapPin,
  Clock,
  User,
  Phone,
} from "lucide-react";

export default function BookingFormModal({
  show,
  onClose,
  selectedPanel,
  bookingForm,
  handleBookingChange,
  handleBookingSubmit,
  isProcessingPayment,
}) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">
                Home Collection Booking: {selectedPanel || "General Inquiry"}
              </h3>
              <div className="flex items-center mt-2 text-green-600 font-semibold">
                <IndianRupee className="h-4 w-4" />
                <span className="text-xl">
                  {bookingForm.price.toLocaleString("en-IN")}
                </span>
                <span className="ml-2 text-sm text-gray-500">
                  (Free Home Collection)
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleBookingSubmit} className="space-y-8">
            {/* Personal Information Section */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <User className="h-5 w-5 text-blue-600 mr-2" />
                <h4 className="font-semibold text-gray-900">
                  Personal Information
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={bookingForm.name}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={bookingForm.email}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={bookingForm.phone}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact Number
                  </label>
                  <input
                    type="tel"
                    name="emergencyContact"
                    value={bookingForm.emergencyContact || ""}
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Alternative contact number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age *
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={bookingForm.age || ""}
                    onChange={handleBookingChange}
                    required
                    min="1"
                    max="120"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Your age"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    value={bookingForm.gender || ""}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Address Information Section */}
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <MapPin className="h-5 w-5 text-green-600 mr-2" />
                <h4 className="font-semibold text-gray-900">
                  Home Collection Address
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Complete Address *
                  </label>
                  <textarea
                    name="address"
                    value={bookingForm.address || ""}
                    onChange={handleBookingChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="House/Flat No., Building Name, Street Name, Area"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={bookingForm.city}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Your city"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={bookingForm.pincode || ""}
                    onChange={handleBookingChange}
                    required
                    pattern="[0-9]{6}"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="6-digit pincode"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nearby Landmarks
                  </label>
                  <input
                    type="text"
                    name="landmarks"
                    value={bookingForm.landmarks || ""}
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Hospital, School, Mall, Metro Station, etc."
                  />
                </div>
              </div>
            </div>

            {/* Collection Schedule Section */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Clock className="h-5 w-5 text-purple-600 mr-2" />
                <h4 className="font-semibold text-gray-900">
                  Collection Schedule
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Collection Date *
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={bookingForm.preferredDate || ""}
                    onChange={handleBookingChange}
                    required
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Collection Time *
                  </label>
                  <select
                    name="preferredTime"
                    value={bookingForm.preferredTime}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                  >
                    <option value="">Select preferred time</option>
                    <option value="early-morning">
                      Early Morning (6 AM - 8 AM)
                    </option>
                    <option value="morning">Morning (8 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                    <option value="evening">Evening (4 PM - 8 PM)</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Instructions for Collection Team
                  </label>
                  <textarea
                    name="collectionInstructions"
                    value={bookingForm.collectionInstructions || ""}
                    onChange={handleBookingChange}
                    rows={2}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Building entry instructions, floor details, parking availability, etc."
                  />
                </div>
              </div>
            </div>

            {/* Medical Information Section */}
            <div className="bg-orange-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Phone className="h-5 w-5 text-orange-600 mr-2" />
                <h4 className="font-semibold text-gray-900">
                  Medical Information
                </h4>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name of the Lab Test
                  </label>
                  <input
                    type="text"
                    name="labTestName"
                    value={bookingForm.labTestName || ""}
                    onChange={handleBookingChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Specific lab test name (if different from selected panel)"
                  />
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="hasExistingReports"
                      checked={bookingForm.hasExistingReports}
                      onChange={handleBookingChange}
                      className="rounded border-gray-300 text-[#28a745] shadow-sm focus:border-[#28a745] focus:ring focus:ring-[#28a745] focus:ring-opacity-50"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      I have existing reports I'd like to share
                    </span>
                  </label>
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="isOnMedication"
                      checked={bookingForm.isOnMedication || false}
                      onChange={handleBookingChange}
                      className="rounded border-gray-300 text-[#28a745] shadow-sm focus:border-[#28a745] focus:ring focus:ring-[#28a745] focus:ring-opacity-50"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Currently taking medications
                    </span>
                  </label>
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="hasFastingRequirement"
                      checked={bookingForm.hasFastingRequirement || false}
                      onChange={handleBookingChange}
                      className="rounded border-gray-300 text-[#28a745] shadow-sm focus:border-[#28a745] focus:ring focus:ring-[#28a745] focus:ring-opacity-50"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      I understand the fasting requirements for my tests
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medical History / Current Medications
                  </label>
                  <textarea
                    name="medicalHistory"
                    value={bookingForm.medicalHistory || ""}
                    onChange={handleBookingChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Any medical conditions, allergies, current medications, or special health considerations"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={bookingForm.notes}
                    onChange={handleBookingChange}
                    rows={2}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#28a745] focus:border-transparent outline-none"
                    placeholder="Any other questions or requirements?"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">
                Payment Summary
              </h4>
              <div className="flex justify-between items-center">
                <span>Test Panel: {selectedPanel || "General Booking"}</span>
                <div className="flex items-center font-semibold">
                  <IndianRupee className="h-4 w-4" />
                  {bookingForm.price.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="flex justify-between items-center text-sm text-green-600 mt-1">
                <span>Home Collection Fee:</span>
                <span className="font-medium">FREE</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Secure payment processed by Razorpay • Results within 24-48
                hours
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isProcessingPayment}
                className="flex-1 px-6 py-3 bg-[#28a745] text-white rounded-lg hover:bg-green-600 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isProcessingPayment ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    Book Home Collection - ₹
                    {bookingForm.price.toLocaleString("en-IN")}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
