import BooksSection from "@/components/BookSection";
import HomeHero from "@/components/HomeHero";
import OurBookGenre from "@/components/OurBookGenre";
import HomeServices from "@/components/HomeServices";
import WhoWeAre from "@/components/WhoWeAre";
import OurProcess from "@/components/OurProcess";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import FAQs from "@/components/FAQs";
import PublishYourBook from "@/components/PublishYourBook";
import LatestBlogs from "@/components/LatestBlogs";
import GetInTouchContact from "@/components/GetInTouchContact";
import FooterCTA from "@/components/Footer";
import { PageStructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Self Publishing Services in USA | NexiFire Publishing",
  },
  description:
    "Publish your book with NexiFire Publishing. Get professional self publishing services, editing, cover design, global distribution, and retain your rights and royalties.",
};

export default function Home() {
  return (
    <section className="bg-white overflow-x-clip">
      <PageStructuredData path="/" />
      <HomeHero />
      <BooksSection />
      <HomeServices />
      <OurBookGenre
        badgeText=""
        title="Every Genre. Every Format. Every Author Has a Story."
        genres={[
          {
            title: "Fiction & Novels",
            icon: "/Rectangle 23818.webp",
          },
          {
            title: "Nonfiction & Educational Books",
            icon: "/Rectangle 23818 (1).webp",
          },
          {
            title: "Memoirs & Autobiographies",
            icon: "/Rectangle 23818 (2).webp",
          },
          {
            title: "Self-Help & Personal Development",
            icon: "/Rectangle 23818 (3).webp",
          },
          {
            title: "Business & Leadership",
            icon: "/Rectangle 23818 (4).webp",
          },
          {
            title: "Children's Books & Illustrated Titles",
            icon: "/Rectangle 23818 (5).webp",
          },
          {
            title: "Christian & Inspirational Books",
            icon: "/Rectangle 23818 (1).webp",
          },
          {
            title: "Poetry & Creative Writing",
            icon: "/Rectangle 23818 (1).webp",
          },
        ]}
      />
      <WhoWeAre />
      <div className="bg-[#fffaf6] pt-6 pb-10 sm:pt-10 sm:pb-16 md:pt-12 md:pb-20 lg:pt-6 lg:pb-24">
        <OurProcess
          badgeText="How It Works"
          title="How Our Self-Publishing Process Works"
          description=""
          steps={[
            {
              number: "01",
              title: "Free Manuscript Consultation",
              description:
                "Share your manuscript, book idea, and publishing goals. We'll help you understand your options and recommend a suitable publishing plan.",
            },
            {
              number: "02",
              title: "Editing, Proofreading & Formatting",
              description:
                "Our editors refine your manuscript, while our formatting specialists prepare it for your selected digital and print editions.",
            },
            {
              number: "03",
              title: "Illustration & Cover Design",
              description:
                "Our creative team develops custom cover concepts and illustrations around your genre, audience, and creative preferences.",
            },
            {
              number: "04",
              title: "Book Production: Print, eBook & Audiobook",
              description:
                "We prepare the necessary production files for paperback, hardcover, eBook, and audiobook formats according to your chosen services.",
            },
            {
              number: "05",
              title: "Translation for Global Reach",
              description:
                "Expand your potential readership through professional translation into additional languages based on your publishing objectives.",
            },
            {
              number: "06",
              title: "ISBN, Copyright & Legal Setup Assistance",
              description:
                "We assist with ISBN requirements, barcode preparation, and copyright registration based on your selected publishing package.",
            },
            {
              number: "07",
              title: "Digital Distribution & Launch",
              description:
                "We prepare your book listings and coordinate publication across your chosen online retailers and eligible distribution channels.",
            },
            {
              number: "08",
              title: "Book Signings, Placement & Exhibitions",
              description:
                "Explore opportunities to introduce your book to readers through literary events, bookstore outreach, and promotional appearances.",
            },
            {
              number: "09",
              title: "Marketing & Author Platform",
              description:
                "Build your author presence through self publishing marketing, website development, advertising, and promotional content designed around your readership.",
            },
          ]}
        />
      </div>
      {/* <Portfolio /> */}
      <div className="h-10"></div>
      <Testimonials
        layout="layered"
        badgeText="Author Stories"
        title="Real Stories. Meaningful Experiences."
        description=""
        buttonLabel="View All Review"
        buttonHref="#"
        testimonials={[
          {
            quote:
              "As a first-time author, I had no idea where to begin. The NexiFire Publishing team walked me through everything, from editing my manuscript to publishing my book on multiple platforms. Knowing that I could keep my rights and royalties made the decision much easier.",
              role: "First-Time Author | Self-Publishing",
            name: "Alissa Martin",
            avatarSrc:
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "I had years of memories written down but struggled to turn them into a proper book. The team understood what I wanted to say and helped me organize my story without losing my personal voice. The entire experience felt genuinely collaborative.",
            name: "James Brooks",
            role: "Memoir Author | Ghostwriting & Editing",
            avatarSrc:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
            featured: false,
            showAvatar: true,
          },
          {
            quote:
              "I wanted a cover that captured the feeling of my novel rather than just looking attractive. NexiFire's designers understood my vision, listened to my feedback, and developed a cover that truly represented my story.",
              role: "Fiction Author | Book Cover Design",
            name: "Claire Parker",
            avatarSrc:
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
            featured: true,
            showAvatar: true,
          },
        ]}
      />
      <div className="h-10"></div>
      <FAQs
        badgeText="FAQs"
        title="Frequently Asked Questions"
        items={[
          {
            question: "What is the best self publishing company for first-time authors?",
            answer:
              "The best self-publishing companies for first-time authors offer professional editing, cover design, formatting, distribution, transparent pricing, and clear ownership terms. NexiFire Publishing brings these services together, providing personalized guidance throughout the publishing process so new authors don't have to navigate publication alone.",
          },
          {
            question:
              "How do I self-publish a book with a company instead of doing it alone?",
            answer:
              "Working with a self publishing company gives you access to professional editors, designers, and publishing specialists. At NexiFire Publishing, we handle the technical and creative requirements of publication while keeping you involved in the important decisions about your book.",
          },
          {
            question:
              "Is there a self publishing company near me, or do I have to work in person?",
            answer:
              "You don't need to visit a publishing office to publish your book. NexiFire Publishing provides professional self publishing services remotely to authors across the USA. Consultations, manuscript reviews, design approvals, and publishing coordination can all be completed online.",
          },
          {
            question: "Do you offer an Amazon self publishing package?",
            answer:
              "Yes. Our Amazon self publishing package can include manuscript formatting, cover design, Kindle Direct Publishing account assistance, metadata preparation, keyword selection, category research, and book submission. We prepare your book for its selected formats according to Amazon KDP requirements.",
          },
          {
            question:
              "What is included in a self publishing package with editing and cover design?",
            answer:
              "Yes. We prepare your manuscript, cover, and metadata specifically to Amazon KDP's requirements, and build out Amazon A+ Content to improve how your book displays and converts in Amazon search and product pages.",
          },
          {
            question:
              "What is included in a self publishing package with editing and cover design?",
            answer:
              "Our self publishing packages can include manuscript evaluation, editing, proofreading, custom cover design, interior formatting, ISBN assistance, print-on-demand setup, and book distribution. The exact inclusions depend on your manuscript, preferred formats, and publishing goals.",
          },
          {
            question:
              "Do self-publishing companies offer book marketing and publicity services?",
            answer:
              "Yes. NexiFire Publishing offers self publishing marketing services, including social media management, Amazon advertising, book trailers, author website development, and promotional content. We help authors develop marketing strategies that extend beyond simply making their books available online.",
          },
          {
            question:
              "How much does it cost to self-publish a book with a company in the USA?",
            answer:
              "Self-publishing costs depend on manuscript length, editing requirements, design complexity, book formats, and distribution needs. NexiFire Publishing offers personalized quotations and flexible packages, helping authors balance their budgets with professional publishing requirements.",
          },
          {
            question:
              "Do you publish self-help and Christian books specifically?",
            answer:
              "Yes. If you're looking for a Christian self publishing company or a publishing team experienced with self-help and inspirational books, NexiFire Publishing offers editorial, design, and distribution support tailored to your message, subject matter, and intended readership.",
          },
          {
            question:
              "Can you turn my book into an audiobook?",
            answer:
              "Yes. Our audiobook production services include professional narration coordination, audio editing, mastering, and distribution preparation. We help authors make their books accessible to listeners through selected audiobook platforms.",
          },
          {
            question:
              "Do you translate books into other languages?",
            answer:
              "Yes. NexiFire Publishing offers professional book translation services for authors interested in reaching international audiences. Our team focuses on preserving the original meaning, tone, and style while adapting the manuscript for its new language and readership.",
          },
          {
            question:
              "Do you help get books placed in physical bookstores?",
            answer:
              "Our book distribution and retail outreach services help authors explore physical bookstore placement opportunities. However, shelf placement depends on retailer acceptance, ordering policies, and commercial requirements. Distribution availability does not automatically guarantee bookstore placement.",
          },
          {
            question:
              "Can my book be included in book fairs or exhibitions?",
            answer:
              "Yes. We help authors identify relevant literary exhibitions and book fairs that align with their genre and target readership. Our team can assist with submissions, participation arrangements, and promotional preparation, subject to event requirements and availability.",
          },
          {
            question:
              "Will I actually own my book and its rights?",
            answer:
              "Yes. NexiFire Publishing's assisted self-publishing model allows authors to retain their copyright, creative control, and agreed ownership rights. We do not take an additional share of your author royalties. Standard retailer fees, printing costs, and applicable platform charges may still apply.",
          },
          {
            question:
              "How do I compare the top self publishing companies?",
            answer:
              "When comparing top self publishing companies and publishing firms, look beyond pricing. Review their published books, verified author feedback, editing standards, distribution options, ownership policies, and service agreements. At NexiFire Publishing, we encourage authors to understand exactly what's included before choosing a publishing package.",
          },
          {
            question:
              "What self publishing resources are available for new authors?",
            answer:
              "Our self publishing resources include manuscript consultations, editorial guidance, publishing package recommendations, distribution assistance, and author marketing consultations. We help you understand the practical steps involved in preparing, publishing, and promoting your book.",
          },
        ]}
        sidebarTitle="Do You Have More Questions?"
        sidebarDescription="Speak with the NexiFire team for clear answers, tailored guidance, and help choosing the right next step for your book."
        sidebarButtonLabel="Contact Us"
        sidebarButtonHref="/contact"
      />
      <PublishYourBook
        eyebrow="Why Authors Choose NexiFire"
        title="Full-Service Publishing. Complete Creative Ownership."
        description="NexiFire Publishing supports your book at every stage with expert writing, editing, design, global distribution, and marketing, while you retain your copyright and royalties. Publish your first book or grow your next success with confidence today."
        buttonLabel="Let's Build Your Publishing Plan"
        buttonHref="/contact"
      />
      <div className="h-20"></div>
      {/* <LatestBlogs /> */}
      <GetInTouchContact
        title="Ready to Publish Your Book?"
        description="Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs."
      />
      {/* <FooterCTA title="NEXIFIRE PUBLISHING" description="NexiFire Publishing is a trusted self-publishing company for authors ready to get their book into the world. We help authors publish ebooks, print books, and audiobooks with full-service support, ghostwriting, editing, formatting, cover design, and global distribution, all under one roof. As one of the best self-publishing companies for first-time authors, we handle the parts that usually trip people up, so you can focus on the book itself." /> */}
    </section>
  );
}
