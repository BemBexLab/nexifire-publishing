import GetInTouchContactV2 from "@/components/GetInTouchContactV2";
import PageHero from "@/components/PageHero";
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/seo";
import React from "react";

export const metadata = createPageMetadata({
  title: "Contact NexiFire Publishing | Author Support",
  description:
    "Get in touch with NexiFire Publishing for questions about book writing, editing, publishing, design, marketing, and author support services.",
  path: "/contact",
});

const page = () => {
  return (
    <section className="overflow-hidden">
      <PageStructuredData path="/contact" />
      <PageHero
        eyebrow="Contact us"
        title={`Let's Talk About Your Book`}
        description={
          <div className="">
            <p className="font-semibold">Whether you have a finished manuscript, a half-written draft, or just an idea you haven't figured out how to start, we're here to help you take the next step.</p>
            <p className="">At NexiFire Publishing, we work with authors across the entire USA, from that very first conversation all the way through to a published, distributed book. There's no wrong stage to reach out; tell us where you are, and we'll tell you honestly what happens next.</p>
          </div>
        }
      />
      <GetInTouchContactV2 />
    </section>
  );
};

export default page;
