import { FileText, Download } from "lucide-react";

export default function DownloadGuide() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-blue-50 rounded-3xl p-12">
          <FileText className="h-16 w-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-2xl font-light text-gray-800 mb-4">
            Complete Lab Panel Guide
          </h2>
          <p className="text-gray-600 mb-8">
            Download our comprehensive guide with detailed information about
            each test panel, preparation instructions, and interpretation
            tips.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors font-medium inline-flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Download PDF Guide
          </button>
        </div>
      </div>
    </section>
  );
}
