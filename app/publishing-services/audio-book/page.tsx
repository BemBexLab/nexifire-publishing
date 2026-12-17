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
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata, serviceSeo } from "@/lib/seo";

import { publishingServicePageData } from "../[slug]/data";

const pageData = publishingServicePageData["audio-book"];

export const metadata = createPageMetadata({
  ...serviceSeo["audio-book"],
  path: "/publishing-services/audio-book",
});

export default function AudioBookPage() {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/publishing-services/audio-book" />
      <PageHero {...pageData.hero} />
      <div className="py-10"></div>
      <Introduction {...pageData.introduction} />
      <div className="bg-[#fffaf6] py-10 sm:py-16 md:py-20 lg:py-24">
        <OurProcess {...pageData.process} />
      </div>
      <WhyChoose {...pageData.whyChoose} />
      <ImageDesc {...pageData.imageDesc} />
      <div className="pt-8 sm:pt-12">
        <PublishYourBook {...pageData.publishBanner} />
      </div>
      {pageData.audioBookSections?.productionDistribution}
      <div className="bg-[#FDF7F4]">
        <WhoWeServe {...pageData.whoWeServe} />
      </div>
      {pageData.audioBookSections?.globalDistribution}
      <WhatsIncluded {...pageData.whatsIncluded} />
      {pageData.audioBookSections?.nationwideServices}
      <FAQs {...pageData.faqs} />
      <Testimonials {...pageData.testimonials} />
      <GetInTouchContact {...pageData.contact} />
    </section>
  );
}
