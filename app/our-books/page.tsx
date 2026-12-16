import BooksGrid from "@/components/BooksGrid";
import FAQs from "@/components/FAQs";
import GetInTouchContact from "@/components/GetInTouchContact";
import ImageDesc from "@/components/ImageDesc";
import PageHero from "@/components/PageHero";
import PublishYourBook from "@/components/PublishYourBook";
import Testimonials from "@/components/Testimonials";
import { PageStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Published Books & Author Portfolio | NexiFire Publishing",
  description:
    "Explore books published with NexiFire Publishing across fiction, nonfiction, memoirs, children's literature, and more. Discover what our publishing team can do for you.",
  path: "/our-books",
});

export default function OurBooksPage() {
  return (
    <section className="overflow-hidden bg-white">
      <PageStructuredData path="/our-books" />
      <PageHero
        eyebrow="Our Books"
        title="REAL AUTHORS. UNIQUE STORIES. PROFESSIONALLY PUBLISHED BOOKS."
        description="Every book begins with an idea, but bringing it to readers takes creativity, dedication, and the right publishing support. Explore the diverse collection of books developed through NexiFire Publishing's professional book publishing services, showcasing our work across different genres, formats, and author journeys."
        buttonLabel="Publish Your Book"
        buttonHref="/contact"
      />
      <BooksGrid />
      <ImageDesc
        badgeText=""
        title="BRINGING GREAT STORIES TO LIFE THROUGH PROFESSIONAL PUBLISHING"
        paragraphs={[
          "Writing a great book is an achievement in itself, but giving it the professional presentation and visibility it deserves requires the right publishing expertise. From the quality of its editing to the appeal of its cover, every detail shapes how readers discover and experience your work.",
          "At NexiFire Publishing, our professional book publishing services are designed to support authors at every stage of their journey. Whether you're publishing your first manuscript or expanding your existing collection, our flexible self-publishing packages bring editorial expertise, creative design, and publishing support together under one roof. We help you make informed decisions about your book's production, pricing, formats, and distribution while keeping your creative vision at the center of the process.",
          "Our team handles everything from manuscript editing, interior formatting, and custom cover design to eBook conversion, paperback and hardcover production, audiobook development, and global book distribution. We help make your book available through selected platforms, including Amazon, Barnes & Noble, Apple Books, Kobo, and Google Play Books.",
          "Most importantly, your book remains yours. With NexiFire Publishing, you retain your copyright, creative independence, and 100% of the author royalties payable through your selected publishing platforms, without any additional royalty commission from us.",
        ]}
        imageSrc="/image 66.webp"
        imageAlt="Complete publishing solutions"
      />
      <div className="pt-8 sm:pt-12">
        <PublishYourBook
          eyebrow=""
          title="YOUR STORY COULD BE THE NEXT ONE ON OUR BOOKSHELF"
          description="Every published author was once someone with an idea. Whether your manuscript is complete or your first chapter is still taking shape, NexiFire Publishing is here to help you move forward with confidence."
          backgroundImageSrc="/Frame 2147225872.webp"
          backgroundAlt="Book Reading"
          buttonLabel="Start Your Publishing Journey"
        />
      </div>
      <FAQs
        badgeText=""
        title="Frequently Asked Questions"
        items={[
          {
            question: "01. What types of books has NexiFire Publishing worked on?",
            answer:
              "Our publishing portfolio spans fiction, nonfiction, memoirs, biographies, business books, children's literature, self-help, poetry, educational books, and faith-based titles. Each project receives personalized support based on its genre and publishing requirements.",
          },
          {
            question: "02. Can I see examples of NexiFire's previously published books?",
            answer:
              "Yes. Our Books page showcases selected titles from our publishing portfolio. These examples help prospective authors explore different cover styles, genres, and publishing formats before beginning their own projects.",
          },
          {
            question:
              "03. Do NexiFire's publishing packages include ISBN and global distribution?",
            answer:
              "Our book publishing packages offer ISBN assistance and distribution options based on the selected package and publishing formats. We explain the available platforms and service inclusions before beginning your project.",
          },
          {
            question: "04. Will my book retain my name, copyright, and royalties?",
            answer:
              "Yes. You retain your agreed ownership rights and creative control. NexiFire Publishing charges for its professional services rather than taking an additional share of your author royalties.",
          },
          {
            question: "05. Can my book be featured in the NexiFire publishing portfolio?",
            answer:
              "Authors can discuss portfolio inclusion with our publishing team. Featured titles are selected based on project completion, portfolio suitability, and the author's permission.",
          },
        ]}
        sidebarTitle="HAVE A STORY YOU'RE READY TO SHARE?"
        sidebarDescription="Speak with our publishing specialists about your manuscript, available publishing options, and how we can help bring your book to life."
        sidebarButtonLabel="Contact Us"
        sidebarButtonHref="/contact"
      />
      <Testimonials
        badgeText="Author Stories"
        title="EVERY PUBLISHED BOOK BEGINS WITH AN AUTHOR'S DREAM"
        description="Behind every title is a writer with a unique story, vision, and publishing journey. Discover the experiences of authors who have taken the next step toward publication."
        buttonLabel="View All Author Reviews"
        buttonHref="#"
        testimonials={[
          {
            quote:
              "“I had spent years working on my novel, and seeing it finally come together as a professionally designed book was incredibly rewarding. I appreciated being involved in the creative decisions throughout the process.”",
            name: "Natalie Crawford",
            role: "Fiction Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“My memoir was something I had wanted to publish for a long time. Having guidance with the editorial and publishing process at NexiFire made what once seemed overwhelming feel manageable.”",
            name: "Robert Ellington",
            role: "Memoir Author",
            avatarSrc:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "“I wanted my book to reflect the same professionalism as my business. From the interior layout to the finished cover, every detail mattered to me.”",
            name: "Andrew Mitchell",
            role: "Business & Leadership Author",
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
        buttonLable="Publish Your Book"
      />
    </section>
  );
}
