import FAQs from "@/components/FAQs";
import { PageStructuredData } from "@/components/StructuredData";
import GetInTouchContact from "@/components/GetInTouchContact";
import OurBelieves from "@/components/OurBelieves";
import OurStory from "@/components/OurStory";
import PageHero from "@/components/PageHero";
import Portfolio from "@/components/Portfolio";
import PublishYourBook from "@/components/PublishYourBook";
import Testimonials from "@/components/Testimonials";
import WhoWeServe from "@/components/WhoWeServe";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Self Publishing Company USA | Who We Are",
  description:
    "Learn about NexiFire Publishing, a self publishing company in the USA helping authors with writing, editing, design, publishing, distribution, and book marketing.",
  path: "/who-we-are",
});

export default function WhoWeArePage() {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/who-we-are" />
      <PageHero
        eyebrow="Who We Are"
        title="WE BELIEVE EVERY AUTHOR DESERVES A CHANCE TO BE READ"
        description="NexiFire Publishing is a full-service USA self-publishing company helping aspiring and established authors create professionally published books through expert guidance, creative support, and comprehensive services while keeping their stories, rights, and creative decisions firmly in their hands."
        buttonLabel="Start Your Publishing Journey"
      />
      <OurStory />
      <OurBelieves />
      <Portfolio />
      <div className="h-10" />
      <PublishYourBook
        eyebrow=""
        title="YOUR PUBLISHING JOURNEY STARTS WITH A CONVERSATION"
        description={
          <div className="space-y-3">
            <p>
              Whether you're developing an idea, completing your manuscript, or preparing for your next release, NexiFire Publishing can help you identify the right publishing path.
            </p>
            <p>
              Tell us about your story. We'll help you understand your options and take the next step.
            </p>
          </div>
        }
        buttonLabel="Publish Your Book"
        buttonHref="/contact"
        backgroundImageSrc="/Frame 2147225865.webp"
        backgroundAlt="Person Reading Book"
      />
      <div className="h-10" />
      <WhoWeServe
        {...{
          badgeText: "",
          title: "Who We Serve",
          description:
            "We proudly work with authors across a wide range of genres and backgrounds, including:",
          genres: [
            "Fiction & Novels",
            "Nonfiction",
            "Business & Leadership",
            "Self-Help & Personal Development",
            "Memoirs & Autobiographies",
            "Children's Books",
            "Poetry & Creative Writing",
            "Educational Books",
            "Christian & Inspirational Literature",
          ],
          footnote: "",
        }}
      />
      <Testimonials
        badgeText="Author Stories"
        title="MEANINGFUL RELATIONSHIPS. MEMORABLE PUBLISHING JOURNEYS."
        description=""
        buttonLabel="Read All Author Reviews"
        buttonHref="#"
        testimonials={[
          {
            quote:
              "“What mattered most to me was finding a publishing team that would listen. NexiFire Publishing made me feel heard throughout the process. I never felt like my ideas were being overlooked, and I appreciated how collaborative the entire experience was.”",
            name: "Margaret Collins",
            role: "Memoir & Nonfiction Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“As a first-time author, I had plenty of questions and very little publishing experience. NexiFire Publishing guided me through every stage, answered my questions, and helped me feel much more confident about releasing my book.”",
            name: "Benjamin Walker",
            role: "Independent Fiction Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“I wanted to work with people who understood both the creative and professional aspects of publishing. NexiFire Publishing provided clear communication and kept me involved in important decisions, making the entire experience especially meaningful.”",
            name: "Olivia Hartwell",
            role: "Self-Help & Personal Development Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
            featured: true,
            showAvatar: true,
          },
        ]}
      />
      <FAQs
        badgeText=""
        title="Frequently Asked Questions"
        description="GET TO KNOW NEXIFIRE PUBLISHING"
        items={[
          {
            question: "01. What is NexiFire Publishing?",
            answer:
              "NexiFire Publishing is a full-service self-publishing company that supports authors through manuscript development, professional editing, cover design, formatting, audiobook production, publishing, distribution, and marketing. Our approach allows authors to retain creative independence while receiving professional publishing assistance.",
          },
          {
            question:
              "02. Is NexiFire Publishing a traditional publisher or a self-publishing company?",
            answer:
              "NexiFire operates through an assisted self-publishing model. Unlike traditional publishing arrangements that may involve manuscript selection and licensing agreements, our authors pay for selected professional services while retaining their agreed publishing rights and creative control.",
          },
          {
            question:
              "03. What makes NexiFire different from other self-publishing companies?",
            answer:
              "Our approach combines personalized editorial support, professional design, publishing coordination, and marketing assistance under one team. We focus on clear service agreements, transparent communication, and preserving each author's creative vision.",
          },
          {
            question: "04. Does NexiFire work with first-time authors?",
            answer:
              "Yes. We support first-time authors throughout the book publishing process, from developing their initial ideas to preparing their manuscripts for publication. Our team explains the available services and helps authors choose an appropriate publishing plan.",
          },
          {
            question:
              "05. Can NexiFire help me write a book if I haven't completed my manuscript?",
            answer:
              "Absolutely. Through our book ghostwriting services, we help authors develop ideas, organize their thoughts, create chapter outlines, and complete manuscripts while preserving their authentic voice.",
          },
          {
            question:
              "06. Does NexiFire Publishing offer complete book marketing support?",
            answer:
              "Yes. Our book marketing services can include Amazon advertising, social media marketing, author website development, promotional content, publicity outreach, and book launch planning according to your selected marketing package.",
          },
          {
            question: "07. How much does it cost to publish a book with NexiFire?",
            answer:
              "Publishing costs depend on manuscript length, genre, editorial requirements, book formats, and distribution goals. Our flexible publishing packages allow authors to choose the services they need through a personalized quotation.",
          },
          {
            question:
              "08. Will I retain my copyright and author royalties?",
            answer:
              "Yes. NexiFire Publishing's assisted publishing model allows authors to retain their copyright and agreed ownership rights. We charge for selected professional services and do not take an additional percentage of the royalties payable to authors under our service model.",
          },
          {
            question:
              "09. Where is NexiFire Publishing located?",
            answer:
              "NexiFire Publishing lists its business address at 1221 Brickell Avenue, Miami, Florida, and provides professional publishing assistance remotely to authors across the United States.",
          },
          {
            question: "10. How do I get started with NexiFire Publishing?",
            answer:
              "You can begin by contacting our publishing specialists and sharing information about your manuscript, book idea, and publishing objectives. We'll discuss your available options and recommend services based on your requirements.",
          },
        ]}
        sidebarTitle="LET'S GET TO KNOW YOUR STORY"
        sidebarDescription="Have questions about who we are, how we work, or what we can do for your book? Our publishing specialists are here to help."
        sidebarButtonLabel="Meet Your Publishing Team"
        sidebarButtonHref="/contact"
      />
      <GetInTouchContact
        backgroundClassName="bg-[#FDF7F4]"
        title="Ready to Publish Your Book?"
        description="Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs."
        buttonLable="Publish Your Book"
      />
    </section>
  );
}
