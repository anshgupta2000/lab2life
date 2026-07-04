import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ConsultationPackages from "@/components/consultations/ConsultationPackages";
import { CreditCard } from "lucide-react";

export const metadata = {
  title: "Lab Report Consultation Packages | Expert Analysis | Lab2Life",
  description:
    "Choose from our expert consultation packages for personalized lab report analysis. Get detailed insights, recommendations, and transform your health with professional guidance.",
  keywords:
    "lab report consultation, blood work analysis, health consultation, lab report interpretation, medical consultation packages",
  openGraph: {
    title: "Lab Report Consultation Packages | Expert Analysis | Lab2Life",
    description:
      "Choose from our expert consultation packages for personalized lab report analysis. Get detailed insights, recommendations, and transform your health.",
    url: "https://lab2life.com/consultations",
    type: "website",
  },
};

function ConsultationPageContent({ searchParams }) {
  const caseId = searchParams?.case_id;

  const handlePackageSelect = async (selectedPackage, caseId) => {
    // Redirect to payment page with package and case details
    const params = new URLSearchParams({
      package: selectedPackage.id,
      case_id: caseId,
      amount: selectedPackage.price,
      title: selectedPackage.title,
    });

    window.location.href = `/consultations/payment?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <Header />
      <main className="pt-20">
        {caseId ? (
          <ConsultationPackages
            caseId={caseId}
            onPackageSelect={handlePackageSelect}
            showHeader={true}
          />
        ) : (
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Upload Your Lab Reports First
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              To access consultation packages, please upload your lab reports
              first.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/check-lab-report"
                className="inline-block bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
              >
                Upload Lab Reports
              </a>
              <a
                href="/pay-now"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-colors shadow-lg"
              >
                <CreditCard className="h-4 w-4" />
                Pay Now
              </a>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function ConsultationsPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading consultation packages...</p>
          </div>
        </div>
      }
    >
      <ConsultationPageContent searchParams={searchParams} />
    </Suspense>
  );
}
