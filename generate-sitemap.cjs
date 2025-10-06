const { SitemapStream, streamToPromise } = require("sitemap");
const { createWriteStream, writeFileSync } = require("fs");
const path = require("path");
const axios = require("axios");

(async () => {
  const hostname = "https://dorsinskin.ir";

  const sitemap = new SitemapStream({ hostname });
  const writeStream = createWriteStream(
    path.resolve(__dirname, "./public/sitemap.xml")
  );
  sitemap.pipe(writeStream);

  const encodeURL = (url) => encodeURI(url);

  // Static routes
  const rawRoutes = [
    "/",
    "/products",
    "/products/صمغ",
    "/products/نگهدارنده",
    "/products/امولیسیفایر",
    "/products/ویتامین",
    "/products/پودر",
    "/products/شوینده",
    "/products/نرم کننده",
    "/products/کرم های سفارشی",
    "/products/رنگ",
    "/products/روغن",
    "/products/ظروف بسته بندی",
    "/products/اسید, لایه بردار",
    "/products/متفرقه",
    "/products/رژ لب",
    "/contact",
  ];

  const sitemapTxtLines = [];

  // Add static routes
  rawRoutes.forEach((route) => {
    const encodedRoute = encodeURL(route);
    sitemap.write({ url: encodedRoute, changefreq: "weekly", priority: 0.8 });
    sitemapTxtLines.push(hostname + encodedRoute);
  });

  try {
    // Fetch products from API
    const { data: products } = await axios.get(
      "https://dorsinskin.liara.run/api/products"
    );
    const { data : formuls } = await axios.get(
      "https://dorsinskin.liara.run/api/formulation"
    );
    formuls.forEach((product) => {
      const productRoute = `/customers/formulation/${product._id}`;
      sitemap.write({
        url: productRoute,
        changefreq: "weekly",
        priority: 0.9,
        lastmod: product.updatedAt || undefined, // optional lastmod if available
      });
      sitemapTxtLines.push(hostname + productRoute);
    });
    
    products.forEach((product) => {
      const productRoute = `/product/${product._id}`;
      sitemap.write({
        url: productRoute,
        changefreq: "weekly",
        priority: 0.9,
        lastmod: product.updatedAt || undefined, // optional lastmod if available
      });
      sitemapTxtLines.push(hostname + productRoute);
    });

    console.log(`✅ Added ${products.length} product routes`);
  } catch (error) {
    console.error("❌ Failed to fetch products:", error.message);
  }

  sitemap.end();
  await streamToPromise(sitemap);
  console.log("✅ sitemap.xml created");

  const sitemapTxtPath = path.resolve(__dirname, "./public/sitemap.txt");
  writeFileSync(sitemapTxtPath, sitemapTxtLines.join("\n"), "utf8");
  console.log("✅ sitemap.txt created");
})();
