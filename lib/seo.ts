import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = (
  configuredSiteUrl || "https://www.nexifirepublishing.com"
).replace(/\/$/, "");

export const defaultOgImage = "/image 67.png";

export const siteName = "NexiFire Publishing";

const siteTitleSuffixPattern = new RegExp(
  `(?:\\s*\\|\\s*${siteName})+\\s*$`,
  "i",
);

export const defaultDescription =
  "NexiFire is a self-publishing company in the USA offering book publishing services for authors and first-time writers, from editing and design to publishing and distribution.";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  // The root layout appends this suffix with its title template.
  const pageTitle = title.replace(siteTitleSuffixPattern, "").trim();

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName,
      locale: "en_US",
      images: [
        {
          url: image,
          width: 920,
          height: 620,
          alt: `${siteName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  };
}

export const serviceSeo = {
  "book-editing": {
    title: "Book Editing Services USA | NexiFire Publishing",
    description:
      "Refine your manuscript with NexiFire’s professional book editing services, including developmental editing, copy editing, and proofreading for U.S. authors.",
  },
  "audio-book": {
    title: "Audiobook Production Services USA | NexiFire Publishing",
    description:
      "Turn your book into an audiobook with NexiFire Publishing. Get professional narration, audio editing, mastering, and distribution support across the USA.",
  },
  "book-marketing": {
    title: "Book Promotion Services for Authors | NexiFire Publishing",
    description:
      "NexiFire is a book marketing company offering Amazon ads, social media, publicity and book launch support for authors in the USA.",
  },
  "book-cover-design": {
    title: "Book Cover Design Services in USA | NexiFire Publishing",
    description:
      "Professional book cover design services for authors in the USA. Get custom ebook, paperback, hardcover, and KDP-ready covers from NexiFire Publishing.",
  },
} as const;
