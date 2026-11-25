import type { APIRoute } from 'astro';
import { links } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
    const urls = links.map(({ href }) => `  <url><loc>${new URL(href, site).href}</loc></url>`).join('\n');
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

    return new Response(sitemap, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
};
