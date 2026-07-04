export async function GET() {
  const baseUrl = 'https://lab2life.com';
  const currentDate = new Date().toISOString();

  const staticPages = [
    { url: '', priority: '1.0', changefreq: 'daily' },
    { url: '/about-us', priority: '0.9', changefreq: 'monthly' },
    { url: '/programs', priority: '0.9', changefreq: 'weekly' },
    { url: '/resources', priority: '0.8', changefreq: 'weekly' },
    { url: '/get-in-touch', priority: '0.8', changefreq: 'monthly' },
    { url: '/book-a-test', priority: '0.9', changefreq: 'monthly' },
    { url: '/check-lab-report', priority: '0.8', changefreq: 'monthly' },
    
    // Programs
    { url: '/programs/blood-report', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/cholesterol', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/gut-check', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/inflammation', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/mind-reset', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/pain-decoder', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/sugar-code', priority: '0.8', changefreq: 'monthly' },
    { url: '/programs/weight-rewind', priority: '0.8', changefreq: 'monthly' },
    
    // Assessments
    { url: '/assessments/metabolic-health', priority: '0.7', changefreq: 'monthly' },
    { url: '/assessments/digestive-health', priority: '0.7', changefreq: 'monthly' },
    { url: '/assessments/sleep-quality', priority: '0.7', changefreq: 'monthly' },
    { url: '/assessments/stress-lifestyle', priority: '0.7', changefreq: 'monthly' },
    
    // Downloads
    { url: '/downloads/comprehensive-program-guide', priority: '0.6', changefreq: 'monthly' },
    { url: '/downloads/blood-work-guide', priority: '0.6', changefreq: 'monthly' },
    { url: '/downloads/anti-inflammatory-meals', priority: '0.6', changefreq: 'monthly' },
    { url: '/downloads/sleep-optimization-checklist', priority: '0.6', changefreq: 'monthly' },
    { url: '/downloads/stress-management-toolkit', priority: '0.6', changefreq: 'monthly' },
    
    // Legal pages
    { url: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
    { url: '/terms-conditions', priority: '0.3', changefreq: 'yearly' },
    { url: '/returns-refund-policy', priority: '0.3', changefreq: 'yearly' },
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${staticPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}