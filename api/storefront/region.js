/**
 * GET /api/storefront/region -> {"country":"US","region":"CA"}
 * Where the visitor is, from Vercel's free geolocation headers (https://vercel.com/docs/headers/request-headers).
 * The store's theme (pm-website, assets/js/theme/global/consent-region.js) uses it to show BigCommerce's cookie
 * banner only in California and outside the US. Unknown values come back as null.
 */
const STORE_ORIGINS = [
  'https://power-manufacturing.com',
  'https://store-j26luzkho5.mybigcommerce.com',
  'http://localhost:3000' // theme dev server (npm start)
];

module.exports = (req, res) => {
  const { origin } = req.headers;
  if (STORE_ORIGINS.includes(origin)) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', 'private, no-store'); // per visitor: never cache at the edge
  res.status(200).json({
    country: req.headers['x-vercel-ip-country'] || null,
    region: req.headers['x-vercel-ip-country-region'] || null
  });
};
