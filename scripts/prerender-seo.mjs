import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const site = 'https://www.varietycomputerplc.com';
const baseHtml = await readFile('dist/index.html', 'utf8');
const pages = [
  {
    path: '/about/', name: 'About',
    title: 'About Variety Computer PLC | Technology Solutions in Ethiopia',
    description: 'Variety Computer PLC supplies computers, printers, networking equipment and technology solutions to businesses and institutions in Addis Ababa, Ethiopia.',
  },
  {
    path: '/contact/', name: 'Contact',
    title: 'Contact Variety Computer PLC | Addis Ababa, Ethiopia',
    description: 'Contact Variety Computer PLC in Addis Ababa for computers, laptops, printers, office equipment, networking products and IT solutions.',
  },
  {
    path: '/clients/', name: 'Clients',
    title: 'Our Clients | Variety Computer PLC Ethiopia',
    description: 'See organizations and institutions served by Variety Computer PLC, an IT equipment and technology supplier in Ethiopia.',
  },
  {
    path: '/blog/choose-right-business-laptop/', name: 'How to Choose the Right Business Laptop',
    title: 'How to Choose the Right Business Laptop | Variety Computer PLC',
    description: 'Learn how to choose a business laptop by comparing performance, memory, storage, display, security, warranty and your organization’s needs.',
    image: 'https://images.pexels.com/photos/1466609/pexels-photo-1466609.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    path: '/blog/laser-printer-vs-inkjet-printer/', name: 'Laser Printer vs. Inkjet Printer: Which Is Better?',
    title: 'Laser Printer vs. Inkjet Printer: Which Is Better? | Variety Computer PLC',
    description: 'Compare laser and inkjet printers for office use, including print quality, speed, consumable costs and the needs of your organization.',
    image: 'https://images.pexels.com/photos/8297818/pexels-photo-8297818.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    path: '/blog/setting-up-office-network/', name: '5 Things to Consider When Setting Up an Office Network',
    title: '5 Things to Consider When Setting Up an Office Network | Variety Computer PLC',
    description: 'Explore key considerations for setting up an office network, from requirements and equipment to security, connectivity and future growth.',
    image: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    path: '/blog/why-network-security-matters/', name: 'Why Network Security Matters for Your Business',
    title: 'Why Network Security Matters for Your Business | Variety Computer PLC',
    description: 'Understand network security basics for organizations, including access control, secure equipment, updates, backups and staff awareness.',
    image: 'https://images.pexels.com/photos/5243610/pexels-photo-5243610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

for (const page of pages) {
  const canonical = `${site}${page.path}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = escapeHtml(page.image ?? `${site}/vcp-favicon.png`);
  const breadcrumb = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site },
      { '@type': 'ListItem', position: 2, name: page.name, item: canonical },
    ],
  });
  const html = baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${image}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${image}" />`)
    .replace('</head>', `<script id="page-breadcrumb-schema" type="application/ld+json">${breadcrumb}</script>\n  </head>`);
  if (!html.includes(`name="description" content="${description}"`) || !html.includes(`rel="canonical" href="${canonical}"`)) {
    throw new Error(`Could not write unique SEO metadata for ${page.path}`);
  }
  const outputPath = join('dist', page.path, 'index.html');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');
}

console.log(`Wrote SEO HTML shells for ${pages.length} public routes.`);
