"use client";

import { ArrowLeft } from "lucide-react";
import Soma from "@/components/Soma";
import PageHeader from "@/components/layout/PageHeader";
import PageFooter from "@/components/home/PageFooter";

export default function ArticleNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />

      <section className="pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
            <h1 className="text-3xl font-light text-gray-900 mb-6">
              Article Not Found
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              The article you're looking for doesn't exist or may have been
              moved.
            </p>
            <a
              href="/resources"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl inline-flex items-center"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Resources
            </a>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
