import ArticlesSection from "@/components/resources/ArticlesSection";
import DownloadsSection from "@/components/resources/DownloadsSection";
import AssessmentsSection from "@/components/resources/AssessmentsSection";
import VideosSection from "@/components/resources/VideosSection";
import BooksSection from "@/components/resources/BooksSection";

import {
  articles,
  downloads,
  assessments,
  videos,
  books,
} from "@/data/resources";

export default function ResourceContent({ activeTab }) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {activeTab === "articles" && <ArticlesSection articles={articles} />}
        {activeTab === "downloads" && (
          <DownloadsSection downloads={downloads} />
        )}
        {activeTab === "assessments" && (
          <AssessmentsSection assessments={assessments} />
        )}
        {activeTab === "videos" && <VideosSection videos={videos} />}
        {activeTab === "books" && <BooksSection books={books} />}
      </div>
    </section>
  );
}
