"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Calendar,
  Phone,
  Mail,
  MapPin,
  IndianRupee,
  Search,
  Filter,
  Download,
  Eye,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  User,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const { data: user, loading: userLoading } = useUser();

  // Redirect if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin/bookings";
    }
  }, [user, userLoading]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/bookings");
      if (!response.ok) {
        throw new Error("Failed to fetch bookings");
      }
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "failed":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "failed":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.phone.includes(searchTerm) ||
      booking.test_panel.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || booking.payment_status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
          <div className="animate-pulse flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mr-4"></div>
            <span className="text-gray-600 text-lg">Loading Bookings...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-light text-gray-900 mb-4">
            Error Loading Bookings
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchBookings}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a
                href="/admin/dashboard"
                className="p-2 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full hover:bg-white/70 transition-all"
              >
                <Users className="h-5 w-5 text-purple-600" />
              </a>
              <div>
                <h1 className="text-3xl font-light text-gray-900">
                  Test Bookings Management
                </h1>
                <p className="text-gray-600 mt-1">
                  {filteredBookings.length} test bookings found •
                  <a
                    href="/admin/lab-reports"
                    className="text-purple-600 hover:text-purple-700 font-medium ml-1"
                  >
                    View Lab Report Uploads →
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="/admin/lab-reports"
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full hover:from-blue-600 hover:to-cyan-600 transition-all flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                Lab Reports
              </a>

              <button
                onClick={fetchBookings}
                className="p-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full hover:bg-white/70 transition-all"
                title="Refresh Data"
              >
                <RefreshCw className="h-5 w-5 text-purple-600" />
              </button>

              <button className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full hover:from-green-600 hover:to-emerald-600 transition-all flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Information Box */}
        <div className="bg-blue-50/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-blue-200/50 mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-2xl">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-blue-900 mb-2">
                About Test Bookings vs Lab Report Uploads
              </h3>
              <div className="text-sm text-blue-800 space-y-2">
                <p>
                  <strong>This page shows:</strong> New test bookings where
                  customers order lab tests to be conducted.
                </p>
                <p>
                  <strong>Lab Report Uploads:</strong> Existing reports uploaded
                  by customers for analysis.{" "}
                  <a
                    href="/admin/lab-reports"
                    className="underline font-medium"
                  >
                    View Lab Reports →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, phone, or test..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Customer Info */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <User className="h-4 w-4 text-purple-500" />
                      <h3 className="font-medium text-gray-900">
                        {booking.name}
                      </h3>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        <span>{booking.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        <span>{booking.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Test Details */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-blue-500" />
                      <span className="font-medium text-gray-900">
                        Test Panel
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {booking.test_panel}
                    </p>
                  </div>

                  {/* Location */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-gray-900">
                        Location
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>{booking.city}</p>
                      {booking.pincode && <p>PIN: {booking.pincode}</p>}
                    </div>
                  </div>

                  {/* Payment & Dates */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <IndianRupee className="h-4 w-4 text-orange-500" />
                      <span className="font-medium text-gray-900">
                        {formatCurrency(booking.price)}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(booking.created_at)}</span>
                      </div>
                      {booking.preferred_date && (
                        <p>
                          Preferred:{" "}
                          {new Date(booking.preferred_date).toLocaleDateString(
                            "en-IN",
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium border ${getStatusColor(booking.payment_status)}`}
                  >
                    {getStatusIcon(booking.payment_status)}
                    {booking.payment_status.charAt(0).toUpperCase() +
                      booking.payment_status.slice(1)}
                  </div>

                  <button
                    onClick={() => setSelectedBooking(booking)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2 text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-lg border border-purple-100/50 text-center">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-light text-gray-900 mb-2">
              No bookings found
            </h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== "all"
                ? "Try adjusting your search or filters."
                : "No test bookings have been made yet."}
            </p>
          </div>
        )}
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-light text-gray-900">
                Booking Details
              </h2>
              <button
                onClick={() => setSelectedBooking(null)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
              >
                <XCircle className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Customer Information */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Customer Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Name</p>
                    <p className="font-medium">{selectedBooking.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Age</p>
                    <p className="font-medium">
                      {selectedBooking.age || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Email</p>
                    <p className="font-medium">{selectedBooking.email}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Phone</p>
                    <p className="font-medium">{selectedBooking.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Gender</p>
                    <p className="font-medium">
                      {selectedBooking.gender || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Emergency Contact</p>
                    <p className="font-medium">
                      {selectedBooking.emergency_contact || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Test Information */}
              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Test Information
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600">Test Panel</p>
                    <p className="font-medium">{selectedBooking.test_panel}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Price</p>
                    <p className="font-medium text-lg">
                      {formatCurrency(selectedBooking.price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Preferred Date</p>
                    <p className="font-medium">
                      {selectedBooking.preferred_date
                        ? new Date(
                            selectedBooking.preferred_date,
                          ).toLocaleDateString("en-IN")
                        : "Not specified"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Preferred Time</p>
                    <p className="font-medium">
                      {selectedBooking.preferred_time || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              {(selectedBooking.notes ||
                selectedBooking.medical_history ||
                selectedBooking.is_on_medication) && (
                <div className="bg-green-50 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Additional Information
                  </h3>
                  <div className="space-y-3 text-sm">
                    {selectedBooking.notes && (
                      <div>
                        <p className="text-gray-600">Notes</p>
                        <p className="font-medium">{selectedBooking.notes}</p>
                      </div>
                    )}
                    {selectedBooking.medical_history && (
                      <div>
                        <p className="text-gray-600">Medical History</p>
                        <p className="font-medium">
                          {selectedBooking.medical_history}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-gray-600">On Medication</p>
                      <p className="font-medium">
                        {selectedBooking.is_on_medication ? "Yes" : "No"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">Has Fasting Requirement</p>
                      <p className="font-medium">
                        {selectedBooking.has_fasting_requirement ? "Yes" : "No"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Status */}
              <div className="bg-purple-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <IndianRupee className="h-5 w-5" />
                  Payment Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Payment Status</p>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedBooking.payment_status)}`}
                    >
                      {getStatusIcon(selectedBooking.payment_status)}
                      {selectedBooking.payment_status.charAt(0).toUpperCase() +
                        selectedBooking.payment_status.slice(1)}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">Order ID</p>
                    <p className="font-medium font-mono text-xs">
                      {selectedBooking.razorpay_order_id || "Not available"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Payment ID</p>
                    <p className="font-medium font-mono text-xs">
                      {selectedBooking.razorpay_payment_id || "Not available"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Booking Date</p>
                    <p className="font-medium">
                      {formatDate(selectedBooking.created_at)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
