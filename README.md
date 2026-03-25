###changes on 25-03-26

# Founders of Chidambaram (FOC) - SEO & Deployment Updates

This repository contains the official website for **Founders of Chidambaram (FOC)**, developed and maintained by **RPN Tech World**.

## 📅 Maintenance Log (March 25, 2026)

### 1. Advanced SEO Schema (JSON-LD)
*   Implemented a professional **Schema.org @graph** in the `index.html` head.
*   Defined **FOC** as an Organization and WebSite entity.
*   Explicitly linked **RPN Tech World** as the `creator` and `author` of the site for developer attribution in Google Search.
*   Added `sameAs` social profile links to build organization authority.

### 2. Canonical & Indexing Fixes
*   **Canonical Tag**: Added `<link rel="canonical">` to the head to resolve the "Duplicate without user-selected canonical" error in Google Search Console.
*   **Vercel Redirects**: Updated `vercel.json` to force traffic from the apex domain to the `www` version (`https://www.foundersofchidambaram.com`) to ensure a single "Source of Truth" for indexing.

### 3. Crawler Optimization
*   **Sitemap**: Created a clean `public/sitemap.xml` for the SPA structure, focusing on the root URL for concentrated SEO power.
*   **Robots.txt**: Implemented `public/robots.txt` to guide search engine spiders and point them to the XML sitemap.

### 4. Deployment
*   Verified deployment on Vercel with production-ready SEO headers.
*   Submitted updated sitemap to Google Search Console for re-indexing.

---
**Developed by:** [RPN Tech World](https://www.rpntechworld.com)  
**Maintained by:** Nithishwaran RP (RPN Tech World)
