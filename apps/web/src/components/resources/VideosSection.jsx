import { Play, Clock } from "lucide-react";
import { useEffect } from "react";

function VideoCard({ video, index }) {
  return (
    <div
      className={`bg-gradient-to-br ${video.gradient} backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
    >
      <div className="text-center">
        <div
          className={`rounded-2xl p-3 md:p-4 mx-auto mb-4 md:mb-6 w-12 md:w-16 h-12 md:h-16 flex items-center justify-center bg-white/60 backdrop-blur-sm ${video.gradient} shadow-sm`}
        >
          <Play className="h-6 md:h-8 w-6 md:w-8" />
        </div>
        <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
          {video.title}
        </h3>
        <p className="text-gray-600 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
          {video.description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 mb-4 md:mb-6 text-gray-600 text-sm">
          <div className="bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
            {video.duration}
          </div>
          <div className="flex items-center bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
            <Clock className="h-4 w-4 mr-1" />
            {video.views}
          </div>
        </div>

        {/* Add Watch Button for Better UX */}
        <button
          className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white/80 hover:bg-white/90 backdrop-blur-sm rounded-full border border-white/50 hover:border-white/70 transition-all hover:scale-105 font-semibold text-gray-700 shadow-lg"
          onClick={() => {
            // Add video play functionality here if needed
            console.log(`Playing video: ${video.title}`);
          }}
        >
          <Play className="h-4 w-4" />
          Watch Video
        </button>
      </div>
    </div>
  );
}

export default function VideosSection({ videos = [] }) {
  // Add structured data for video content
  useEffect(() => {
    if (videos.length === 0) return;

    const videoStructuredData = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Lab2Life Health Videos",
      description:
        "Educational health and wellness videos from Lab2Life experts",
      numberOfItems: videos.length,
      itemListElement: videos.map((video, index) => ({
        "@type": "VideoObject",
        position: index + 1,
        name: video.title,
        description: video.description,
        duration: video.duration || "PT10M",
        thumbnailUrl:
          "https://ucarecdn.com/f5c2c1e8-4d3b-4c8a-9e2f-1a2b3c4d5e6f/-/format/auto/",
        uploadDate: "2024-01-01T00:00:00Z",
        publisher: {
          "@type": "Organization",
          name: "Lab2Life",
          logo: "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/",
        },
        author: {
          "@type": "Person",
          name: "Dr. Shaifali Gupta",
        },
        interactionStatistic: {
          "@type": "InteractionCounter",
          interactionType: "https://schema.org/WatchAction",
          userInteractionCount: parseInt(
            video.views?.replace(/[^\d]/g, "") || "1000",
          ),
        },
      })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "videos-structured-data";
    script.textContent = JSON.stringify(videoStructuredData);

    // Remove existing script if present
    const existing = document.getElementById("videos-structured-data");
    if (existing) existing.remove();

    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("videos-structured-data");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [videos]);

  if (!videos || videos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 border border-gray-200/50 shadow-lg">
          <div className="text-6xl mb-4">🎥</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Video Content Coming Soon
          </h3>
          <p className="text-gray-600">
            We're preparing educational videos to help you on your health
            journey.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Section Header for Mobile */}
      <div className="text-center mb-6 md:hidden">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Health Videos</h2>
        <p className="text-gray-600">Expert insights and educational content</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {videos.map((video, index) => (
          <VideoCard key={index} video={video} index={index} />
        ))}
      </div>

      {/* Load More Button for Mobile UX */}
      {videos.length > 4 && (
        <div className="text-center mt-8">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-semibold shadow-lg">
            <Play className="h-4 w-4" />
            Load More Videos
          </button>
        </div>
      )}
    </div>
  );
}
