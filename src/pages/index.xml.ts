import type { APIRoute } from "astro";
import { getPostUrl, getPublishedPosts, normalizeImagePath } from "@/lib/posts";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = (site ?? new URL("https://developmentanddinosaurs.co.uk")).toString().replace(/\/$/, "");
  const posts = await getPublishedPosts();
  const lastBuildDate = posts[0]?.data.date.toUTCString() ?? new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${siteUrl}${getPostUrl(post)}`;
      const description = escapeXml(post.data.description ?? "");
      const imgPath = normalizeImagePath(post.data.image);
      const imageUrl = imgPath ? new URL(imgPath, siteUrl).toString() : "";
      const hashtags = (post.data.tags ?? [])
        .map((tag) => `#${tag.replace(/\s+/g, "_")}`)
        .join(" ");

      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(url)}</link>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <guid>${escapeXml(url)}</guid>
      <description>${description}</description>${
        imageUrl ? `\n      <image>${escapeXml(imageUrl)}</image>` : ""
      }${
        hashtags ? `\n      <hashtags>${escapeXml(hashtags)}</hashtags>` : ""
      }
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Development and Dinosaurs</title>
    <link>${siteUrl}/</link>
    <description>Recent content on Development and Dinosaurs</description>
    <generator>Astro</generator>
    <language>en-gb</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/index.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
