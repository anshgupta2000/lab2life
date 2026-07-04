"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  Eye,
  Download,
  Filter,
  Search,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  User,
  Mail,
  Phone,
  Calendar,
  ArrowLeft,
  ExternalLink,
  Users,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminLabReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const { data: user, loading: userLoading } = useUser();

  // Redirect if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin/lab-reports";
    }
  }, [user, userLoading]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/lab-reports");
      if (!response.ok) {
        throw new Error("Failed to fetch lab reports");
      }
      const data = await response.json();
      setReports(data.reports || []);
    } catch (err) {
      console.error("Error fetching lab reports:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (reportId, newStatus, notes = "") => {
    try {
      const response = await fetch("/api/admin/lab-reports", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reportId,
          status: newStatus,
          notes,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update report status");
      }

      // Refresh reports list
      fetchReports();
    } catch (err) {
      console.error("Error updating report:", err);
      alert("Failed to update report status");
    }
  };

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.patient_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.case_id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || report.analysis_status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || report.priority_level === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "in_progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "requires_follow_up":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "normal":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "low":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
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

  const formatFileSize = (bytes) => {
    const sizes = ["Bytes", "KB", "MB", "GB"];
    if (bytes === 0) return "0 Bytes";
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + " " + sizes[i];
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
          <div className="animate-pulse flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mr-4"></div>
            <span className="text-gray-600 text-lg">
              Loading Lab Reports...
            </span>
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
            Error Loading Lab Reports
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchReports}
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
            <div className="flex items-center">
              <a
                href="/admin/dashboard"
                className="mr-4 p-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-all"
              >
                <ArrowLeft className="h-5 w-5" />
              </a>
              <div>
                <h1 className="text-3xl font-light text-gray-900 flex items-center">
                  <FileText className="h-8 w-8 mr-3 text-purple-600" />
                  Lab Reports Management
                </h1>
                <p className="text-gray-600 mt-1">
                  View and manage uploaded lab reports ({reports.length} total)
                  •
                  <a
                    href="/admin/bookings"
                    className="text-purple-600 hover:text-purple-700 font-medium ml-1"
                  >
                    View Test Bookings →
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="/admin/bookings"
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full hover:from-green-600 hover:to-emerald-600 transition-all flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                Test Bookings
              </a>

              <button
                onClick={fetchReports}
                className="p-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full hover:bg-white/70 transition-all"
                title="Refresh Reports"
              >
                <RefreshCw className="h-5 w-5 text-purple-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters and Search */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by patient name, email, or case ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none min-w-[150px]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="requires_follow_up">Requires Follow-up</option>
            </select>

            {/* Priority Filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none min-w-[130px]"
            >
              <option value="all">All Priority</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="normal">Normal</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Reports List */}
        {filteredReports.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-lg border border-purple-100/50 text-center">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-light text-gray-900 mb-2">
              No Lab Reports Found
            </h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== "all" || priorityFilter !== "all"
                ? "Try adjusting your search criteria."
                : "No lab reports have been uploaded yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-purple-100 rounded-2xl">
                      <FileText className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {report.patient_name}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1 space-x-4">
                        <span className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          Age {report.patient_age}
                        </span>
                        <span className="flex items-center">
                          <Mail className="h-4 w-4 mr-1" />
                          {report.patient_email}
                        </span>
                        <span className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {report.patient_phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.analysis_status)}`}
                    >
                      {report.analysis_status.replace("_", " ").toUpperCase()}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(report.priority_level)}`}
                    >
                      {report.priority_level.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                  <div className="bg-gray-50/50 rounded-2xl p-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">
                      Case Details
                    </h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>
                        <strong>Case ID:</strong>{" "}
                        <span className="font-mono">{report.case_id}</span>
                      </p>
                      <p>
                        <strong>File:</strong> {report.file_name}
                      </p>
                      <p>
                        <strong>Size:</strong>{" "}
                        {formatFileSize(report.file_size)}
                      </p>
                      <p>
                        <strong>Type:</strong> {report.file_type}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 rounded-2xl p-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">
                      Timeline
                    </h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <strong>Submitted:</strong>{" "}
                        {formatDate(report.created_at)}
                      </p>
                      {report.updated_at !== report.created_at && (
                        <p className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <strong>Updated:</strong>{" "}
                          {formatDate(report.updated_at)}
                        </p>
                      )}
                      {report.analyzed_at && (
                        <p className="flex items-center">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          <strong>Analyzed:</strong>{" "}
                          {formatDate(report.analyzed_at)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50/50 rounded-2xl p-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">
                      Actions
                    </h4>
                    <div className="space-y-2">
                      {report.file_url && (
                        <a
                          href={report.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          View File
                        </a>
                      )}
                      <a
                        href={`/consultations?case_id=${report.case_id}`}
                        className="block text-sm text-purple-600 hover:text-purple-700 font-medium"
                      >
                        View Consultation Options
                      </a>
                    </div>
                  </div>
                </div>

                {report.analysis_notes && (
                  <div className="bg-blue-50/50 rounded-2xl p-4 mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">
                      Analysis Notes
                    </h4>
                    <p className="text-sm text-gray-700">
                      {report.analysis_notes}
                    </p>
                  </div>
                )}

                {/* Quick Status Update */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Quick Update:</span>
                    <select
                      value={report.analysis_status}
                      onChange={(e) =>
                        handleStatusUpdate(report.id, e.target.value)
                      }
                      className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="requires_follow_up">
                        Requires Follow-up
                      </option>
                    </select>
                  </div>

                  <div className="text-sm text-gray-500">
                    {report.follow_up_required && (
                      <span className="inline-flex items-center text-orange-600">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Follow-up Required
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
