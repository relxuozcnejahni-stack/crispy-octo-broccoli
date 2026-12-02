export async function onRequest(context) {
  const { request, next } = context;
  const userAgent = request.headers.get("User-Agent") || "";

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      userAgent
    );

  // Social media crawlers ko redirect na karein taake OG meta tags sahi se read ho sakein
  const isCrawler =
    /bot|crawler|spider|facebookexternalhit|whatsapp|telegram|twitterbot|linkedinbot|discordbot|slackbot/i.test(
      userAgent
    );

  if (!isCrawler) {
    if (isMobile) {
      return Response.redirect(
        "https://markswaitingrouge.com/gpeixuy44e?key=fb5f083d6d407041b969e9429d39ab9d",
        302
      );
    } else {
      return Response.redirect("https://www.google.com/", 302);
    }
  }

  const response = await next();
  const contentType = response.headers.get("Content-Type") || "";

  if (!contentType.includes("text/html")) {
    return response;
  }

  return new HTMLRewriter()
    .on("title", {
      element(element) {
        element.setInnerContent("Welcome");
      },
    })
    .on("head", {
      element(element) {
        element.append(
          `
          <meta property="og:title" content="♡♡🖤">
          <meta property="og:description" content="">
          <meta property="og:image" content="https://raw.githubusercontent.com/relxuozcnejahni-stack/literate-engine/refs/heads/main/14.gif">
          <meta property="og:url" content="https://www.google.com">
          <meta property="og:type" content="website">
          `,
          { html: true }
        );
      },
    })
    .transform(response);
}
