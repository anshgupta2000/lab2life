import { Clock } from "lucide-react";

function ArticleCard({ article }) {
  return (
    <div
      className={`bg-gradient-to-br ${article.gradient} backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
    >
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-white/60 backdrop-blur-sm text-purple-700 px-3 py-1 rounded-full text-sm font-medium border border-purple-200/50">
            {article.category}
          </span>
          <div className="text-gray-600 text-sm flex items-center bg-white/40 backdrop-blur-sm px-2 py-1 rounded-full">
            <Clock className="h-4 w-4 mr-1" />
            {article.readTime}
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {article.title}
        </h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          {article.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">{article.date}</span>
          <a
            href={`/articles/${article.slug}`}
            className="text-purple-600 font-medium hover:text-purple-700 transition-colors bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full border border-purple-200/50"
          >
            Read More →
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ArticlesSection({ articles }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article, index) => (
        <ArticleCard key={index} article={article} />
      ))}
    </div>
  );
}
