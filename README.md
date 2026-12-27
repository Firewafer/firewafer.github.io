# VIPER RUN — Official website

Static HTML, CSS and vanilla JavaScript, designed for GitHub Pages. No framework, no build step, no server, no API key. All game images are supplied game artwork, optimized for this website. Website analytics are not installed.

## Publish with the existing Firewafer GitHub Pages repository

1. Extract the ZIP. Open the extracted folder and preview index.html in a browser.
2. Back up your existing repository, `Firewafer/firewafer.github.io`. Copy the website files and the entire assets folder into the root of that repository, including the hidden .nojekyll file.
3. Preserve existing unrelated files, especially Google site verification files, the prior privacy-policy repository and any additional app-ads.txt records. The included app-ads.txt is the AdMob record supplied in your screenshot; verify it against your AdMob account and merge rather than accidentally replacing other authorized sellers.
4. Commit and push to main. In repository Settings → Pages choose Deploy from a branch, main, / (root). Wait for the deployment to finish. The intended URL is https://firewafer.github.io/.
5. Verify the homepage, guide.html, privacy.html and app-ads.txt at the public URL. Use the website's exact Play Store link: https://play.google.com/store/apps/details?id=com.firewafer.viperrun. This link is provided by the developer; public availability of the listing must be verified separately.
6. If your previous privacy policy remains at https://firewafer.github.io/ViperRunPrivacyPolicy/, keep it accessible for existing Play Console privacy-policy references. privacy.html is a local copy of the latest policy with a canonical link to that existing URL. Keep both copies synchronized if you edit the policy. If you retire the old URL, change the canonical to https://firewafer.github.io/privacy.html and add that URL to sitemap.xml.

## Google and AI search discovery

The package uses static, crawlable headings and game information, meaningful image alt text, mobile layouts, descriptive titles, unique meta descriptions, canonical URLs, social previews, structured game and publisher data, robots.txt and sitemap.xml. It also contains an optional llms.txt fact summary for machines that choose to read it. This file is not a Google ranking requirement, and no crawler directive guarantees AI citations or rankings.

1. Open https://search.google.com/search-console/ and add a URL-prefix property for https://firewafer.github.io/.
2. Verify ownership (for GitHub Pages, HTML file verification is convenient). Upload the verification file to the root and preserve it.
3. Submit https://firewafer.github.io/sitemap.xml in Search Console. Inspect the homepage and guide URLs and request indexing. Google decides whether and when to crawl/index them.
4. Set https://firewafer.github.io/ as your developer website in the Google Play listing and keep your privacy-policy URL accurate. This establishes a link between the official app listing and website.
5. Check https://firewafer.github.io/robots.txt and https://firewafer.github.io/app-ads.txt publicly. Then use AdMob's Check for updates feature when it is appropriate.
6. Keep the website updated as new arenas, screenshots and releases arrive. Build legitimate mentions through game communities, developer channels and genuine independent reviews. Do not buy backlinks, claim fictitious awards/ratings or stuff keywords.

Helpful official resources:
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- https://platform.openai.com/docs/bots

## Files

- index.html — Marketing homepage, game details, FAQ and screenshot gallery.
- guide.html — Dedicated, crawlable gameplay and strategy guide.
- privacy.html — Existing privacy policy copy (content preserved).
- styles.css — Responsive layout and animations; reduced-motion support.
- site.js — Mobile navigation, scrollable gallery, screenshot viewer.
- assets/ — WebP game artwork, real promotional screenshots, Firewafer logo, icon.
- sitemap.xml, robots.txt, llms.txt — Discovery files.
- app-ads.txt — AdMob authorized-seller record.
- .nojekyll — Static GitHub Pages delivery.

Before publishing, confirm gameplay stats, planned arena names and privacy behavior match the release. The package does not publish the site or guarantee search indexing, rich results, AI recommendations or AdMob verification.
