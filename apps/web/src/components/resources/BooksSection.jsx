import { Star, ShoppingCart, ExternalLink } from "lucide-react";

function BookCard({ book }) {
  return (
    <div
      className={`bg-gradient-to-br ${book.gradient} backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
    >
      <div className="relative">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-purple-700 px-3 py-1 rounded-full text-sm font-medium border border-purple-200/50">
          {book.category}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-purple-700 px-3 py-1 rounded-full text-sm font-medium border border-purple-200/50">
          {book.type}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {book.title}
        </h3>
        {book.subtitle && (
          <h4 className="text-lg font-medium text-gray-700 mb-3">
            {book.subtitle}
          </h4>
        )}
        <p className="text-gray-600 text-sm mb-3">by {book.author}</p>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          {book.description}
        </p>

        <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
          <div className="bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
            {book.pages}
          </div>
          <div className="flex items-center bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
            <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
            {book.rating} ({book.reviews})
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xl font-bold text-gray-900">{book.price}</div>
            <div className="text-sm text-gray-500">
              Amazon: {book.amazonPrice}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {book.amazonLink !== "#" && (
            <a
              href={book.amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium shadow-xl flex items-center justify-center"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Amazon
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BooksSection({ books }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
      {books.map((book, index) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
}
