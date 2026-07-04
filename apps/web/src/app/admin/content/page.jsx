"use client";

import { useState, useEffect } from "react";
import {
  Edit,
  Save,
  FileText,
  Users,
  Search,
  RefreshCw,
  AlertCircle,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Image,
  Globe,
  BookOpen,
  Video,
  Download,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminContent() {
  const [content, setContent] = useState({
    programs: [],
    articles: [],
    resources: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("programs");
  const [editingItem, setEditingItem] = useState(null);
  const { data: user, loading: userLoading } = useUser();

  // Redirect if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/admin/content";
    }
  }, [user, userLoading]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setLoading(true);
    setError(null);

    try {
      // For now, we'll load static content from data files
      // In a real implementation, this would come from a database
      const staticPrograms = [
        {
          id: 1,
          title: "Reset & Rise",
          description: "Transform your health with our flagship program",
          price: 15000,
          status: "published",
          featured: true
        },
        {
          id: 2,
          title: "Sugar Code",
          description: "Master your metabolism and blood sugar",
          price: 12000,
          status: "published",
          featured: false
        },
        {
          id: 3,
          title: "Gut Check",
          description: "Optimize your digestive health",
          price: 10000,
          status: "draft",
          featured: false
        }
      ];

      const staticArticles = [
        {
          id: 1,
          title: "Understanding Your Complete Blood Count (CBC)",
          slug: "understanding-complete-blood-count-cbc",
          status: "published",
          publishedAt: "2024-01-15",
          author: "Dr. Shaifali Gupta"
        },
        {
          id: 2,
          title: "The Science of Sleep and Recovery",
          slug: "science-sleep-recovery",
          status: "published",
          publishedAt: "2024-01-10", 
          author: "Dr. Pravina Kale"
        }
      ];

      const staticResources = [
        {
          id: 1,
          title: "Anti-Inflammatory Meal Plans",
          type: "download",
          status: "published",
          downloadCount: 150
        },
        {
          id: 2,
          title: "Blood Work Interpretation Guide",
          type: "download",
          status: "published",
          downloadCount: 89
        },
        {
          id: 3,
          title: "Sleep Optimization Checklist",
          type: "download",
          status: "draft",
          downloadCount: 0
        }
      ];

      setContent({
        programs: staticPrograms,
        articles: staticArticles,
        resources: staticResources
      });
    } catch (err) {
      console.error("Error fetching content:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem({ ...item });
  };

  const handleSave = async () => {
    // In a real implementation, this would save to database
    console.log("Saving:", editingItem);
    
    // Update local state
    setContent(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item => 
        item.id === editingItem.id ? editingItem : item
      )
    }));
    
    setEditingItem(null);
  };

  const handleCancel = () => {
    setEditingItem(null);
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "published" ? "draft" : "published";
    
    // Update local state
    setContent(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item => 
        item.id === id ? { ...item, status: newStatus } : item
      )
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200";
      case "draft":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "download":
        return <Download className="h-4 w-4" />;
      case "video":
        return <Video className="h-4 w-4" />;
      case "article":
        return <BookOpen className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
          <div className="animate-pulse flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mr-4"></div>
            <span className="text-gray-600 text-lg">Loading Content...</span>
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
            Error Loading Content
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchContent}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const currentItems = content[activeTab] || [];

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
                <Edit className="h-5 w-5 text-purple-600" />
              </a>
              <div>
                <h1 className="text-3xl font-light text-gray-900">Content Management</h1>
                <p className="text-gray-600 mt-1">Manage programs, articles, and resources</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={fetchContent}
                className="p-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full hover:bg-white/70 transition-all"
                title="Refresh Data"
              >
                <RefreshCw className="h-5 w-5 text-purple-600" />
              </button>

              <button className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full hover:from-green-600 hover:to-emerald-600 transition-all flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add New
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-2 shadow-lg border border-purple-100/50 mb-8">
          <div className="flex gap-2">
            {[
              { id: "programs", label: "Programs", icon: Globe },
              { id: "articles", label: "Articles", icon: BookOpen },
              { id: "resources", label: "Resources", icon: Download }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all font-medium ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                    : "text-gray-600 hover:bg-white/60"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                  {content[tab.id]?.length || 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content List */}
        <div className="space-y-4">
          {currentItems.map((item) => (
            <div
              key={item.id}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all"
            >
              {editingItem?.id === item.id ? (
                // Edit Mode
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editingItem.title}
                        onChange={(e) => setEditingItem(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                      />
                    </div>
                    {editingItem.price && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Price (₹)
                        </label>
                        <input
                          type="number"
                          value={editingItem.price}
                          onChange={(e) => setEditingItem(prev => ({ ...prev, price: parseInt(e.target.value) }))}
                          className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                        />
                      </div>
                    )}
                  </div>
                  
                  {editingItem.description && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        value={editingItem.description}
                        onChange={(e) => setEditingItem(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`featured-${item.id}`}
                          checked={editingItem.featured || false}
                          onChange={(e) => setEditingItem(prev => ({ ...prev, featured: e.target.checked }))}
                          className="rounded border-purple-300 text-purple-600 focus:ring-purple-500"
                        />
                        <label htmlFor={`featured-${item.id}`} className="text-sm text-gray-700">
                          Featured
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full hover:from-green-600 hover:to-emerald-600 transition-all flex items-center gap-2"
                      >
                        <Save className="h-4 w-4" />
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // View Mode
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-medium text-gray-900">{item.title}</h3>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(item.status)}`}>
                        {item.status === "published" ? <Eye className="h-3 w-3 mr-1" /> : <EyeOff className="h-3 w-3 mr-1" />}
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </div>
                      {item.featured && (
                        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium border border-yellow-200">
                          Featured
                        </div>
                      )}
                    </div>
                    
                    {item.description && (
                      <p className="text-gray-600 mb-3">{item.description}</p>
                    )}

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      {item.price && (
                        <span className="font-medium">₹{item.price.toLocaleString()}</span>
                      )}
                      {item.author && (
                        <span>By {item.author}</span>
                      )}
                      {item.publishedAt && (
                        <span>Published {new Date(item.publishedAt).toLocaleDateString('en-IN')}</span>
                      )}
                      {item.downloadCount !== undefined && (
                        <span className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          {item.downloadCount} downloads
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleStatus(item.id, item.status)}
                      className={`px-4 py-2 rounded-full transition-all flex items-center gap-2 text-sm ${
                        item.status === "published"
                          ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                          : "bg-green-100 text-green-800 hover:bg-green-200"
                      }`}
                    >
                      {item.status === "published" ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      {item.status === "published" ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      onClick={() => handleEdit(item)}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2 text-sm"
                    >
                      <Edit className="h-4 w-4" />
                      Edit
                    </button>

                    <button className="px-4 py-2 bg-red-100 text-red-800 rounded-full hover:bg-red-200 transition-all flex items-center gap-2 text-sm">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {currentItems.length === 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-lg border border-purple-100/50 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-light text-gray-900 mb-2">No {activeTab} found</h3>
            <p className="text-gray-600 mb-6">
              Create your first {activeTab.slice(0, -1)} to get started.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2 mx-auto">
              <Plus className="h-4 w-4" />
              Add New {activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}