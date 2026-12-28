import type { NextConfig } from "next";
import path from "node:path";

/** Addresses of the previous WordPress site, so old links and search results keep working. */
const moved: [string, string][] = [
  ["/archives/design", "/interior"],
  ["/archives/design/小樽相生町", "/interior/otaru-aioicho"],
  ["/archives/design/トマホーク", "/interior/tomahawk"],
  ["/archives/design/フロンティア山鼻", "/interior/frontier-yamahana"],
  ["/archives/design/パワフルトレードセンター", "/interior/powerful-trade-center"],
  ["/archives/design/アンセリジェ", "/interior/anserije"],
  ["/archives/design/bios-522", "/interior/bios522"],
  ...["jznk407", "ams-tower", "bios1215", "kulabel", "the-landscape", "jznk501"].map((s): [string, string] => [`/archives/design/${s}`, `/interior/${s}`]),
  ["/archives/news/内装デザイン-トマホーク", "/news/otaru-aioicho"], // WordPress kept the wrong slug for this post
  ["/archives/news/__trashed", "/news/tomahawk"],
  ["/archives/news/内装デザイン-ams-tower", "/news/ams-tower"],
  ["/archives/news/内装デザイン-アンセリジェ③", "/news/anserije-3"],
  ["/archives/news/内装デザイン-アンセリジェ②", "/news/anserije-2"],
  ["/archives/news/内装デザイン-アンセリジェ①", "/news/anserije-1"],
  ["/archives/news/看板デザイン-パワフルトレードセンター様", "/news/powerful-trade-center"],
  ["/archives/news/jznk-501号室", "/news/jznk501"],
  ["/archives/news/bios-522号室", "/news/bios522"],
  ["/archives/news/看板デザイン-kulabel様", "/news/kulabel"],
  ["/payment", "/mypage"],
  ["/payment01", "/mypage"],
  ["/payment02", "/mypage"],
];

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(process.cwd()) },
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  redirects: async () => moved.map(([source, destination]) => ({ source: encodeURI(source), destination, permanent: true })),
};

export default nextConfig;
