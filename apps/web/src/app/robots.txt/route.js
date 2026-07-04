export async function GET() {
  return new Response(
    `User-agent: *
Allow: /

# Sitemap
Sitemap: https://lab2life.com/sitemap.xml

# Block sensitive areas
Disallow: /admin/
Disallow: /api/
Disallow: /account/
Disallow: /_next/
Disallow: /static/

# Allow important pages
Allow: /
Allow: /programs/
Allow: /assessments/
Allow: /resources/
Allow: /about-us/
Allow: /get-in-touch/
Allow: /book-a-test/

# Crawl delay
Crawl-delay: 1`,
    {
      headers: {
        'Content-Type': 'text/plain',
      },
    }
  );
}