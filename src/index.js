export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Clean canonical download route for the Board Bio PDF
    if (url.pathname === "/board-bio.pdf" || url.pathname === "/download-bio") {
      const assetUrl = new URL("/assets/Dr_Prashant_Upadhyaya_Board_Bio.pdf", url.origin);
      const assetRes = await env.ASSETS.fetch(new Request(assetUrl, request));
      const headers = new Headers(assetRes.headers);
      headers.set("Content-Disposition", 'attachment; filename="Dr_Prashant_Upadhyaya_Board_Bio_and_Skill_Matrix.pdf"');
      headers.set("Cache-Control", "public, max-age=3600");
      return new Response(assetRes.body, {
        status: assetRes.status,
        headers
      });
    }

    // Serve static assets
    const response = await env.ASSETS.fetch(request);
    const newHeaders = new Headers(response.headers);

    // Security & caching headers
    newHeaders.set("X-Frame-Options", "DENY");
    newHeaders.set("X-Content-Type-Options", "nosniff");
    newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
    newHeaders.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders
    });
  }
};
