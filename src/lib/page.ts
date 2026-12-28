import type { Metadata } from "next";

/** Title, description, canonical and Open Graph for one inner page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "website", locale: "ja_JP" } };
}
