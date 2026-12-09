export function GET() { return new Response(`User-agent: *
Allow: /
Sitemap: https://virtualassistantprovider.com/sitemap.xml\nSitemap: https://virtualassistantprovider.com/service-guides-sitemap.xml
`, { headers: { 'content-type': 'text/plain' } }); }
