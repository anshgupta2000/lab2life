"use client";

import { articles } from "@/data/articles";
import Soma from "@/components/Soma";
import PageHeader from "@/components/layout/PageHeader";
import PageFooter from "@/components/home/PageFooter";
import ArticleNotFound from "@/components/articles/ArticleNotFound";
import ArticleHero from "@/components/articles/ArticleHero";
import ArticleContent from "@/components/articles/ArticleContent";
import RelatedArticles from "@/components/articles/RelatedArticles";
import CtaSection from "@/components/articles/CtaSection";

export default function ArticlePage({ params }) {
  const { slug } = params;
  const article = articles[slug];

  if (!article) {
    return <ArticleNotFound />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />
      <ArticleHero article={article} />
      <ArticleContent article={article} />
      <RelatedArticles relatedArticles={article.relatedArticles} />
      <CtaSection />
      <PageFooter />
    </div>
  );
}
