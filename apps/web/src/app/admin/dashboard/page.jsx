"use client";

import { useState, useEffect } from "react";
import {
  BarChart3,
  Users,
  FileText,
  TrendingUp,
  Calendar,
  IndianRupee,
  Activity,
  Eye,
  Download,
  Filter,
  Search,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const { data: user, loading: userLoading } = useUser();

  // Redirect if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin/dashboard";
    }
  }, [user, userLoading]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/stats");
      if (!response.ok) {
        throw new Error("Failed to fetch stats");
      }
      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
          <div className="animate-pulse flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mr-4"></div>
            <span className="text-gray-600 text-lg">
              Loading Admin Dashboard...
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
            Error Loading Dashboard
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchStats}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Welcome back, {user.name}</p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={fetchStats}
                className="p-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full hover:bg-white/70 transition-all"
                title="Refresh Data"
              >
                <RefreshCw className="h-5 w-5 text-purple-600" />
              </button>

              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>

              <a
                href="/"
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                View Site
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-2xl">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-light text-gray-900">
                  {stats?.overview?.totalAssessments || 0}
                </p>
                <p className="text-sm text-gray-600">Total Assessments</p>
              </div>
            </div>
            <div className="flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">
                +{stats?.overview?.monthlyAssessments || 0}
              </span>
              <span className="text-gray-500 ml-1">this month</span>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-2xl">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-light text-gray-900">
                  {stats?.overview?.totalBookings || 0}
                </p>
                <p className="text-sm text-gray-600">Total Bookings</p>
              </div>
            </div>
            <div className="flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">
                +{stats?.overview?.monthlyBookings || 0}
              </span>
              <span className="text-gray-500 ml-1">this month</span>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-2xl">
                <IndianRupee className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-light text-gray-900">
                  {formatCurrency(stats?.overview?.totalRevenue || 0)}
                </p>
                <p className="text-sm text-gray-600">Total Revenue</p>
              </div>
            </div>
            <div className="flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">
                {formatCurrency(stats?.overview?.monthlyRevenue || 0)}
              </span>
              <span className="text-gray-500 ml-1">this month</span>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-2xl">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-light text-gray-900">
                  {stats?.overview?.conversionRate || 0}%
                </p>
                <p className="text-sm text-gray-600">Conversion Rate</p>
              </div>
            </div>
            <div className="flex items-center text-sm">
              <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">
                {stats?.overview?.completedBookings || 0}
              </span>
              <span className="text-gray-500 ml-1">completed</span>
            </div>
          </div>
        </div>

        {/* Charts and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Assessment Types Chart */}
          <div className="lg:col-span-1 bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-light text-gray-900">
                Assessment Types
              </h3>
              <Activity className="h-5 w-5 text-purple-500" />
            </div>

            <div className="space-y-4">
              {stats?.assessmentsByType?.map((assessment, index) => {
                const maxCount = Math.max(
                  ...(stats.assessmentsByType.map((a) => a.count) || [1]),
                );
                const percentage = (assessment.count / maxCount) * 100;

                return (
                  <div key={assessment.type} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {assessment.type.replace("-", " ")}
                      </span>
                      <span className="text-sm text-gray-600">
                        {assessment.count}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-light text-gray-900">
                Recent Bookings
              </h3>
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-purple-500" />
                <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                  View All
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {stats?.recentBookings?.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl hover:bg-gray-100/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {booking.name}
                    </p>
                    <p className="text-sm text-gray-600 truncate">
                      {booking.email}
                    </p>
                    <p className="text-sm text-gray-500">{booking.testPanel}</p>
                  </div>

                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {formatCurrency(booking.price)}
                    </p>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}
                    >
                      {booking.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(booking.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <a
            href="/admin/bookings"
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-2xl group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Manage</p>
                <p className="text-lg font-medium text-gray-900">Bookings</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              View and manage test bookings, payments, and customer details.
            </p>
          </a>

          <a
            href="/admin/lab-reports"
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-2xl group-hover:scale-110 transition-transform">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">View</p>
                <p className="text-lg font-medium text-gray-900">Lab Reports</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              View and manage uploaded lab reports and analysis status.
            </p>
          </a>

          <a
            href="/admin/assessments"
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-2xl group-hover:scale-110 transition-transform">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">View</p>
                <p className="text-lg font-medium text-gray-900">Assessments</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Review health assessment responses and generate insights.
            </p>
          </a>

          <a
            href="/admin/content"
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-2xl group-hover:scale-110 transition-transform">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Manage</p>
                <p className="text-lg font-medium text-gray-900">Content</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Update programs, resources, and website content.
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
