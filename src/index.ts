export default {
  fetch(request, _env, _ctx): Response {
    const url = new URL(request.url);

    if (url.pathname === "/webhook") {
      return new Response(null, {
        status: 200,
      });
    }

    return new Response(null, {
      status: 404,
    });
  },
} satisfies ExportedHandler;
