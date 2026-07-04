import { Download, TrendingUp } from "lucide-react";

function DownloadCard({ download }) {
  return (
    <div
      className={`bg-gradient-to-br ${download.gradient} backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
    >
      <div className="flex items-start">
        <div
          className={`rounded-2xl p-4 mr-6 bg-white/60 backdrop-blur-sm ${download.iconColor} shadow-sm`}
        >
          <download.icon className="h-8 w-8" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {download.title}
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {download.description}
          </p>
          <div className="flex items-center justify-between mb-4">
            <div className="text-gray-600 text-sm bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="font-medium">{download.type}</span> •{" "}
              {download.pages}
            </div>
            <div className="text-gray-600 text-sm flex items-center bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
              <TrendingUp className="h-4 w-4 mr-1" />
              {download.downloads}
            </div>
          </div>
          <a
            href={download.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2E7D32] text-white px-6 py-3 rounded-full hover:bg-[#00796B] transition-all hover:scale-105 font-medium w-full inline-flex items-center justify-center shadow-xl"
          >
            <Download className="h-4 w-4 mr-2" />
            View & Download
          </a>
        </div>
      </div>
    </div>
  );
}

export default function DownloadsSection({ downloads }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {downloads.map((download, index) => (
        <DownloadCard key={index} download={download} />
      ))}
    </div>
  );
}
