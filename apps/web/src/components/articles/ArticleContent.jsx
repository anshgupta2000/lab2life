"use client";

import SocialShare from "@/components/SocialShare";

export default function ArticleContent({ article }) {
  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-100/50">
          <div
            className="prose prose-xl max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-purple-600 prose-a:no-underline hover:prose-a:text-purple-700 prose-strong:text-gray-900 prose-ul:text-gray-700 prose-li:text-gray-700"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Social Share */}
          <div className="mt-12 pt-8 border-t border-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Share this article
                </h3>
                <p className="text-gray-600 text-sm">
                  Help others discover evidence-based health insights
                </p>
              </div>
              <SocialShare
                title={article.title}
                description={article.description}
                size="medium"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
