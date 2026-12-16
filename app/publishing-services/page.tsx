import Link from "next/link";
import PageHero from "@/components/PageHero";
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/seo";

const description =
  "Explore NexiFire Publishing services for editing, ghostwriting, book production, cover design, audiobook creation, marketing, and distribution.";

const services = [
  ["book-publishing", "Book Publishing"],
  ["ghost-writing", "Ghost Writing"],
  ["book-marketing", "Book Marketing"],
  ["book-editing", "Book Editing"],
  ["book-cover-design", "Book Cover Design"],
  ["audio-book", "Audio Book"],
];

export const metadata = createPageMetadata({
  title: "Book Publishing Services",
  description,
  path: "/publishing-services",
});

export default function PublishingServicesPage() {
  return (
    <main>
      <PageStructuredData path="/publishing-services" />
      <PageHero title="Book Publishing Services" description={description} />
      <ul aria-label="Publishing services" className="mx-auto grid max-w-5xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {services.map(([slug, label]) => (
          <li key={slug}>
            <Link
              href={`/publishing-services/${slug}`}
              className="flex h-full items-center justify-between gap-3 rounded-2xl border border-[#eee2d9] bg-[#fdf7f4] p-5 text-base font-medium text-[#3b302b] transition hover:border-[#B24002] hover:text-[#B24002]"
            >
              {label} <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
