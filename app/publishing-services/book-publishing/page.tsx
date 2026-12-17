import FAQs from "@/components/FAQs";
import { PageStructuredData } from "@/components/StructuredData";
import FooterCTA from "@/components/Footer";
import GetInTouchContact from "@/components/GetInTouchContact";
import ImageDesc from "@/components/ImageDesc";
import Introduction from "@/components/Introduction";
import OurProcess from "@/components/OurProcess";
import PageHero from "@/components/PageHero";
import PricingPackages from "@/components/PricingPackages";
import PublishYourBook from "@/components/PublishYourBook";
import Testimonials from "@/components/Testimonials";
import WhatsIncluded from "@/components/WhatsIncluded";
import WhoWeServe from "@/components/WhoWeServe";
import WhyChoose from "@/components/WhyChoose";
import { defaultWhoWeServeData } from "@/data/whoWeServe";
import { createPageMetadata } from "@/lib/seo";
import React from "react";

export const metadata = createPageMetadata({
  title: "Book Publishing Services in USA | NexiFire Publishing",
  description:
    "Professional book publishing services for U.S. authors. Get expert editing, cover design, formatting, global distribution, and full ownership of your book.",
  path: "/publishing-services/book-publishing",
});

const page = () => {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/publishing-services/book-publishing" />
      <PageHero
        eyebrow="Nexfire Publishing"
        title={`Professional Book Publishing Services for Authors in the USA`}
        description={
          <>
            <span className="font-bold text-black">
              Your Story. Your Vision. Your Book, Published Professionally.
            </span>{" "}
            <br /> At NexiFire Publishing, we help aspiring and established authors turn their manuscripts into professionally published books while retaining creative control. <br /> Our full-service book publishing solutions include manuscript editing, cover design, book formatting, Amazon publishing, and global distribution. Whether it’s your first novel or your next book, we guide you every step of the way. <br /> You write the story. We bring it to the world.
          </>
        }
        buttonLabel="Get a Free Publishing Consultation"
      />
      <div className="py-10"></div>
      <Introduction
        eyebrow="What's Included"
        title="Complete Book Publishing Services, From Manuscript to Marketplace"
        description={
          <>
            <p className="my-5 text-base font-light leading-[1.45] sm:text-lg" style={{ color: "#333333" }}>
              Publishing a book should be an exciting milestone, not an overwhelming process. At NexiFire Publishing, our book publishing services bring together everything authors need to transform their manuscripts into professionally published books.
            </p>
            <p className="my-5 text-base font-light sm:text-lg leading-[1.45]" style={{ color: "#333333" }}>Writing, Editing & Design: From professional ghostwriting and developmental editing to proofreading, custom cover design, book formatting, and eBook conversion, we prepare your manuscript for digital and print publication. Our team also assists with ISBN assignment, barcode generation, and copyright registration based on your publishing requirements.</p>

            <p className="my-5 text-base font-light sm:text-lg leading-[1.45]" style={{ color: "#333333" }}>Publishing & Distribution: Our full-service book publishing solutions help authors reach readers through Amazon KDP, Apple Books, Kobo, Google Play Books, Barnes & Noble, and eligible library networks. With print-on-demand and global distribution, your book can be made available in eBook, paperback, and hardcover formats across multiple markets.</p>
            
            <p className="my-5 text-base font-light sm:text-lg leading-[1.45]" style={{ color: "#333333" }}>Marketing & Author Growth: Beyond publication, our book publishing and marketing solutions can include metadata optimization, Amazon A+ Content, social media marketing, promotional videos, and author website development to strengthen your book's discoverability.</p>
            
            <p className="my-5 text-base font-light sm:text-lg leading-[1.45]" style={{ color: "#333333" }}>From your first draft to your published book, one dedicated team supports your journey while respecting your creative vision and ownership.</p>
          </>
        }
        imageSrc="/0eee94f7-4643-4e46-8b95-cc9232497a79 1.webp"
      />
      <div className="bg-[#fffaf6] py-10 sm:py-16 md:py-20 lg:py-24">
        <OurProcess
          badgeText="How It Works"
          title="Publish Your Book in Four Simple Steps"
          description="We’ve designed our publishing process to make every stage clear, manageable, and collaborative."
          steps={[
            {
              number: "01",
              title: "Free Publishing Consultation",
              description:
                "Share your manuscript, book idea, and publishing goals. Our team reviews your requirements and recommends a plan that suits your vision and budget.",
            },
            {
              number: "02",
              title: "Editing, Writing & Cover Design",
              description:
                "We refine your manuscript through professional editing, proofreading, and creative cover design while preserving your unique authorial voice.",
            },
            {
              number: "03",
              title: "Book Formatting & Print Preparation",
              description:
                "Your manuscript is formatted for eBook, paperback, and hardcover editions, with quality checks before publication.",
            },
            {
              number: "04",
              title: "Publication & Global Distribution",
              description:
                "We assist with ISBN requirements, platform setup, book listings, and distribution to your selected online retailers.",
            },
          ]}
        />
      </div>

      <PricingPackages
        title="Flexible Book Publishing Packages for Every Author"
        description="Every book has its own story, and every author has different publishing needs. At NexiFire Publishing, we offer affordable book publishing services tailored to different manuscripts, genres, creative goals, and budgets. \n Whether you need help publishing a completed manuscript or professional support from the writing stage onward, our flexible publishing packages are designed to bring your vision to life. \n Get a personalized quote to find the package that best fits your needs."
        packages={[
          {
            name: "SILVER",
            description:
              "Ideal for authors who have finished writing their book and need the right professional support to polish, prepare, and publish it across leading book platforms.",
            included: [
              [
                "Author profile setup on major publishing platforms",
                "Book outline creation or revision",
                "Manuscript review and editorial feedback",
                "Professional line editing and proofreading",
                "Interior formatting and layout design",
                "Custom book cover design",
                "Publish on 40+ platforms (Amazon, B&N, Apple Books, Kobo, etc.)",
              ],
              [
                "Print-on-demand integration",
                "Professional author biography",
                "Book marketing consultation",
                "Access to the NexiFire Publishing author portal",
                "100% author copyright ownership",
                "ISBN assignment and barcode generation",
                "eBook, paperback, and hardcover preparation",
              ],
            ],
          },
          {
            name: "GOLD",
            description:
              "For authors looking for a more guided and comprehensive publishing experience. Gold offers added editorial, design, and publishing support, helping you refine your manuscript and bring your finished book to market in both digital and print formats.",
            included: [
              [
                "Amazon Author Central setup",
                "Book outline development or revision",
                "Comprehensive manuscript review",
                "Line-by-line editing and proofreading",
                "Professional interior formatting",
                "Custom book cover design",
                "Amazon Kindle and print publishing",
              ],
              [
                "Global print-on-demand setup",
                "Author biography writing",
                "Personalized marketing consultation",
                "Access to the NexiFire Publishing author portal",
                "100% ownership and copyright rights",
                "ISBN assignment and barcode generation",
                "eBook, paperback, and hardcover preparation",
              ],
            ],
          },
          {
            name: "PLATINUM",
            description:
              "For authors with a book idea, personal story, or unfinished manuscript who need help bringing it to life. Platinum takes you from your initial idea to a finished, published book, with professional ghostwriting, editing, design, and publishing support while keeping your voice and vision at the heart of the story.",
            included: [
              [
                "One-on-one author interviews and story development",
                "Customized book outline creation",
                "Manuscript review",
                "Complete professional ghostwriting in your voice",
                "Unlimited revisions during the writing phase",
                "Professional line editing and proofreading",
                "Interior formatting and layout design",
                "Custom book cover design",
              ],
              [
                "Amazon Kindle and print publishing",
                "Print-on-demand setup",
                "Professional author biography",
                "Marketing consultation sessions",
                "Access to the NexiFire Publishing author portal",
                "100% ownership and copyright rights",
                "ISBN assignment and barcode generation",
                "eBook, paperback, and hardcover preparation",
              ],
            ],
          },
        ]}
      />
      <WhyChoose
        badgeText="The NexiFire Difference"
        title="Why U.S. Authors Choose NexiFire Publishing"
        description="Choosing between different book publishing companies can be overwhelming, especially when you're publishing for the first time. At NexiFire Publishing, we make that decision easier by focusing on professional quality, transparent communication, and author independence."
        reasons={[
          {
            title: "100% Author Ownership & Royalties",
            description:
              "Your book, your rights, your earnings. Keep your copyright and all royalties paid by your chosen publishing platforms.",
          },
          {
            title: "Affordable Publishing, Professional Standards",
            description:
              "Professional publishing made accessible. Get quality services, clear pricing, and a plan built around your goals.",
          },
          {
            title: "One Dedicated Publishing Team",
            description:
              "One team, every step of the way. Writers, editors, and designers work together to bring your vision to life.",
          },
          {
            title: "Quality Checks Before Publication",
            description:
              "Every detail matters. We check your book’s formatting, layout, and file compatibility before it goes to publication.",
          },
          {
            title: "U.S. Market Knowledge, Global Opportunities",
            description:
              "Take your book beyond borders. Reach readers worldwide through leading online retailers and distribution channels.",
          },
        ]}
      />
      <PublishYourBook
        eyebrow="Book Publishing With NexiFire"
        backgroundAlt="A girl reading a book"
        backgroundImageSrc="/Frame 2147225866.webp"
        buttonLabel="Start Your Book Journey"
        description={
          <>
            <span className="block">
              Whether your manuscript is complete or just an idea, we're here to help take the next step. Share your book details and publishing goals, and receive a personalized recommendation within 24 hours.
            </span>
            <span className="mt-2 block">
              No pressure. Just professional guidance for your next step.
            </span>
          </>
        }
        title="Your Story Deserves to Be Read"
      />
      <ImageDesc
        badgeText="Why Authors Actually Choose Us"
        title="A Professional Publishing Company That Puts Authors First"
        paragraphs={[
          "Publishing your book should be an exciting milestone, not a complicated series of technical decisions. As a professional publishing company, NexiFire Publishing helps authors navigate manuscript preparation, formatting requirements, publishing platforms, ISBN options, and global distribution with confidence.",
          "Our team works closely with you to understand your manuscript, genre, audience, and publishing objectives before recommending the services you actually need.",
          "Unlike many traditional book publishing companies, NexiFire Publishing follows an assisted self-publishing approach that allows authors to retain creative control, copyright ownership, and publishing independence while receiving professional support throughout the process.",
          "For authors comparing affordable book publishing companies, we offer more than competitive pricing. Our approach focuses on editorial quality, transparent communication, flexible distribution options, and professional publishing standards.",
          "Our goal is simple: to help you publish a book that reflects your vision and meets professional publishing standards.",
        ]}
        imageSrc="/Rectangle 23834 (3).webp"
        imageAlt="Publishing team"
      />
      <div className="h-20" />
      <div className="bg-[#FDF7F4]">
        <WhoWeServe
          {...defaultWhoWeServeData}
          badgeText="Who We Serve"
          title="Authors We Support"
          description="At NexiFire Publishing, we proudly work with authors across a wide range of genres, including:"
          genres={[
            "Fiction",
            "Non-Fiction",
            "Business",
            "Self-Help",
            "Memoirs",
            "Children's Books",
            "Poetry",
            "Educational Books",
            "Inspirational Titles",
            "Leadership & Personal Development",
          ]}
        />
      </div>
      <WhatsIncluded
        badgeText=""
        title="Where Your Book Ends Up"
        description={
          <div className="space-y-3">
            <h3 className="font-semibold">
              Get Your Book Into the Hands of Readers Worldwide
            </h3>
            <p>
              Your book deserves to reach readers wherever they discover their next great read. NexiFire Publishing offers book distribution services across leading platforms, including Amazon Kindle, Apple Books, Kobo, Google Play Books, Barnes & Noble, and eligible library networks.
            </p>
            <p>
              Whether you want to publish on selected platforms or expand your reach internationally, our team simplifies the process. With professional digital publishing, global distribution, and print-on-demand options for paperback and hardcover editions, we help make your book accessible to a wider audience while maintaining your creative control and ownership.
            </p>
          </div>
        }
        // items={[
        //   { label: "Amazon Kindle (KDP)" },
        //   { label: "Apple Books" },
        //   { label: "Kobo / Rakuten" },
        //   { label: "Google Play Books" },
        //   { label: "Barnes & Noble Nook" },
        //   { label: "Scribd & Library Networks" },
        // ]}
        imageSrc="/439230f4-7c82-4411-9ce5-487944ae406f 1.webp"
        imageAlt="Complete publishing solutions"
        iconSrc="/Mask group.webp"
      />
      <FAQs
        badgeText="FAQs"
        title="Frequently Asked Questions"
        items={[
          {
            question: "1. How do I choose between book publishing companies?",
            answer:
              "When comparing book publishing companies, consider editorial quality, publishing costs, copyright ownership, royalty arrangements, distribution options, and transparency. NexiFire Publishing brings these essential elements together through personalized publishing solutions, professional production services, and clear ownership terms, helping authors make informed decisions throughout their publishing journey.",
          },
          {
            question: "2. What are the best book publishing companies for new authors?",
            answer:
              "The best book publishing companies for new authors provide professional editorial assistance, transparent pricing, flexible distribution options, and personalized guidance. At NexiFire Publishing, we help first-time authors navigate every stage of publication, from manuscript preparation and cover design to distribution and book launch support.",
          },
          {
            question: "3. How do I publish my book on Amazon?",
            answer:
              "To publish a book on Amazon, you need a Kindle Direct Publishing (KDP) account, a properly formatted manuscript, a book cover, and accurate listing information. NexiFire Publishing assists with file preparation, account setup, metadata, categories, keywords, and book submission according to Amazon’s publishing requirements.",
          },
          {
            question: "4. Do I need an ISBN and copyright registration for my book?",
            answer:
              "ISBN requirements depend on the publishing platform and book format. Amazon KDP generally requires an ISBN for standard paperback and hardcover editions, but not Kindle eBooks. Copyright registration is a separate process. Our team helps authors understand their options and assists with ISBN assignment and copyright registration where included.",
          },
          {
            question: "5. Will I retain the copyright and royalties from my book?",
            answer:
              "Yes. With NexiFire Publishing’s assisted self-publishing model, you retain ownership of your manuscript and copyright. You also receive the royalties payable under your selected retailer’s terms without an additional royalty deduction from NexiFire Publishing. Retailer fees, printing costs, taxes, and applicable platform charges may still apply.",
          },
          {
            question: "6. Can I publish an eBook, paperback, and hardcover at the same time?",
            answer:
              "Yes. Authors can prepare and publish multiple editions of the same book. Our team prepares separate digital and print files based on the technical requirements of each format and publishing platform.",
          },
          {
            question: "7. Can I publish my book on multiple platforms at once?",
            answer:
              "Yes. NexiFire Publishing supports multi-platform distribution through Amazon, Apple Books, Kobo, Google Play Books, Barnes & Noble, and other eligible distribution channels. Available options depend on your publishing package, distribution eligibility, and any exclusivity agreements you choose.",
          },
          {
            question: "8. Are there affordable publishing options for first-time authors?",
            answer:
              "Yes. NexiFire Publishing offers affordable book publishing services tailored to your manuscript, budget, and publishing goals. Our flexible packages allow first-time authors to receive professional editing, cover design, formatting, and distribution support based on their individual requirements.",
          },
          {
            question: "9. How is self-publishing different from traditional publishing?",
            answer:
              "Traditional book publishing companies typically select manuscripts for publication and may operate under contractual arrangements involving publishing rights. NexiFire Publishing offers an assisted self-publishing model that allows authors to receive professional publishing support while retaining ownership, creative control, and greater independence over their publishing decisions.",
          },
          {
            question: "10. Can I work with NexiFire if I’m looking for a book publisher near me?",
            answer:
              "Yes. NexiFire Publishing works with authors remotely across the United States. Consultations, manuscript submissions, editorial reviews, and publishing coordination can be completed online, allowing authors to receive professional assistance regardless of their location.",
          },
        ]}
        sidebarTitle="Still Have Questions About Publishing Your Book?"
        sidebarDescription="Talk to our publishing specialists about your manuscript, publishing options, distribution, and pricing. We're here to help you choose the right path."
        sidebarButtonLabel="Contact Us"
        sidebarButtonHref="/contact"
      />
      <Testimonials
        badgeText="Author Stories"
        title="What Authors Say"
        description=""
        buttonLabel="View All Review"
        buttonHref="#"
        testimonials={[
          {
            quote:
              "“NexiFire Publishing made my journey from manuscript to published book incredibly smooth. Their team handled the editing, cover design, formatting, and publication with professionalism. I felt supported throughout the entire process.”",
            name: "Michael Bennett",
            role: "Nonfiction Author & Business Consultant",
            avatarSrc:
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“As a first-time author, I had no idea where to begin. The team guided me through every stage, explained my publishing options, and helped bring my vision to life. Seeing my book finally published was an unforgettable experience.”",
            name: "Sarah Mitchell",
            role: "Fiction Writer & First-Time Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“I was impressed by the quality of my book’s cover and interior formatting. NexiFire Publishing helped me publish in both print and digital formats across multiple platforms. The entire experience was straightforward and professional.”",
            name: "Rebecca Collins",
            role: "Children’s Book Author & Educator",
            avatarSrc:
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
            featured: true,
            showAvatar: true,
          },
        ]}
      />
      <GetInTouchContact
        title="Ready to Publish Your Book?"
        description="Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs."
      />
      {/* <FooterCTA title="NEXIFIRE PUBLISHING" description="NexiFire Publishing is a trusted self-publishing company for authors ready to get their book into the world. We help authors publish ebooks, print books, and audiobooks with full-service support, ghostwriting, editing, formatting, cover design, and global distribution, all under one roof. As one of the best self-publishing companies for first-time authors, we handle the parts that usually trip people up, so you can focus on the book itself." /> */}
    </section>
  );
};

export default page;
