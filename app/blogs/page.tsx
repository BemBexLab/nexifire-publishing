import BlogGrid from "@/components/BlogGrid";
import { PageStructuredData } from "@/components/StructuredData";
import PageHero from "@/components/PageHero";
import PublishYourBook from "@/components/PublishYourBook";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Publishing Insights for Authors",
  description:
    "Explore NexiFire Publishing insights, writing advice, marketing strategies, and practical guidance for authors at every stage of publishing.",
  path: "/blogs",
});

export default function BlogsPage() {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/blogs" />
      <PageHero
        eyebrow="BLOG"
        title="NexiFire Publishing Blog"
        description={
          <div className="space-y-3">
            <p className="font-semibold uppercase">
              INSIGHTS THAT HELP AUTHORS WRITE, PUBLISH, AND GROW
            </p>
            <p>
              Every successful publishing journey begins with knowledge. Explore writing advice, editorial insights, self-publishing resources, marketing strategies, and industry guidance from NexiFire Publishing, helping authors make informed decisions throughout every stage of their publishing journey.
            </p>
          </div>
        }
        buttonLabel="Explore Author Resources"
        buttonHref="#blog-resources"
      />
      <BlogGrid />
      <PublishYourBook
        eyebrow="Publish With NexiFire"
        title="TURN WHAT YOU KNOW INTO THE BOOK YOU'VE ALWAYS WANTED TO WRITE"
        description="Reading about publishing is a great first step, but taking action brings your story closer to readers. NexiFire Publishing offers manuscript development, editing, cover design, publishing, and promotion expertise."
        buttonLabel="Start Your Publishing Journey"
        buttonHref="/contact"
      />
      <div className="h-20" />
    </section>
  );
}
