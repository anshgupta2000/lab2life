"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  Users,
  Search,
  Filter,
  Download,
  Eye,
  RefreshCw,
  AlertCircle,
  Calendar,
  BarChart3,
  TrendingUp,
  Activity,
  Brain,
  Heart,
  Moon,
  Salad,
  XCircle,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminAssessments() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const { data: user, loading: userLoading } = useUser();

  // Redirect if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin/assessments";
    }
  }, [user, userLoading]);

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/assessments");
      if (!response.ok) {
        throw new Error("Failed to fetch assessments");
      }
      const data = await response.json();
      setAssessments(data);
    } catch (err) {
      console.error("Error fetching assessments:", err);
      setError(err.message);
    } finally {
      setLoading(false);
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

  const getAssessmentIcon = (type) => {
    switch (type) {
      case "stress-lifestyle":
        return <Brain className="h-5 w-5 text-purple-500" />;
      case "metabolic-health":
        return <Activity className="h-5 w-5 text-blue-500" />;
      case "digestive-health":
        return <Salad className="h-5 w-5 text-green-500" />;
      case "sleep-quality":
        return <Moon className="h-5 w-5 text-indigo-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  const getAssessmentColor = (type) => {
    switch (type) {
      case "stress-lifestyle":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "metabolic-health":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "digestive-health":
        return "bg-green-100 text-green-800 border-green-200";
      case "sleep-quality":
        return "bg-indigo-100 text-indigo-800 border-indigo-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    if (score >= 40) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  const formatAssessmentType = (type) => {
    return type
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const filteredAssessments = assessments.filter((assessment) => {
    const matchesType = typeFilter === "all" || assessment.type === typeFilter;
    const matchesSearch = 
      assessment.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assessment.score.toString().includes(searchTerm) ||
      assessment.id.toString().includes(searchTerm);
    
    return matchesType && matchesSearch;
  });

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
          <div className="animate-pulse flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mr-4"></div>
            <span className="text-gray-600 text-lg">Loading Assessments...</span>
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
            Error Loading Assessments
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchAssessments}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const assessmentTypes = [...new Set(assessments.map(a => a.type))];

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
                <FileText className="h-5 w-5 text-purple-600" />
              </a>
              <div>
                <h1 className="text-3xl font-light text-gray-900">Health Assessments</h1>
                <p className="text-gray-600 mt-1">{filteredAssessments.length} assessments found</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={fetchAssessments}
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-light text-gray-900">{assessments.length}</p>
                <p className="text-sm text-gray-600">Total Assessments</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-2xl">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-light text-gray-900">{assessmentTypes.length}</p>
                <p className="text-sm text-gray-600">Assessment Types</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-2xl">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-light text-gray-900">
                  {Math.round(assessments.reduce((sum, a) => sum + a.score, 0) / assessments.length) || 0}
                </p>
                <p className="text-sm text-gray-600">Average Score</p>
              </div>
              <div className="p-3 bg-green-100 rounded-2xl">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-light text-gray-900">
                  {assessments.filter(a => new Date(a.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}
                </p>
                <p className="text-sm text-gray-600">This Month</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-2xl">
                <Calendar className="h-6 w-6 text-orange-600" />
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
                placeholder="Search by assessment type, score, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            >
              <option value="all">All Types</option>
              {assessmentTypes.map((type) => (
                <option key={type} value={type}>
                  {formatAssessmentType(type)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Assessments List */}
        <div className="space-y-4">
          {filteredAssessments.map((assessment) => (
            <div
              key={assessment.id}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {/* Assessment Type */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {getAssessmentIcon(assessment.type)}
                      <span className="font-medium text-gray-900">Assessment Type</span>
                    </div>
                    <div
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getAssessmentColor(assessment.type)}`}
                    >
                      {formatAssessmentType(assessment.type)}
                    </div>
                  </div>

                  {/* Score */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <BarChart3 className="h-4 w-4 text-blue-500" />
                      <span className="font-medium text-gray-900">Score</span>
                    </div>
                    <div className={`inline-flex items-center px-3 py-2 rounded-full text-lg font-bold ${getScoreColor(assessment.score)}`}>
                      {assessment.score}
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-gray-900">Taken On</span>
                    </div>
                    <p className="text-sm text-gray-600">{formatDate(assessment.created_at)}</p>
                  </div>

                  {/* ID */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-orange-500" />
                      <span className="font-medium text-gray-900">Assessment ID</span>
                    </div>
                    <p className="text-sm text-gray-600 font-mono">#{assessment.id}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <button
                    onClick={() => setSelectedAssessment(assessment)}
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

        {filteredAssessments.length === 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-lg border border-purple-100/50 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-light text-gray-900 mb-2">No assessments found</h3>
            <p className="text-gray-600">
              {searchTerm || typeFilter !== "all" 
                ? "Try adjusting your search or filters." 
                : "No health assessments have been completed yet."}
            </p>
          </div>
        )}
      </div>

      {/* Assessment Detail Modal */}
      {selectedAssessment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-light text-gray-900">Assessment Details</h2>
              <button
                onClick={() => setSelectedAssessment(null)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
              >
                <XCircle className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Assessment Overview */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  {getAssessmentIcon(selectedAssessment.type)}
                  Assessment Overview
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Assessment Type</p>
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border mt-1 ${getAssessmentColor(selectedAssessment.type)}`}>
                      {formatAssessmentType(selectedAssessment.type)}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">Score</p>
                    <div className={`inline-flex items-center px-3 py-2 rounded-full text-lg font-bold mt-1 ${getScoreColor(selectedAssessment.score)}`}>
                      {selectedAssessment.score}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">Completed On</p>
                    <p className="font-medium mt-1">{formatDate(selectedAssessment.created_at)}</p>
                  </div>
                </div>
              </div>

              {/* Answers */}
              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Assessment Responses
                </h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {Object.entries(selectedAssessment.answers || {}).map(([question, answer], index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                      <p className="text-sm font-medium text-gray-900 mb-2">
                        Question {index + 1}: {question}
                      </p>
                      <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                        {typeof answer === 'object' ? JSON.stringify(answer, null, 2) : answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Details */}
              <div className="bg-purple-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Technical Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Assessment ID</p>
                    <p className="font-medium font-mono">#{selectedAssessment.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">IP Address</p>
                    <p className="font-medium font-mono">{selectedAssessment.ip_address || 'Not recorded'}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-gray-600">User Agent</p>
                    <p className="font-medium text-xs bg-white rounded p-2 mt-1 break-all">
                      {selectedAssessment.user_agent || 'Not recorded'}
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