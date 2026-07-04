"use client";

import { useState } from "react";
import {
  ArrowLeft,
  FileText,
  Download,
  Heart,
  Activity,
  Shield,
  Brain,
  TrendingUp,
  CheckCircle,
  User,
  Mail,
  Phone,
  AlertCircle,
  Star,
  Droplet,
  Eye,
  Zap,
  Target,
  Thermometer,
  Scale,
} from "lucide-react";

export default function BloodWorkGuidePage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const handleDownload = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const newsletterResponse = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          name,
          source: "blood_work_guide_download",
        }),
      });

      if (!newsletterResponse.ok) {
        const data = await newsletterResponse.json();
        throw new Error(data.error || "Failed to process request");
      }

      setIsSubscribed(true);
      setTimeout(() => {
        console.log("Download would start here");
      }, 1000);
    } catch (error) {
      console.error("Error:", error);
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const testCategories = {
    basic: [
      {
        id: 1,
        name: "Complete Blood Count (CBC)",
        icon: Droplet,
        purpose: "Evaluates overall health and detects disorders like anemia, infection, and leukemia",
        keyMarkers: [
          {
            name: "White Blood Cells (WBC)",
            normalRange: "4,000-11,000 cells/mcL",
            whatItMeans: "Measures immune system function. High levels may indicate infection or inflammation. Low levels suggest immune weakness.",
            whenToWorry: "Very high (>15,000) or very low (<3,000) levels need immediate attention."
          },
          {
            name: "Red Blood Cells (RBC)",
            normalRange: "4.5-5.5 million cells/mcL",
            whatItMeans: "Carries oxygen throughout your body. Low levels may indicate anemia. High levels could suggest dehydration or lung disease.",
            whenToWorry: "Below 4.0 (anemia) or above 6.0 (polycythemia) requires investigation."
          },
          {
            name: "Hemoglobin (Hgb)",
            normalRange: "12-16 g/dL (women), 14-18 g/dL (men)",
            whatItMeans: "The protein in red blood cells that carries oxygen. Low levels indicate anemia. High levels may suggest dehydration.",
            whenToWorry: "Below 12 for women or 14 for men indicates anemia."
          },
          {
            name: "Hematocrit (Hct)",
            normalRange: "36-46% (women), 41-50% (men)",
            whatItMeans: "Percentage of blood volume made up of red blood cells. Reflects hydration status and oxygen-carrying capacity.",
            whenToWorry: "Below 36% or above 50% needs evaluation."
          },
          {
            name: "Platelets",
            normalRange: "150,000-400,000 per mcL",
            whatItMeans: "Help blood clot to stop bleeding. Low counts increase bleeding risk. High counts may increase clotting risk.",
            whenToWorry: "Below 100,000 (bleeding risk) or above 500,000 (clotting risk)."
          }
        ],
        tips: "Fast for 8-12 hours if ordered with other tests. Stay hydrated but avoid excessive water before the test."
      },
      {
        id: 2,
        name: "Comprehensive Metabolic Panel (CMP)",
        icon: Activity,
        purpose: "Evaluates kidney function, liver function, blood sugar, and electrolyte balance",
        keyMarkers: [
          {
            name: "Glucose (Fasting)",
            normalRange: "70-99 mg/dL",
            whatItMeans: "Blood sugar level after fasting. Indicates how well your body processes sugar and screens for diabetes.",
            whenToWorry: "100-125 mg/dL (prediabetes), 126+ mg/dL (diabetes)"
          },
          {
            name: "BUN (Blood Urea Nitrogen)",
            normalRange: "7-20 mg/dL",
            whatItMeans: "Measures kidney function by checking how well kidneys filter waste. Also affected by protein intake and hydration.",
            whenToWorry: "Above 25 mg/dL may indicate kidney problems."
          },
          {
            name: "Creatinine",
            normalRange: "0.6-1.2 mg/dL",
            whatItMeans: "Best marker of kidney function. Less affected by diet than BUN. Increases when kidneys aren't filtering properly.",
            whenToWorry: "Above 1.5 mg/dL suggests kidney dysfunction."
          },
          {
            name: "eGFR (Estimated Glomerular Filtration Rate)",
            normalRange: "90+ mL/min/1.73m²",
            whatItMeans: "Estimates how well kidneys are filtering. Calculated from creatinine, age, sex, and race.",
            whenToWorry: "Below 60 indicates kidney disease; below 15 is kidney failure."
          },
          {
            name: "Sodium",
            normalRange: "135-145 mEq/L",
            whatItMeans: "Important for nerve and muscle function. Affected by hydration, diet, and hormones.",
            whenToWorry: "Below 135 (hyponatremia) or above 145 (hypernatremia)."
          },
          {
            name: "Potassium",
            normalRange: "3.5-5.0 mEq/L",
            whatItMeans: "Critical for heart rhythm and muscle function. Affected by diet, medications, and kidney function.",
            whenToWorry: "Below 3.0 or above 5.5 can cause dangerous heart rhythms."
          }
        ],
        tips: "Fast for 8-12 hours. Avoid strenuous exercise before the test as it can affect some values."
      }
    ],
    heart: [
      {
        id: 3,
        name: "Lipid Panel",
        icon: Heart,
        purpose: "Assesses cardiovascular disease risk by measuring different types of cholesterol and fats",
        keyMarkers: [
          {
            name: "Total Cholesterol",
            normalRange: "Less than 200 mg/dL",
            whatItMeans: "Sum of all cholesterol types in your blood. High levels increase heart disease risk.",
            whenToWorry: "200-239 mg/dL (borderline high), 240+ mg/dL (high risk)"
          },
          {
            name: "LDL Cholesterol ('Bad' Cholesterol)",
            normalRange: "Less than 100 mg/dL",
            whatItMeans: "Carries cholesterol to arteries where it can build up as plaque. Lower is better for heart health.",
            whenToWorry: "130+ mg/dL increases heart disease risk significantly."
          },
          {
            name: "HDL Cholesterol ('Good' Cholesterol)",
            normalRange: "40+ mg/dL (men), 50+ mg/dL (women)",
            whatItMeans: "Removes cholesterol from arteries. Higher levels protect against heart disease.",
            whenToWorry: "Below 40 mg/dL significantly increases heart disease risk."
          },
          {
            name: "Triglycerides",
            normalRange: "Less than 150 mg/dL",
            whatItMeans: "Type of fat in blood. High levels often accompany obesity, diabetes, and metabolic syndrome.",
            whenToWorry: "200+ mg/dL increases risk of heart disease and pancreatitis."
          },
          {
            name: "Non-HDL Cholesterol",
            normalRange: "Less than 130 mg/dL",
            whatItMeans: "Total cholesterol minus HDL. Represents all 'bad' cholesterol types.",
            whenToWorry: "Above 160 mg/dL indicates high cardiovascular risk."
          }
        ],
        tips: "Fast for 9-12 hours. Avoid alcohol for 24 hours before the test as it can raise triglycerides."
      },
      {
        id: 4,
        name: "Advanced Cardiac Markers",
        icon: Shield,
        purpose: "Provides deeper insight into heart health and inflammation",
        keyMarkers: [
          {
            name: "C-Reactive Protein (CRP)",
            normalRange: "Less than 3.0 mg/L",
            whatItMeans: "Measures inflammation in the body. High levels linked to increased heart disease risk.",
            whenToWorry: "3.0+ mg/L indicates high cardiovascular risk."
          },
          {
            name: "Homocysteine",
            normalRange: "5-15 μmol/L",
            whatItMeans: "Amino acid that damages blood vessels when elevated. Linked to heart disease and stroke.",
            whenToWorry: "Above 15 μmol/L increases cardiovascular risk."
          },
          {
            name: "Lipoprotein(a) [Lp(a)]",
            normalRange: "Less than 30 mg/dL",
            whatItMeans: "Genetic risk factor for heart disease. Cannot be lowered with lifestyle changes alone.",
            whenToWorry: "Above 50 mg/dL significantly increases heart disease risk."
          }
        ],
        tips: "No fasting required for CRP. Avoid infections or recent injuries as they can elevate CRP."
      }
    ],
    hormones: [
      {
        id: 5,
        name: "Thyroid Function Tests",
        icon: Thermometer,
        purpose: "Evaluates thyroid gland function, which controls metabolism",
        keyMarkers: [
          {
            name: "TSH (Thyroid Stimulating Hormone)",
            normalRange: "0.4-4.0 mIU/L",
            whatItMeans: "Hormone that tells thyroid to produce thyroid hormones. Best screening test for thyroid problems.",
            whenToWorry: "Above 4.0 (hypothyroidism) or below 0.4 (hyperthyroidism)"
          },
          {
            name: "Free T4 (Thyroxine)",
            normalRange: "0.8-1.8 ng/dL",
            whatItMeans: "Main thyroid hormone that controls metabolism. Active form available to body tissues.",
            whenToWorry: "Outside normal range with abnormal TSH indicates thyroid disease."
          },
          {
            name: "Free T3 (Triiodothyronine)",
            normalRange: "2.3-4.2 pg/mL",
            whatItMeans: "Most active thyroid hormone. Sometimes normal when T4 is low due to conversion issues.",
            whenToWorry: "Low T3 with normal T4 may indicate conversion problems."
          },
          {
            name: "TPO Antibodies",
            normalRange: "Less than 35 IU/mL",
            whatItMeans: "Antibodies against thyroid tissue. Indicates autoimmune thyroid disease like Hashimoto's.",
            whenToWorry: "Elevated levels suggest autoimmune thyroid disease."
          }
        ],
        tips: "Take thyroid medication after the blood draw. Biotin supplements can interfere with results."
      },
      {
        id: 6,
        name: "Diabetes & Metabolic Markers",
        icon: Target,
        purpose: "Screens for diabetes and evaluates long-term blood sugar control",
        keyMarkers: [
          {
            name: "Hemoglobin A1C (HbA1c)",
            normalRange: "Less than 5.7%",
            whatItMeans: "Average blood sugar over past 2-3 months. Gold standard for diabetes monitoring.",
            whenToWorry: "5.7-6.4% (prediabetes), 6.5%+ (diabetes)"
          },
          {
            name: "Fasting Insulin",
            normalRange: "2-25 μIU/mL",
            whatItMeans: "Measures insulin resistance. High levels indicate body needs more insulin to control blood sugar.",
            whenToWorry: "Above 25 μIU/mL suggests insulin resistance."
          },
          {
            name: "HOMA-IR (Insulin Resistance)",
            normalRange: "Less than 2.5",
            whatItMeans: "Calculated measure of insulin resistance using fasting glucose and insulin.",
            whenToWorry: "Above 2.5 indicates significant insulin resistance."
          }
        ],
        tips: "Fast for 8-12 hours for accurate fasting glucose and insulin levels."
      }
    ],
    vitamins: [
      {
        id: 7,
        name: "Essential Vitamin Levels",
        icon: Star,
        purpose: "Evaluates nutritional status and identifies deficiencies",
        keyMarkers: [
          {
            name: "Vitamin D [25(OH)D]",
            normalRange: "30-50 ng/mL",
            whatItMeans: "Essential for bone health, immune function, and mood. Most people are deficient.",
            whenToWorry: "Below 20 ng/mL (deficient), below 30 ng/mL (insufficient)"
          },
          {
            name: "Vitamin B12",
            normalRange: "200-900 pg/mL",
            whatItMeans: "Critical for nerve function and red blood cell formation. Deficiency causes anemia and neurological problems.",
            whenToWorry: "Below 200 pg/mL (deficient), below 300 pg/mL (borderline)"
          },
          {
            name: "Folate (Vitamin B9)",
            normalRange: "3-17 ng/mL",
            whatItMeans: "Essential for DNA synthesis and red blood cell formation. Important during pregnancy.",
            whenToWorry: "Below 3 ng/mL indicates deficiency."
          },
          {
            name: "Iron Studies",
            normalRange: "Varies by marker",
            whatItMeans: "Evaluates iron deficiency anemia. Includes ferritin, iron, TIBC, and transferrin saturation.",
            whenToWorry: "Ferritin below 15 ng/mL indicates iron deficiency."
          }
        ],
        tips: "Take iron supplements after the blood draw if you take them. Avoid biotin for 72 hours before testing."
      },
      {
        id: 8,
        name: "Liver Function Tests",
        icon: Shield,
        purpose: "Evaluates liver health and detects liver damage or disease",
        keyMarkers: [
          {
            name: "ALT (Alanine Aminotransferase)",
            normalRange: "7-35 U/L",
            whatItMeans: "Enzyme mainly found in liver. Elevated levels indicate liver cell damage.",
            whenToWorry: "Above 40 U/L suggests liver inflammation or damage."
          },
          {
            name: "AST (Aspartate Aminotransferase)",
            normalRange: "8-40 U/L",
            whatItMeans: "Enzyme found in liver, heart, and muscles. Less specific for liver than ALT.",
            whenToWorry: "Above 40 U/L, especially with elevated ALT."
          },
          {
            name: "Bilirubin (Total)",
            normalRange: "0.3-1.2 mg/dL",
            whatItMeans: "Breakdown product of red blood cells. High levels cause yellowing of skin/eyes (jaundice).",
            whenToWorry: "Above 1.5 mg/dL may indicate liver problems or blood disorders."
          },
          {
            name: "Alkaline Phosphatase (ALP)",
            normalRange: "44-147 U/L",
            whatItMeans: "Enzyme found in liver, bones, and other tissues. Can indicate liver or bone problems.",
            whenToWorry: "Significantly elevated with other liver enzymes."
          }
        ],
        tips: "Avoid alcohol for 24 hours before testing. Some medications can affect liver enzymes."
      }
    ],
    inflammatory: [
      {
        id: 9,
        name: "Inflammation & Immune Markers",
        icon: Zap,
        purpose: "Detects inflammation and immune system dysfunction",
        keyMarkers: [
          {
            name: "ESR (Erythrocyte Sedimentation Rate)",
            normalRange: "0-30 mm/hr (men), 0-20 mm/hr (women)",
            whatItMeans: "Measures how quickly red blood cells settle. Non-specific marker of inflammation.",
            whenToWorry: "Significantly elevated suggests active inflammation or infection."
          },
          {
            name: "ANA (Antinuclear Antibodies)",
            normalRange: "Negative or <1:80",
            whatItMeans: "Autoantibodies that attack your own tissues. Screens for autoimmune diseases.",
            whenToWorry: "Positive results may indicate autoimmune conditions."
          },
          {
            name: "Rheumatoid Factor (RF)",
            normalRange: "Less than 14 IU/mL",
            whatItMeans: "Autoantibody associated with rheumatoid arthritis and other autoimmune conditions.",
            whenToWorry: "Elevated levels with symptoms suggest rheumatoid arthritis."
          }
        ],
        tips: "Avoid recent infections or injuries as they can affect inflammation markers."
      }
    ]
  };

  const getAllTests = () => {
    return Object.values(testCategories).flat();
  };

  const getActiveTests = () => {
    switch (activeTab) {
      case "basic":
        return testCategories.basic;
      case "heart":
        return testCategories.heart;
      case "hormones":
        return testCategories.hormones;
      case "vitamins":
        return testCategories.vitamins;
      case "inflammatory":
        return testCategories.inflammatory;
      default:
        return getAllTests();
    }
  };

  const tabData = [
    { id: "all", label: "All Tests", count: getAllTests().length },
    { id: "basic", label: "Basic Panel", count: testCategories.basic.length },
    { id: "heart", label: "Heart Health", count: testCategories.heart.length },
    { id: "hormones", label: "Hormones", count: testCategories.hormones.length },
    { id: "vitamins", label: "Vitamins", count: testCategories.vitamins.length },
    { id: "inflammatory", label: "Inflammation", count: testCategories.inflammatory.length },
  ];

  const keyInsights = [
    {
      icon: Brain,
      title: "Understanding Your Numbers",
      description: "Lab values should always be interpreted in context of your symptoms, medical history, and other test results."
    },
    {
      icon: TrendingUp,
      title: "Trends Matter More",
      description: "A single abnormal value may not be concerning, but trends over time provide valuable insights."
    },
    {
      icon: Target,
      title: "Optimal vs Normal",
      description: "Normal ranges are based on population averages. Optimal ranges may be narrower for best health."
    },
    {
      icon: Eye,
      title: "Symptoms Trump Numbers",
      description: "If you have symptoms but normal lab values, further investigation may still be warranted."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <img
                  src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                  alt="Lab2Life"
                  className="h-12 w-auto"
                />
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/resources"
                className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                Back to Resources
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <a
            href="/resources"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Resources
          </a>

          <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-400 to-purple-400 rounded-full p-4 mb-6 shadow-lg">
            <FileText className="h-8 w-8 text-white" />
          </div>

          <h1 className="text-4xl md:text-6xl font-light text-gray-800 mb-6">
            Complete Blood Work{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-medium">
              Interpretation Guide
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Understanding Your Lab Results: A Comprehensive Guide to Common Blood Tests and What They Mean for Your Health
          </p>

          {/* Key Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-blue-100">
              <span className="text-blue-700 font-medium">🩸 30+ Tests Explained</span>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-indigo-100">
              <span className="text-indigo-700 font-medium">📊 Normal Ranges</span>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-purple-100">
              <span className="text-purple-700 font-medium">⚠️ When to Worry</span>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {isSubscribed && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
            <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full p-3 mb-4">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              Thank you for downloading!
            </h3>
            <p className="text-blue-800 mb-4">
              Your complete blood work interpretation guide is ready! Scroll down to explore all test explanations.
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
            <div className="inline-flex items-center justify-center bg-gradient-to-r from-red-400 to-pink-400 rounded-full p-3 mb-4">
              <AlertCircle className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-red-900 mb-2">
              Download Failed
            </h3>
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Download Form */}
        {!isSubscribed && (
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-light text-gray-800 mb-4">
                Get Your Complete Blood Work Interpretation Guide
              </h3>
              <p className="text-gray-600">
                Download the comprehensive guide to understanding your lab results and taking control of your health
              </p>
            </div>

            <form onSubmit={handleDownload} className="max-w-md mx-auto space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-blue-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 h-5 w-5" />
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-blue-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 h-5 w-5" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-blue-700 mb-2">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 h-5 w-5" />
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5 mr-3" />
                    Download Lab Guide
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center">
                By downloading, you agree to receive our newsletter with health tips and updates. Unsubscribe anytime.
              </p>
            </form>
          </div>
        )}

        {/* Key Insights */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
          <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
            Key Insights for Reading Your Lab Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyInsights.map((insight, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-3 rounded-full w-fit mb-4">
                  <insight.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {insight.title}
                </h3>
                <p className="text-gray-600 text-sm">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important Disclaimer */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-8 mb-16 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-amber-400 to-orange-400 rounded-full p-3 mb-4">
            <AlertCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-amber-900 mb-4">
            Important Medical Disclaimer
          </h3>
          <p className="text-amber-800 text-lg max-w-4xl mx-auto">
            This guide is for educational purposes only. Lab values should always be interpreted by qualified healthcare professionals in the context of your symptoms, medical history, and other clinical findings. Never use this information to self-diagnose or change your treatment without consulting your doctor.
          </p>
        </div>

        {/* Test Categories */}
        <div className="mb-16">
          {/* Tab Navigation */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-2 mb-12 shadow-lg border border-white/20">
            <div className="flex flex-wrap gap-2">
              {tabData.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-fit px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-white/80"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
          </div>

          {/* Test Cards */}
          <div className="space-y-8">
            {getActiveTests().map((test) => (
              <div
                key={test.id}
                className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
              >
                {/* Test Header */}
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-3 rounded-full mr-4">
                    <test.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900">{test.name}</h3>
                    <p className="text-gray-600 mt-1">{test.purpose}</p>
                  </div>
                </div>

                {/* Test Markers */}
                <div className="space-y-6">
                  {test.keyMarkers.map((marker, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">{marker.name}</h4>
                          <div className="bg-white p-3 rounded-lg">
                            <p className="text-sm font-medium text-blue-700 mb-1">Normal Range:</p>
                            <p className="text-sm text-gray-600">{marker.normalRange}</p>
                          </div>
                        </div>
                        <div className="lg:col-span-2">
                          <p className="text-sm font-medium text-gray-700 mb-2">What it means:</p>
                          <p className="text-sm text-gray-600">{marker.whatItMeans}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-red-700 mb-2">When to worry:</p>
                          <p className="text-sm text-red-600">{marker.whenToWorry}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Test Tips */}
                <div className="mt-6 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-start">
                    <Star className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-green-700 block mb-1">
                        Preparation Tips:
                      </span>
                      <span className="text-sm text-green-600">{test.tips}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* When to Retest */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
          <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
            When to Retest Your Labs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Scale className="h-5 w-5 mr-2 text-green-600" />
                Routine Monitoring
              </h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Annual comprehensive panel if healthy</li>
                <li>• Every 6 months if managing chronic conditions</li>
                <li>• Lipid panel every 2-5 years based on risk</li>
                <li>• Thyroid function annually if on medication</li>
              </ul>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Activity className="h-5 w-5 mr-2 text-blue-600" />
                After Changes
              </h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• 6-8 weeks after medication changes</li>
                <li>• 3 months after significant lifestyle changes</li>
                <li>• Follow-up abnormal results in 4-6 weeks</li>
                <li>• Post-treatment monitoring as prescribed</li>
              </ul>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-purple-600" />
                Warning Signs
              </h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• New or worsening symptoms</li>
                <li>• Significant changes in weight or energy</li>
                <li>• Before starting new medications</li>
                <li>• As directed by your healthcare provider</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Steps */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
          <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
            What to Do with Your Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Before Your Appointment:</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Review your results using this guide</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Write down questions about abnormal values</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Note any symptoms you've been experiencing</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Bring previous lab results for comparison</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">During Your Visit:</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Discuss trends, not just individual values</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Ask about lifestyle changes that can help</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Understand when to retest</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Get copies of your results for your records</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl p-12 text-center shadow-xl">
          <h3 className="text-3xl font-bold text-white mb-4">
            Need Help Interpreting Your Results?
          </h3>
          <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
            Lab2Life's expert team can help you understand your lab results and create a personalized health optimization plan based on your unique biomarkers.
          </p>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl max-w-md mx-auto mb-8">
            <div className="space-y-2 text-white">
              <p>
                <strong>Email:</strong> consults@lab2life.com
              </p>
              <p>
                <strong>Phone:</strong> +91 9687603795
              </p>
              <p>
                <strong>Website:</strong> lab2life.com
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-in-touch"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-medium hover:bg-blue-50 transition-colors shadow-lg"
            >
              Book Lab Consultation
            </a>
            <a
              href="/book-a-test"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-blue-600 transition-colors"
            >
              Order Lab Tests
            </a>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { font-size: 12px; }
          h1 { font-size: 24px; }
          h2 { font-size: 18px; }
          h3 { font-size: 16px; }
        }
      `}</style>
    </div>
  );
}