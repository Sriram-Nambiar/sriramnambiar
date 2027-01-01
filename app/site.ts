import type { Metadata } from "next";

export const siteUrl = "https://sriramnambiar.vercel.app";
export const github = "https://github.com/Sriram-Nambiar";
export const linkedin = "https://www.linkedin.com/in/sriram-s-nambiar/";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl + path;
  const images = [{
    url: `${siteUrl}/social.png`,
    width: 1200,
    height: 630,
    alt: "Sriram S Nambiar — Open Source Contributor & Software Developer",
  }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "en_IN", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
