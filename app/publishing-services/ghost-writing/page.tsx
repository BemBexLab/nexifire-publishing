import FAQs from "@/components/FAQs";
import { PageStructuredData } from "@/components/StructuredData";
import FooterCTA from "@/components/Footer";
import GetInTouchContact from "@/components/GetInTouchContact";
import ImageDesc from "@/components/ImageDesc";
import Introduction from "@/components/Introduction";
import MosiacCards from "@/components/MosiacCards";
import OurProcess from "@/components/OurProcess";
import PageHero from "@/components/PageHero";
import PublishYourBook from "@/components/PublishYourBook";
import Testimonials from "@/components/Testimonials";
import WhatsIncluded from "@/components/WhatsIncluded";
import WhoWeServe from "@/components/WhoWeServe";
import WhyChoose from "@/components/WhyChoose";
import { defaultWhoWeServeData } from "@/data/whoWeServe";
import { createPageMetadata } from "@/lib/seo";
import React from "react";

export const metadata = createPageMetadata({
  title: "Book Ghostwriting Services USA | NexiFire Publishing",
  description:
    "Hire a ghostwriter with NexiFire Publishing. Our book ghostwriting services turn your ideas into a polished manuscript while preserving your voice and rights.",
  path: "/publishing-services/ghost-writing",
});

