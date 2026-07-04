"use client";

import { ArrowLeft, User, Calendar, Clock } from "lucide-react";

export default function ArticleHero({ article }) {
  return (
    <section className="pt-32 pb-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <a
          href="/resources"
          className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 text-purple-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Resources
        </a>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-100/50">
          <div className="mb-6">
            <span className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200/50 text-purple-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm mb-4">
              {article.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
              {article.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {article.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center bg-white/40 backdrop-blur-sm px-4 py-2 rounded-full">
              <User className="h-4 w-4 mr-2" />
              <span className="text-sm">{article.author}</span>
            </div>
            <div className="flex items-center bg-white/40 backdrop-blur-sm px-4 py-2 rounded-full">
              <Calendar className="h-4 w-4 mr-2" />
              <span className="text-sm">{article.date}</span>
            </div>
            <div className="flex items-center bg-white/40 backdrop-blur-sm px-4 py-2 rounded-full">
              <Clock className="h-4 w-4 mr-2" />
              <span className="text-sm">{article.readTime} read</span>
            </div>
          </div>

          <img
            src={article.image}
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8 shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
