// Prerenders every route to static HTML (real titles, meta tags and content for crawlers),
// then writes sitemap.xml, robots.txt and 404.html into /dist.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const { render, allRoutePaths, site, services, locationList, firstTimeOffer, blogPosts, cityServiceKinds, cityServicePath, cityServicePages } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr', 'entry-server.js')).href);

// GoDaddy serves each page as a folder and 301s /about to /about/, so internal links in the static HTML
// point straight at the trailing-slash URL (no redirect hop for visitors or crawlers).
const routeSet = new Set(allRoutePaths.map(r => r.path));
const withSlash = html =>
  html.replace(/href="(\/[^"#?]*?)([#?][^"]*)?"/g, (m, p, rest = '') => (p !== '/' && !p.endsWith('/') && routeSet.has(p) ? `href="${p}/${rest}"` : m));

// Analytics tags (GA4 + GTM) only for the production build, so local builds and QA never send data.
const analytics = process.env.ENABLE_ANALYTICS === 'true' ? site.analytics : null;
const headTags = analytics
  ? // gtag() and the dataLayer exist immediately, so events are queued; the two Google scripts load after the page
    // has loaded (or on the first interaction), keeping them off the critical rendering path.
    `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${analytics.ga4MeasurementId}');dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
(function(){var done=false;function load(){if(done)return;done=true;['https://www.googletagmanager.com/gtag/js?id=${analytics.ga4MeasurementId}','https://www.googletagmanager.com/gtm.js?id=${analytics.gtmContainerId}'].forEach(function(u){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s);});}
['pointerdown','keydown','touchstart','scroll'].forEach(function(e){addEventListener(e,load,{once:true,passive:true});});
addEventListener('load',function(){setTimeout(load,1500);});})();</script>`
  : '';
const bodyTags = analytics
  ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${analytics.gtmContainerId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
  : '';
const shell = analytics ? template.replace('<!--app-head-->', `${headTags}\n<!--app-head-->`).replace('<div id="root">', `${bodyTags}<div id="root">`) : template;

function page(url) {
  const { html, head } = render(url);
  return withSlash(shell.replace('<!--app-head-->', head).replace('<!--app-html-->', html));
}

for (const { path: route } of allRoutePaths) {
  const out = route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const html = page(route);
  fs.writeFileSync(out, html);
  // Also emit /route.html so hosts that map clean URLs to .html files serve the right page.
  if (route !== '/') fs.writeFileSync(path.join(DIST, `${route.slice(1)}.html`), html);
  console.log('prerendered', route);
}
fs.writeFileSync(path.join(DIST, '404.html'), page('/__not-found__'));

// Moved pages (Chicago -> Cincinnati, Indianapolis -> Ohio, December 2026). The deploy never deletes files, so the
// old folders stay on the server and are served as-is; overwrite them with a noindex page that forwards at once
// (Google treats an instant meta refresh like a permanent redirect). Kept out of the sitemap.
const cityMoves = { chicago: 'cincinnati', indianapolis: 'ohio' };
const redirects = {
  '/blog/how-to-choose-a-garage-door-company-chicago': '/blog/how-to-choose-a-garage-door-company-cincinnati',
  '/blog/how-to-choose-a-garage-door-company-indianapolis': '/blog/how-to-choose-a-garage-door-company-ohio',
};
for (const [from, to] of Object.entries(cityMoves)) {
  for (const { path: route } of allRoutePaths.filter(r => r.path.startsWith(`/locations/${to}`))) {
    redirects[route.replace(`/locations/${to}`, `/locations/${from}`)] = route;
  }
}
for (const [from, to] of Object.entries(redirects)) {
  const url = `${site.url}${to}/`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${to}/"><script>location.replace(${JSON.stringify(`${to}/`)} + location.search + location.hash)</script></head><body><p>This page has moved to <a href="${to}/">${url}</a>.</p></body></html>\n`;
  fs.mkdirSync(path.join(DIST, from.slice(1)), { recursive: true });
  fs.writeFileSync(path.join(DIST, from.slice(1), 'index.html'), html);
  fs.writeFileSync(path.join(DIST, `${from.slice(1)}.html`), html);
}
console.log(`redirects: ${Object.keys(redirects).length}`);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutePaths
  .map(r => `  <url><loc>${site.url}${r.path === '/' ? '/' : `${r.path}/`}</loc><lastmod>${r.lastmod ?? today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
// WordPress still runs behind the static site, and every request to one of its dynamic URLs (login, feeds,
// search, old ?p= links) boots PHP. GoDaddy's gateway allows only a few origin connections at a time and
// answers 503 when they are busy, so crawlers are kept off these URLs to save those connections for real pages.
const robotsDisallow = [
  '/wp-admin/', '/wp-login.php', '/xmlrpc.php', '/wp-json/', '/wp-includes/', '/api/',
  '/feed/', '/*/feed/', '/comments/', '/author/', '/trackback/',
  '/*?s=', '/*?p=', '/*?page_id=', '/*?attachment_id=', '/*?replytocom=',
];
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n${robotsDisallow.map(p => `Disallow: ${p}`).join('\n')}\nAllow: /wp-admin/admin-ajax.php\n\nSitemap: ${site.url}/sitemap.xml\n`,
);
fs.rmSync(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true });
// llms.txt: a plain-language summary for AI assistants and answer engines (llmstxt.org), built only from
// the same config the site uses, so it never states anything the site itself does not.
const u = p => `${site.url}${p === '/' ? '/' : `${p}/`}`;
const llms = `# ${site.brandName}

> ${site.brandName} (${site.legalName}; also known as ${site.alternateNames.filter(n => n !== site.brandName && n !== site.legalName).join(', ')}) is a garage door repair, installation and maintenance company serving ${locationList.map(l => l.label).join(' and ')}. Available 24/7 for emergencies, with same-day service whenever possible and free onsite estimates. Website: ${site.url}/

Each city has its own phone line. Always give the number for the customer's city:
${locationList.map(l => `- ${l.label}: ${l.phoneDisplay}`).join('\n')}

Serves homeowners (residential) and businesses (commercial overhead doors).
Offer: ${firstTimeOffer.headline}, applied to the estimate; terms apply (${u('/terms')}#first-time-discount).

## Locations
${locationList.map(l => `- [Garage door repair in ${l.label}](${u(`/locations/${l.id}`)}): ${l.tagline} Phone ${l.phoneDisplay}.`).join('\n')}

## Services by city
${cityServicePages.map(p => `- [${cityServiceKinds[p.kind].name} in ${locationList.find(l => l.id === p.city).label}](${u(cityServicePath(p))}): ${p.description}`).join('\n')}

## Services
${services.map(s => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.summary}`).join('\n')}
- [Residential garage door services](${u('/services/residential')})
- [Commercial garage door services](${u('/services/commercial')}): repairs, openers, maintenance and door replacement for businesses in Cincinnati and across Ohio.

## Guides
${blogPosts.map(p => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.description}`).join('\n')}

## Contact
- [Request a free estimate](${u('/contact')})
- [Frequently asked questions](${u('/faqs')})
- [About ${site.brandName}](${u('/about')})
`;
fs.writeFileSync(path.join(DIST, 'llms.txt'), llms);

console.log(`sitemap: ${allRoutePaths.length} urls`);
console.log(analytics ? `analytics: GA4 ${analytics.ga4MeasurementId} + GTM ${analytics.gtmContainerId}` : 'analytics: off (ENABLE_ANALYTICS=true turns it on)');
