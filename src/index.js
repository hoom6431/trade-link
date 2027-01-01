export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        status: "ok",
        service: "Trade Link",
        database: Boolean(env.DB)
      });
    }

    if (url.pathname === "/api/categories") {
      return Response.json([
        "کشاورزی و مواد غذایی",
        "پوشاک و منسوجات",
        "صنعت و ساختمان",
        "خدمات و حمل‌ونقل"
      ]);
    }

    return env.ASSETS.fetch(request);
  }
};