const page = () => {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/publishing-services/ghost-writing" />
      <PageHero
        eyebrow="Ghostwriting Services"
        title="Professional Ghostwriting Services in the USA"
        description={
          <>
            <span className="text-black font-semibold">
              Your story deserves a book that sounds like you.
            </span>
            <br />
            You have a story worth telling, even if you are not sure how to put it on paper. At NexiFire Publishing, our ghostwriting services help authors across the United States turn their ideas into a complete manuscript. Work with a professional ghostwriter who listens to your ideas, captures your voice, and keeps you involved from the first conversation to the final chapter.
          </>
        }
        buttonLabel="Get a Free Ghostwriting Consultation"
      />
      <div className="py-10"></div>
      <Introduction
        eyebrow="What is ghostwriting?"
        title="What Does Ghostwriting a Book Involve?"
        description={
          <div className="space-y-3">
            <p>
              Ghostwriting a book means working with a professional writer who develops your manuscript from your ideas, experiences, knowledge, and creative vision. At NexiFire Publishing, our professional ghostwriters work closely with you to develop your book's structure, language, tone, and narrative while ensuring your voice remains at the heart of the manuscript.
            </p>
            <p>
              Whether you want to share your life story, explain a business concept, or create a fictional world, our team helps transform your thoughts into a cohesive book. You do not need a finished draft to get started. Notes, recordings, an outline, or even a conversation can provide the starting point.
            </p>
            <p>
              When you hire a ghostwriter through NexiFire Publishing, we aim to match your project with a writer suited to its genre, tone, and purpose.
            </p>
          </div>
        }
        imageSrc="/image 67.webp"
      />
      <MosiacCards />
      <div className="bg-[#fffaf6] py-10 sm:py-16 md:py-20 lg:py-24">
        <OurProcess
          badgeText="How it works"
          layout="open-circle"
          title="From Your First Conversation to Your Finished Manuscript"
          description="Our six-step process keeps you involved, with clear milestones and opportunities to review the work."
          steps={[
            {
              number: "01",
              title: "Free discovery call",
              description:
                "Tell us about your idea, audience, goals, and any material you have already prepared.",
            },
            {
              number: "02",
              title: "Writer matching",
              description:
                "We identify a writer suited to your genre, preferred tone, and project requirements.",
            },
            {
              number: "03",
              title: "Outline and approval",
              description:
                "We develop a chapter-by-chapter outline so you can approve the direction before drafting begins.",
            },
            {
              number: "04",
              title: "Drafting in stages",
              description:
                "Your writer develops chapters in agreed batches, giving you opportunities to review and provide feedback.",
            },
            {
              number: "05",
              title: "Revisions and refinement",
              description:
                "We refine the manuscript using your feedback. Unlimited revisions during writing are subject to the agreed project scope and contract.",
            },
            {
              number: "06",
              title: "Final manuscript delivery",
              description:
                "Receive your completed manuscript and the agreed intellectual property transfer documentation, ready for the next stage of production.",
            },
          ]}
        />
      </div>
      <WhyChoose
        badgeText="Why Choose Us"
        title="Why Authors Trust NexiFire to Write Their Books"
        description=""
        reasons={[
          {
            title: "Your Voice, Authentically Captured",
            description:
              "Every author has a distinctive voice. Our professional ghostwriters take the time to understand your personality, perspectives, and storytelling style, creating a manuscript that feels genuinely yours from the opening chapter to the final page.",
          },
          {
            title: "Exceptional Writing, Accessible Pricing",
            description:
              "Bringing your book to life shouldn't mean exceeding your budget. Our affordable book ghostwriting services offer flexible pricing based on your project's scope, writing requirements, and creative goals, without compromising the quality of your manuscript.",
          },
          {
            title: "From Your First Idea to Your Published Book",
            description:
              "Writing is only the beginning. Our team also provides professional editing, cover design, formatting, audiobook production, and publishing assistance across Amazon, Apple Books, Barnes & Noble, and other eligible platforms.",
          },
          {
            title: "Complete Privacy and Creative Ownership",
            description:
              "Your ideas belong to you. Every project is protected by a confidentiality agreement, with copyright and intellectual property transferred according to your service agreement. You remain in control of your story and how it is shared.",
          },
        ]}
      />
      <div className="h-10" />
      <PublishYourBook
        eyebrow=""
        title="The World Hasn't Read Your Story Yet. Let's Change That."
        description="Whether you have years of memories, an unfinished manuscript, or an idea you can't stop thinking about, we'll help you turn it into a book worth sharing."
        backgroundImageSrc="/Frame 2147225867.webp"
        backgroundAlt="A girl reading a book"
        buttonLabel="Book Your Free Discovery Call"
        buttonHref="/contact"
      />
      <div className="h-10" />
      <WhatsIncluded
        badgeText="What's Included"
        title="More Than Written. Ready for Your Next Chapter."
        description="NexiFire Publishing's book ghostwriting services go beyond putting words on paper. Our team develops a polished, thoughtfully structured manuscript that reflects your creative vision and prepares your book for the next stage of editing, design, and publication."
        items={[
          { label: "Professionally Structured Manuscript" },
          { label: "Clean, Submission-Ready Formatting" },
          { label: "Full Copyright & Intellectual Property Transfer" },
          { label: "Manuscript Preparation for Print, eBook & Audiobook" },
          { label: "Publishing Support for Amazon KDP & IngramSpark" },
          { label: "Seamless Transition to Editing & Cover Design" },
        ]}
        imageSrc="/image 67.webp"
        imageAlt="Complete publishing solutions"
        iconSrc="/Mask group.webp"
      />
      <div className="bg-[#FDF7F4]">
        <WhoWeServe
          {...defaultWhoWeServeData}
          badgeText="Who We Serve"
          title="Every Author Has a Story Worth Telling"
          description="From personal experiences to imaginative worlds and industry expertise, our ghostwriting services help authors across diverse genres transform their ideas into compelling books."
          genres={[
            "Fiction & Novels",
            "Nonfiction",
            "Business & Entrepreneurship",
            "Self-Help",
            "Memoirs & Autobiographies",
            "Children’s Books",
            "Poetry",
            "Educational Books",
            "Christian & Inspirational Books",
            "Leadership & Personal Development",
          ]}
        />
      </div>
      <ImageDesc
        badgeText="What Makes a Ghostwritten Book Good"
        title="Great Writing Begins With Understanding Your Story"
        paragraphs={[
          "A well-written book does more than communicate ideas. It connects with readers, captures emotions, and leaves a lasting impression.",
          "At NexiFire Publishing, we believe that successful ghostwriting begins with understanding the author behind the story. When you hire a ghostwriter through our team, we focus on developing an authentic manuscript that reflects your personality, communicates your message, and connects with your intended audience.",
          <div className="space-y-3">
            <div>
              <h3 className="text-black font-semibold">Meaningful Conversations, Authentic Storytelling</h3>
              <p>Through personalized author interviews, we explore your experiences, ideas, and perspectives to ensure your personality is reflected naturally throughout the manuscript.</p>
            </div>
            <div>
              <h3 className="text-black font-semibold">A Strong Foundation Before the First Chapter</h3>
              <p>We develop a detailed book outline around your vision, giving every chapter a clear purpose, natural progression, and meaningful connection to your overall story.</p>
            </div>
            <div>
              <h3 className="text-black font-semibold">Writers Who Understand Your Genre</h3>
              <p>From memoir writing and fiction to business and inspirational books, we match your project with a writer who understands your genre, audience, and storytelling requirements.</p>
            </div>
            <div>
              <h3 className="text-black font-semibold">Collaboration That Brings Out Your Best</h3>
              <p>Your feedback shapes every stage of the writing process. Through collaborative revisions, we refine the language, tone, and structure until the manuscript reflects your creative vision.</p>
            </div>
          </div>,
        ]}
        imageSrc="/Rectangle 23834 (1).webp"
        imageAlt="A guy writing a book"
      />
      <FAQs
        badgeText="Frequently Asked Questions"
        title="Your Ghostwriting Questions, Answered"
        items={[
          {
            question: "1. What are book ghostwriting services?",
            answer:
              "Book ghostwriting services help authors turn their ideas, experiences, and expertise into professionally written manuscripts. At NexiFire Publishing, our ghostwriters collaborate with you throughout the outlining, writing, and revision process to develop a book that reflects your voice while protecting your agreed ownership rights.",
          },
          {
            question: "2. How much does a ghostwriter cost?",
            answer:
              "Pricing depends on word count, genre, research, interviews, and revision scope. NexiFire offers personalized quotes after reviewing your project. Ask for a written scope before comparing prices.",
          },
          {
            question: "3. Can I hire a ghostwriter if I only have an idea?",
            answer:
              "Absolutely. You can hire a ghostwriter through NexiFire Publishing even if you haven't written a single chapter. Our team works with your ideas, personal experiences, voice recordings, or rough notes to develop a structured outline and transform your concept into a complete manuscript.",
          },
          {
            question: "4. Do you offer ghostwriting services for first-time authors?",
            answer:
              "Yes. NexiFire Publishing offers professional ghostwriting services for first-time authors, providing personalized guidance throughout story development, outlining, manuscript writing, and revisions. Our collaborative approach keeps you involved throughout the writing journey.",
          },
          {
            question: "5. Will the book sound like me?",
            answer:
              "Yes. Preserving your authentic voice is a central part of our ghostwriting process. Our professional writers use personalized interviews, writing samples, and regular chapter reviews to develop a manuscript that reflects your personality, tone, and storytelling style.",
          },
          {
            question: "6. Do I get unlimited revisions?",
            answer:
              "We offer unlimited revisions during the writing phase within the agreed project scope. Changes outside that scope are discussed separately.",
          },
          {
            question: "7. Is ghostwriting legal and ethical?",
            answer:
              "Ghostwriting is an established collaborative writing arrangement for books. The parties should agree on rights, credit, confidentiality, and disclosure obligations. Academic or professional rules may restrict its use in some settings.",
          },
          {
            question: "8. Will anyone know I used a ghostwriter?",
            answer:
              "We use a signed non-disclosure agreement to protect your project. Disclosure is generally your decision, subject to any applicable rules and contractual obligations.",
          },
          {
            question: "9. Who owns the copyright to a ghostwritten book?",
            answer:
              "With NexiFire Publishing, authors retain the ownership and intellectual property rights established in their ghostwriting service agreement. Our role is to help develop and write your manuscript, while your story, creative vision, and agreed rights remain yours.",
          },
          {
            question: "10. What is the difference between a general ghostwriter and a genre specialist?",
            answer:
              "A genre specialist brings familiarity with the structure, tone, and audience expectations of a particular type of book. We aim to match your writer to your project’s needs.",
          },
          {
            question: "11. Can you publish my book after writing it?",
            answer:
              "Yes. NexiFire offers separate or bundled book publishing services, including editing, cover design, formatting, and distribution support for selected retailers.",
          },
          {
            question: "12. How do I choose a ghostwriting company or agency?",
            answer:
              "When choosing a ghostwriting agency, consider writing quality, genre expertise, confidentiality, communication, pricing, revision policies, and copyright arrangements. At NexiFire Publishing, we focus on personalized writer matching, collaborative manuscript development, transparent pricing, and contractual intellectual property protection to provide authors with a professional writing experience.",
          },
        ]}
        sidebarTitle="Still Have Questions?"
        sidebarDescription="Speak with our team about your book idea, writing requirements, and the right next step."
        sidebarButtonLabel="Contact Us"
        sidebarButtonHref="/contact"
      />
      <Testimonials
        badgeText="Author Stories"
        title="Their Ideas. Their Stories. Their Books."
        description=""
        buttonLabel="Read All Author Reviews"
        buttonHref="#"
        testimonials={[
          {
            quote:
              "“I carried my story with me for twenty years but never knew how to begin writing it. My ghostwriter made me feel comfortable sharing my experiences and helped me put those memories into words.”",
            name: "Margaret H.",
            role: "Memoir Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“I had the professional knowledge but not the time to write an entire book. The team listened to my ideas, organized my thoughts, and helped develop a manuscript that reflected my expertise.”",
            name: "David Reginald",
            role: "Business Consultant & Nonfiction Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“I wanted to turn my coaching framework into a book that I could share with clients. My ghostwriter understood my vision and captured my voice, making the writing experience feel genuinely collaborative.”",
            name: "Priya Anand",
            role: "Professional Coach & Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
            featured: true,
            showAvatar: true,
          },
        ]}
      />
      <GetInTouchContact
        title="Ready to Publish Your Book?"
        description={
          <>Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs.</>
        }
      />
      {/* <FooterCTA title="NEXIFIRE PUBLISHING" description="NexiFire Publishing is a trusted self-publishing company for authors ready to get their book into the world. We help authors publish ebooks, print books, and audiobooks with full-service support, ghostwriting, editing, formatting, cover design, and global distribution, all under one roof. As one of the best self-publishing companies for first-time authors, we handle the parts that usually trip people up, so you can focus on the book itself." /> */}
    </section>
  );
};

export default page;
