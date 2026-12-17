import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { PageStructuredData } from "@/components/StructuredData";
import FAQs from "@/components/FAQs";
import GetInTouchContact from "@/components/GetInTouchContact";
import ImageDesc from "@/components/ImageDesc";
import Introduction from "@/components/Introduction";
import OurProcess from "@/components/OurProcess";
import PageHero from "@/components/PageHero";
import PublishYourBook from "@/components/PublishYourBook";
import Testimonials from "@/components/Testimonials";
import WhatsIncluded from "@/components/WhatsIncluded";
import WhoWeServe from "@/components/WhoWeServe";
import WhyChoose from "@/components/WhyChoose";
import { defaultWhoWeServeData } from "@/data/whoWeServe";
import Footer from "@/components/Footer";
import { createPageMetadata, serviceSeo } from "@/lib/seo";

import { publishingServicePageData, publishingServiceSlugs } from "./data";

export function generateStaticParams() {
  return publishingServiceSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageData = publishingServicePageData[slug];
  const seo = serviceSeo[slug as keyof typeof serviceSeo];

  return createPageMetadata({
    title: seo?.title ?? pageData?.hero.title ?? "Publishing Services",
    description:
      seo?.description ??
      "Professional book publishing services from NexiFire Publishing for authors in the USA.",
    path: `/publishing-services/${slug}`,
    noIndex: !pageData,
  });
}

export default async function PublishingServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pageData = publishingServicePageData[slug];

  if (!pageData) {
    notFound();
  }

  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path={`/publishing-services/${slug}`} />
      <PageHero {...pageData.hero} />
      <div className="py-10"></div>
      <Introduction {...pageData.introduction} />
      <div className="bg-[#fffaf6] py-10 sm:py-16 md:py-20 lg:py-24">
        <OurProcess {...pageData.process} />
      </div>
      <WhyChoose {...pageData.whyChoose} />
      <PublishYourBook {...pageData.publishBanner} />
      <ImageDesc {...pageData.imageDesc} />
      <div className="h-20" />
      <div className="bg-[#FDF7F4]">
        <WhoWeServe {...(pageData.whoWeServe ?? defaultWhoWeServeData)} />
      </div>
      <WhatsIncluded {...pageData.whatsIncluded} />
      <FAQs {...pageData.faqs} />
      <Testimonials {...pageData.testimonials} />
      <GetInTouchContact {...pageData.contact} />
      {/* <Footer {...pageData.footer} /> */}
    </section>
  );
}
