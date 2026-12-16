import PageHero from "@/components/PageHero";
import { PageStructuredData } from "@/components/StructuredData";
import PricingPackages from "@/components/PricingPackages";
import { createPageMetadata } from "@/lib/seo";
import React from "react";

export const metadata = createPageMetadata({
  title: "Book Publishing Packages & Pricing | NexiFire Publishing",
  description:
    "Explore affordable book publishing packages for authors, including writing, editing, formatting, publishing, and marketing services.",
  path: "/pricing-packages",
});

const page = () => {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/pricing-packages" />
      <PageHero
        eyebrow="PRICING & PACKAGES"
        title="YOUR BOOK. YOUR GOALS. YOUR PUBLISHING PACKAGE."
        description="Professional publishing should be accessible, transparent, and built around what your book actually needs. Explore NexiFire Publishing's flexible self-publishing packages, designed to support authors at every stage of their publishing journey."
        buttonLabel="Get My Personalized Quote"
      />
      <PricingPackages
        eyebrow="Flexible Publishing Solutions"
        title="FIND THE RIGHT PUBLISHING PLAN FOR YOUR STORY"
        description={
          <div className="space-y-3">
            <p>
              No two manuscripts are alike, and neither are their publishing needs. At NexiFire Publishing, our book publishing packages are tailored to your manuscript’s stage, genre, preferred formats, distribution goals, and budget.
            </p>
            <p>
              Whether you need publishing assistance, international distribution, or complete support transforming ideas into a finished book, we offer suitable solutions. Pricing depends on manuscript length, complexity, and selected services.
            </p>
            <p>Request a personalized quote today.</p>
          </div>
        }
        packages={[
          {
            name: "SILVER",
            description:
              "Ideal for authors with a completed manuscript who need professional editorial, design, and publishing assistance to introduce their books to readers through Amazon.",
            included: [
              [
                "Amazon Author Central setup",
                "Book outline creation or revision",
                "Professional manuscript review",
                "Line-by-line editing & proofreading",
                "Interior formatting & layout",
                "Custom book cover design",
                "Amazon Kindle publishing",
                "Paperback & hardcover publishing",
              ],
              [
                "Print-on-Demand setup",
                "Professional author bio creation",
                "Publishing & marketing consultation",
                "Access to the NexiFire Author Portal",
                "100% copyright ownership",
                "100% author rights",
                "ISBN & barcode assistance",
                "eBook, Paperback & Hardcover formats",
              ],
            ],
          },
          {
            name: "GOLD",
            description:
              "Designed for authors seeking broader market exposure, comprehensive manuscript preparation, and global book distribution across multiple publishing channels.",
            included: [
              [
                "Author profile setup across major publishing platforms",
                "Book outline creation or revision",
                "Comprehensive manuscript review & editorial feedback",
                "Professional line editing & proofreading",
                "Interior formatting & layout design",
                "Custom-designed book cover",
                "Publishing across 40+ platforms",
                "Distribution through Amazon, Barnes & Noble, Apple Books, Kobo, and other major platforms",
              ],
              [
                "Global Print-on-Demand setup",
                "Professional author bio writing",
                "Personalized publishing & marketing consultation",
                "Access to the NexiFire Author Portal",
                "100% ownership of your work",
                "100% copyright rights",
                "ISBN & barcode assistance",
                "eBook, Paperback & Hardcover formats",
              ],
            ],
          },
          {
            name: "PLATINUM",
            description:
              "Created for authors with a story, personal experiences, professional knowledge, or an unfinished manuscript who need comprehensive ghostwriting and publishing services to turn their vision into a professionally published book.",
            included: [
              [
                "One-on-one author interviews",
                "Story development & concept planning",
                "Custom book outline development",
                "Comprehensive manuscript review",
                "Professional ghostwriting in your voice",
                "Collaborative manuscript development",
                "Revisions throughout the writing process",
                "Professional line editing & proofreading",
                "Interior formatting & layout design",
                "Custom book cover design",
              ],
              [
                "Amazon Kindle publishing",
                "Paperback & hardcover publishing",
                "Print-on-Demand setup",
                "Professional author bio writing",
                "Publishing & marketing consultation",
                "Access to the NexiFire Author Portal",
                "100% ownership of your manuscript",
                "100% copyright rights",
                "ISBN & barcode assistance",
              ],
            ],
          },
        ]}
      />
    </section>
  );
};

export default page;
