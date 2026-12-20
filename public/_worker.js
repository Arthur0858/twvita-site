export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const securityHeaders = {
      "Content-Security-Policy": [
        "default-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'self'",
        "object-src 'none'",
        "img-src 'self' data:",
        "script-src 'self' 'sha256-cX+e+q4KVYMx4fUMbRGQi9CKveGN4uyQt4drO5ypFHI=' 'sha256-gs8+QsXrO+uDfSm2rbm/iKudUYO6VXLVIpQ2Bab+Ayg=' 'sha256-RDSO25anAHX8fGzHVx7ILGm4gbpvVyNSlWLeohO/ftY=' 'sha256-ytZpEug61vJoDuTgfkTAu8z6NxvdzgO1b37KyiYrwjg=' 'sha256-Go3YbvkE7iuzg6oE8CHcudfNP8LY0DCNvLMQbqAVOVE=' 'sha256-ElBGhLH3wc0gVz6rJw8e2RTA0w4BHzZ96Lr9jG9goEs=' 'sha256-6RLOMOVIzqNrxVXPPqcGfsZla3FaZDZdb/0tYeejYp0=' 'sha256-x5inSy5LkZdDlXi7PapTVDvu9cvrONUbzLg2wpG9NSI=' 'sha256-8jE4hAzOA8QLt7/IiOYNf5aHf1Ap/9gWWGxOgawAYn0=' 'sha256-ENk87+IQCZvzzrcF4Bs2c4Pelf3HYTn28RPGoUjKzTM=' 'sha256-M80nEB9OPkgSYR6VW6qFHh0Mniuqm6ZaaLozZNluSk0=' https://static.cloudflareinsights.com https://www.googletagmanager.com",
        "script-src-attr 'none'",
        "style-src 'self'",
        "style-src-attr 'none'",
        "font-src 'self'",
        "manifest-src 'self'",
        "frame-src 'none'",
        "media-src 'none'",
        "worker-src 'none'",
        "connect-src 'self' https://cloudflareinsights.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "upgrade-insecure-requests",
      ].join("; "),
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Resource-Policy": "same-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "X-Permitted-Cross-Domain-Policies": "none",
    };
    const withSecurityHeaders = (response) => {
      const headers = new Headers(response.headers);
      headers.delete("Access-Control-Allow-Origin");
      Object.entries(securityHeaders).forEach(([name, value]) => {
        headers.set(name, value);
      });
      const contentType = headers.get("Content-Type") || "";
      if (
        contentType.includes("text/html") ||
        contentType.includes("text/plain") ||
        contentType.includes("application/manifest+json") ||
        contentType.includes("application/xml")
      ) {
        headers.set("Content-Language", "zh-Hant-TW");
      }
      if (response.status === 404 || url.pathname === "/404.html") {
        headers.set("X-Robots-Tag", "noindex, nofollow");
      }
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    };
    const redirect = (target) => withSecurityHeaders(Response.redirect(target, 301));

    if (url.hostname === "www.twvita.com.tw") {
      url.hostname = "twvita.com.tw";
      return redirect(url.toString());
    }

    if (url.pathname === "/case" || url.pathname === "/case/") {
      url.pathname = "/projects";
      return redirect(url.toString());
    }

    if (["/format", "/format/", "/format.html"].includes(url.pathname)) {
      return withSecurityHeaders(new Response(`<!doctype html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>規格頁面已停止提供 | 臺灣耘達股份有限公司</title>
  <link rel="stylesheet" href="/assets/styles-20261220-painpoints.css">
</head>
<body>
  <main id="main">
    <section class="page-title"><div class="section-inner">
      <p class="eyebrow">410</p>
      <h1>規格頁面已停止提供</h1>
      <p>原有的規格頁面已不再提供。如需了解產品或工程規格，歡迎與我們聯絡詢價。</p>
      <div class="hero-actions">
        <a class="button" href="/contact">聯絡我們詢價</a>
        <a class="button secondary" href="/">回首頁</a>
      </div>
    </div></section>
  </main>
</body>
</html>`, {
        status: 410,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }));
    }

    if (url.pathname === "/404" || url.pathname === "/404.html") {
      const notFoundUrl = new URL("/404", url);
      const notFoundAsset = await env.ASSETS.fetch(new Request(notFoundUrl, request));
      const headers = new Headers(notFoundAsset.headers);
      headers.set("Content-Type", "text/html; charset=utf-8");
      headers.set("Cache-Control", "no-store");
      return withSecurityHeaders(new Response(notFoundAsset.body, {
        status: 404,
        statusText: "Not Found",
        headers,
      }));
    }

    if (url.pathname === "/robots.txt") {
      const response = await env.ASSETS.fetch(request);
      const headers = new Headers(response.headers);
      headers.set("Content-Type", "text/plain; charset=utf-8");
      headers.set("Cache-Control", "public, max-age=3600, must-revalidate, no-transform");
      return withSecurityHeaders(new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      }));
    }

    const htmlRedirects = new Map([
      ["/index.html", "/"],
      ["/about.html", "/about"],
      ["/roof-waterproofing.html", "/roof-waterproofing"],
      ["/tank-pool-waterproofing.html", "/tank-pool-waterproofing"],
      ["/projects.html", "/projects"],
      ["/contact.html", "/contact"],
    ]);
    const canonicalPath = htmlRedirects.get(url.pathname);
    if (canonicalPath) {
      url.pathname = canonicalPath;
      return redirect(url.toString());
    }

    if (url.pathname !== "/" && url.pathname.endsWith("/")) {
      url.pathname = url.pathname.replace(/\/+$/, "");
      return redirect(url.toString());
    }

    if (url.pathname === "/assets/styles.css" || /^\/assets\/styles-20260617-audit(?:6[2-9]|7[0-9]|8[0-9]|9[0-6])\.css$/.test(url.pathname) || url.pathname === "/assets/styles-20261220-editorial.css" || url.pathname === "/assets/styles-20261220-cinema.css" || url.pathname === "/assets/styles-20261220-cinema-v2.css" || url.pathname === "/assets/styles-20261220-sitewide.css") {
      return withSecurityHeaders(new Response("Not found", {
        status: 404,
        headers: {
          "Cache-Control": "public, max-age=0, must-revalidate, no-transform",
          "Content-Type": "text/plain; charset=utf-8",
        },
      }));
    }

    const response = await env.ASSETS.fetch(request);
    const lastSegment = url.pathname.split("/").pop() || "";
    if (response.status === 200 && url.pathname !== "/" && !lastSegment.includes(".")) {
      const headers = new Headers(response.headers);
      headers.set("Content-Type", "text/html; charset=utf-8");
      return withSecurityHeaders(new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      }));
    }

    return withSecurityHeaders(response);
  },
};
