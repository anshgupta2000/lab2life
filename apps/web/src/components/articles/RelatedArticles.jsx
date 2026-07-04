"use client";

import { ArrowRight } from "lucide-react";

export default function RelatedArticles({ relatedArticles }) {
  if (!relatedArticles || relatedArticles.length === 0) {
    return null;
  }

  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light text-gray-900 mb-4">
            Related Articles
          </h2>
          <p className="text-xl text-gray-600">
            Continue your health education journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedArticles.map((related, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-100/50 to-pink-100/50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
            >
              <div className="mb-4">
                <span className="bg-white/60 backdrop-blur-sm text-purple-700 px-3 py-1 rounded-full text-sm font-medium border border-purple-200/50">
                  {related.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {related.title}
              </h3>
              <a
                href={`/articles/${related.slug}`}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium shadow-xl"
              >
                Read More
                <ArrowRight className="h-4 w-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
