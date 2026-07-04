export default function NavigationBar() {
  return (
    <nav className="bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img
                src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                alt="Lab2Life"
                className="h-12 w-auto"
              />
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="/resources"
              className="text-orange-600 hover:text-orange-800 font-medium transition-colors"
            >
              Back to Resources
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
