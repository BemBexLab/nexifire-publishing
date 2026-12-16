import GetInTouchContactV2 from "@/components/GetInTouchContactV2";
import PageHero from "@/components/PageHero";
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact NexiFire Publishing | Author Support",
  description:
    "Get in touch with NexiFire Publishing for questions about book writing, editing, publishing, design, marketing, and author support services.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="overflow-hidden">
      <PageStructuredData path="/contact" />
      <PageHero
        eyebrow="Contact Us"
        title="EVERY GREAT BOOK STARTS WITH A CONVERSATION"
        description={
          <div className="space-y-3">
            <p>
              Have a story you've always wanted to tell? A manuscript ready for publication? Or a published book that deserves greater visibility?
            </p>
            <p>
              At NexiFire Publishing, our team is here to help you explore your options, understand the book publishing process, and take the next step with confidence. Wherever you are in your author journey, we'd love to hear from you.
            </p>
          </div>
        }
      />
      <GetInTouchContactV2
        badgeText="Get in Touch"
        title="LET'S TALK ABOUT YOUR BOOK AND WHAT COMES NEXT"
        description="You don't need everything figured out before contacting us. Whether you need editing, cover design, publishing, audiobook production, or marketing support, our specialists can guide you. Share your project, goals, and needs, and we'll recommend the right services for your book."
        socialMediaTitle="Connect With NexiFire Publishing"
      />
    </section>
  );
}
