import type { ReactNode } from "react";

import type { FAQItem, FAQsProps } from "@/components/FAQs";
import type { OurProcessProps, OurProcessStep } from "@/components/OurProcess";
import type {
  TestimonialItem,
  TestimonialsProps,
} from "@/components/Testimonials";
import type { WhoWeServeProps } from "@/components/WhoWeServe";
import type { WhyChooseProps, WhyChooseReason } from "@/components/WhyChoose";
import type { FooterProps } from "@/components/Footer";

type PageHeroContent = {
  eyebrow: string;
  title: string;
  description: string | React.ReactNode;
  buttonLabel: string;
  buttonHref?: string;
};

type IntroductionContent = {
  eyebrow: string;
  title: string;
  description: string | ReactNode;
  imageSrc: string;
};

type PublishBannerContent = {
  eyebrow: string;
  title: string;
  description: string | React.ReactNode;
  buttonLabel: string;
  buttonHref: string;
  backgroundImageSrc: string;
  backgroundAlt: string;
  overlayClassName?: string;
};

type ImageDescContent = {
  badgeText?: string;
  title: string;
  paragraphs: ReactNode[];
  listItems?: string[];
  footnote?: ReactNode;
  buttonLabel?: string;
  buttonHref?: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
};

type WhatsIncludedContent = {
  badgeText?: string;
  title: string;
  description?: string | ReactNode;
  items: Array<{ label: string }>;
  imageSrc: string;
  imageAlt: string;
  iconSrc: string;
  iconAlt?: string;
};

type FAQsContent = Omit<FAQsProps, "items"> & {
  items: FAQItem[];
};

type TestimonialsContent = Omit<TestimonialsProps, "testimonials"> & {
  testimonials: TestimonialItem[];
};

type ContactContent = {
  title: string;
  description: string | ReactNode;
  buttonLable?: string;
};

export type PublishingServicePageData = {
  slug: string;
  hero: PageHeroContent;
  introduction: IntroductionContent;
  process: OurProcessProps;
  whyChoose: Omit<WhyChooseProps, "reasons"> & {
    reasons: WhyChooseReason[];
  };
  publishBanner: PublishBannerContent;
  imageDesc: ImageDescContent;
  whoWeServe: WhoWeServeProps;
  whatsIncluded: WhatsIncludedContent;
  faqs: FAQsContent;
  testimonials: TestimonialsContent;
  contact: ContactContent;
  audioBookSections?: {
    productionDistribution: ReactNode;
    globalDistribution: ReactNode;
    nationwideServices: ReactNode;
  };
  footer?: FooterProps;
};

export const publishingServicePageData: Record<
  string,
  PublishingServicePageData
> = {
  "book-editing": {
    slug: "book-editing",
    hero: {
      eyebrow: "Book Editing",
      title: "Professional Book Editing Services in the USA",
      description: (
        <div className="space-y-3">
          <p className="font-semibold">
            Your Story. Your Voice. Refined to Its Full Potential.
          </p>
          <p>
            At NexiFire Publishing, our professional book editing services help authors strengthen their manuscripts, improve readability, and prepare their books for publication without losing the voice that makes their writing unique.
          </p>
        </div>
      ),
      buttonLabel: "Get My Free Manuscript Assessment",
      buttonHref: "/contact",
    },
    introduction: {
      eyebrow: "",
      title: "Not All Editing Is the Same",
      description: (
        <div className="space-y-3">
          <h3 className="font-semibold text-black">
            The Right Edit Makes All the Difference
          </h3>
          <p>
            Every manuscript is different, and so is the editing it needs. Some books need a stronger structure, while others simply need a fresh pair of eyes to refine the language. At NexiFire Publishing, our professional book editing services are tailored to your manuscript&apos;s needs, helping you create a polished, engaging book without compromising your authentic voice.
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Developmental Editing:</strong> Strengthen story structure, plot, pacing, character development, and the overall narrative.</li>
            <li><strong>Line Editing:</strong> Refine sentence flow, word choice, tone, and readability while preserving your writing style.</li>
            <li><strong>Copy Editing:</strong> Correct grammar, spelling, punctuation, and inconsistencies across your manuscript.</li>
            <li><strong>Proofreading:</strong> Catch overlooked errors and formatting inconsistencies before your book goes to publication.</li>
            <li><strong>Manuscript Evaluation:</strong> Receive an honest, professional assessment of your manuscript&apos;s strengths and editorial needs.</li>
            <li><strong>Book Editing and Formatting Services:</strong> Bring manuscript refinement and professional interior layout together for a seamless publishing experience.</li>
          </ul>
        </div>
      ),
      imageSrc: "/0eee94f7-4643-4e46-8b95-cc9232497a79 1 (1).webp",
    },
    process: {
      badgeText: "How it works",
      title: "From Your First Draft to a Polished Manuscript",
      description: "",
      steps: [
        {
          number: "01",
          title: "Free Manuscript Consultation",
          description:
            "Share your manuscript, genre, and publishing goals. We recommend the editorial support your book needs.",
        },
        {
          number: "02",
          title: "Professional Editorial Review",
          description:
            "Your editor reviews and refines your manuscript using tracked changes, editorial comments, and constructive feedback.",
        },
        {
          number: "03",
          title: "Author Review & Revisions",
          description:
            "Review the suggested changes, share feedback, and work with your editor to refine the manuscript.",
        },
        {
          number: "04",
          title: "Final Manuscript Delivery",
          description:
            "Receive your approved manuscript, ready for the next agreed stage of book production.",
        },
      ] satisfies OurProcessStep[],
    },
    whyChoose: {
      badgeText: "",
      title: "Why Every Great Book Needs a Professional Editor",
      description:
        "When you've spent months or even years writing a book, it becomes easy to overlook things a first-time reader might notice immediately. A professional book editor brings a fresh perspective to your manuscript, strengthens your storytelling, improves clarity, and helps your message connect more naturally with readers. Great editing isn't about changing what you want to say; it's about helping you say it better.",
      reasons: [
        {
          description:
            "At NexiFire Publishing, our manuscript editing services are built around your genre, writing style, and intended audience. Whether you're writing your first novel, sharing personal experiences through a memoir, developing a business book, or creating a children's story, our editors understand the unique demands of different genres. We focus on refining your manuscript while respecting your creative vision and preserving your authentic voice.",
        },
        {
          description:
            "Through our professional book editing services, we help transform your draft into a polished, cohesive, and engaging manuscript that is ready for the next stage of publication.",
        },
      ],
    },
    publishBanner: {
      eyebrow: "",
      title: "Not Sure Which Editing Service Is Right for Your Book?",
      description:
        "Every manuscript needs a different level of attention. Share your draft with us, and we'll recommend the right book editing service based on your manuscript's needs, writing goals, and budget. No unnecessary services, just honest editorial guidance.",
      buttonLabel: "Get My Free Manuscript Assessment",
      buttonHref: "/contact",
      backgroundImageSrc: "/Frame 2147225868.webp",
      backgroundAlt: "",
    },
    whatsIncluded: {
      badgeText: "What's Included",
      title: "More Than Editing. Complete Editorial Support.",
      description: "",
      items: [
        { label: "Tracked changes for complete editorial transparency" },
        { label: "Detailed comments and professional editorial feedback" },
        { label: "Comprehensive editorial summary upon completion" },
        { label: "Revisions within the agreed editing scope" },
        { label: "Signed confidentiality agreement to protect your manuscript" },
        { label: "Dedicated book editor throughout your project" },
        { label: "Clearly defined editing turnaround and delivery schedule" },
        { label: "Transparent, upfront book editing services prices" },
      ],
      imageSrc: "/Rectangle 23830123.webp",
      imageAlt: "Complete Editing solutions",
      iconSrc: "/Mask group.webp",
    },
    whoWeServe: {
      badgeText: "Who We Serve",
      title: "Expert Editing for Every Kind of Story",
      description:
        "Every genre has its own voice, structure, and reader expectations. At NexiFire Publishing, our book editing services are tailored to your genre, helping your manuscript connect with the audience it was written for.",
      genres: [
        "Fiction & Novels",
        "Nonfiction & Business Books",
        "Memoirs & Autobiographies",
        "Christian & Faith-Based Books",
        "Self-Help & Personal Development",
        "Children's Books & Picture Books",
        "Academic & Educational Books",
      ],
    },
    imageDesc: {
      badgeText: "Why Authors Trust NexFire with Their Manuscripts",
      title: "Experienced Editors Who Understand Your Genre",
      paragraphs: [
        "Our editors bring professional expertise, attention to detail, and an understanding of what makes different genres resonate with readers.",
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-black">Your Voice, Only Stronger</h3>
            <p>
              Our professional book editing services refine your language, strengthen your storytelling, and improve readability without taking away what makes your writing yours.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-black">Professional Quality at Transparent Prices</h3>
            <p>
              We offer affordable book editing services tailored to your manuscript&apos;s length and editorial requirements, with clear pricing before work begins.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-black">Collaborative Editing, Meaningful Revisions</h3>
            <p>
              Your feedback matters throughout the editing process. We work closely with you to ensure the final manuscript reflects your original vision and creative intentions.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-black">From Manuscript to Published Book</h3>
            <p>
              Our book editing and publishing services bring editing, interior formatting, cover design, and global distribution together under one roof, making your publishing journey simpler.
            </p>
          </div>
        </div>,
      ],
      imageSrc: "/Rectangle 23834 (2).webp",
      imageAlt: "",
      reverse: true,
    },
    faqs: {
      badgeText: "",
      title: "FREQUENTLY ASKED QUESTIONS",
      items: [
        {
          question: "01. What book editing services does NexiFire Publishing offer?",
          answer:
            "NexiFire Publishing offers comprehensive book editing services, including developmental editing, line editing, copy editing, proofreading, and manuscript evaluation. Our editorial team recommends the right level of editing based on your manuscript's needs, genre, and publishing objectives.",
        },
        {
          question: "02. How much does it cost to professionally edit a book?",
          answer:
            "The cost of professional book editing services depends on manuscript length, complexity, and the level of editing required. At NexiFire Publishing, we provide personalized quotations and transparent pricing, so you know exactly what is included before work begins.",
        },
        {
          question: "03. How do I know which editing service my manuscript needs?",
          answer:
            "If your manuscript needs improvements in structure, plot, or pacing, developmental editing may be the right choice. If your content is complete but needs language refinement, line editing or copy editing may be more suitable. Our free manuscript assessment helps you identify the right editorial approach.",
        },
        {
          question: "04. What is the difference between developmental editing, line editing, copy editing, and proofreading?",
          answer:
            "Developmental editing focuses on structure, plot, and pacing. Line editing improves sentence flow, tone, and word choice. Copy editing addresses grammar and consistency, while proofreading catches remaining errors before publication. NexiFire Publishing offers these services individually or as part of a combined editorial package.",
        },
        {
          question: "05. Will NexiFire's editors change my writing style or authorial voice?",
          answer:
            "No. Our editors focus on strengthening your manuscript while preserving your personality, creative intentions, and authentic writing voice. The purpose of our manuscript editing services is to refine your writing, not replace it.",
        },
        {
          question: "06. How do I choose the best book editing services for my manuscript?",
          answer:
            "When comparing the best book editing services, look for editorial expertise, genre knowledge, transparent pricing, constructive feedback, and clear revision policies. At NexiFire Publishing, we focus on personalized editorial support, helping authors receive the attention their manuscripts deserve.",
        },
        {
          question: "07. Does NexiFire offer affordable book editing services for first-time authors?",
          answer:
            "Yes. NexiFire Publishing provides affordable book editing services for both aspiring and established authors. Our flexible editorial packages are tailored to your manuscript's requirements, publishing goals, and budget.",
        },
        {
          question: "08. What genres does NexiFire Publishing specialize in editing?",
          answer:
            "Our editorial services cover fiction, nonfiction, memoirs, business books, self-help, educational titles, and inspirational literature. We also offer specialized children's book editing services and Christian book editing services, respecting each genre's unique storytelling requirements and reader expectations.",
        },
        {
          question: "9. Can I get my book edited and formatted together?",
          answer:
            "Absolutely. Our book editing and formatting services combine professional manuscript refinement with interior layout design, preparing your book for eBook, paperback, and hardcover publication according to your selected package.",
        },
        {
          question: "11. Do you offer Amazon book editing services?",
          answer:
            "Yes. Our Amazon book editing services help self-published authors refine their manuscripts before publication through Amazon KDP. We also offer formatting, cover design, and publishing assistance.",
        },
        {
          question: "12. How long does professional book editing take?",
          answer:
            "The editing turnaround depends on your manuscript's word count, complexity, and selected editorial service. At NexiFire Publishing, we establish an agreed delivery schedule before work begins and maintain clear communication throughout the project.",
        },
      ],
      sidebarTitle: "LET'S FIND THE RIGHT EDITING SOLUTION FOR YOUR BOOK",
      sidebarDescription:
        "Have questions about editing, pricing, or preparing your book for publication? Speak with our editorial team and discover the right approach for your manuscript.",
      sidebarButtonLabel: "Contact Us",
      sidebarButtonHref: "/contact",
    },
    testimonials: {
      badgeText: "Author Experiences",
      title: "Every Manuscript Has a Journey",
      description: "",
      buttonLabel: "",
      buttonHref: "#",
      testimonials: [
        {
          quote:
            "“I had read my manuscript so many times that I couldn't see what needed improvement anymore. My editor brought a fresh perspective and helped strengthen the story without changing the way I wanted to tell it.”",
          name: "Eleanor Whitmore",
          role: "Fiction Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“Writing my memoir was a deeply personal experience. What mattered most to me was finding an editor who respected my story. The editorial feedback was thoughtful, and the manuscript still felt entirely like my own.”",
          name: "Victoria Hayes",
          role: "Memoir & Autobiography Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“I knew my subject well, but turning that knowledge into an engaging book was a different challenge. The editing helped me communicate my ideas more clearly and made the entire manuscript easier to follow.”",
          name: "Nathan Caldwell",
          role: "Business & Nonfiction Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
          featured: true,
          showAvatar: true,
        },
        {
          quote:
            "“I wanted my children's book to be simple, meaningful, and enjoyable to read aloud. The editorial process helped improve the rhythm, language, and storytelling while keeping the original charm intact.”",
          name: "Charlotte Bennett",
          role: "Children's Book Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“My faith is at the heart of everything I write. Having an editor who understood the importance of preserving my message made a real difference. The manuscript became clearer without losing its spiritual meaning.”",
          name: "Jonathan Reeves",
          role: "Christian & Inspirational Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
      ],
    },
    contact: {
      title: "Ready to Publish Your Book?",
      description:
        "Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs.",
    },
  },
  "book-marketing": {
    slug: "book-marketing",
    hero: {
      eyebrow: "Book Marketing",
      title: "Book Promotion Services for Authors in the USA",
      description: (
        <div>
          <span className="text-black font-semibold">
            Your Book Is Out There. Let’s Help Readers Find It.
          </span>
          <p>
            NexiFire Publishing is a book marketing company that helps authors reach the people most likely to enjoy their books. From Amazon advertising to publicity and social media, we build campaigns around your genre, audience and goals, whether your book is about to launch or has been on sale for years.
          </p>
        </div>
      ),
      buttonLabel: "Get a Free Marketing Consultation",
      buttonHref: "/contact",
    },
    introduction: {
      eyebrow: "",
      title: "Why Authors Choose Us for Book Marketing",
      description: (
        <div className="space-y-3">
          <p>
            A campaign works better when the team understands the book behind it. At NexiFire, we start with your story, the readers you want to reach, and the way your book is presented online. Our marketing specialists work alongside our book publishing sevices team, so your listing, distribution, and promotional strategy can work together.
          </p>
          <p>
            As a book marketing firm with a full range of publishing support, we can coordinate advertising, publicity and author branding according to your needs. You receive a clear scope of work and a plan that supports your next release as well as your longer-term goals.
          </p>
        </div>
      ),
      imageSrc: "/Group 427320879.webp",
    },
    process: {
      badgeText: "",
      title: "How Our Book Marketing Process Works",
      description:
        "At NexiFire Publishing, we develop a personalized book marketing strategy around your genre, target audience, and publishing goals to help your book reach the right readers.",
      steps: [
        {
          number: "01",
          title: "Strategy",
          description:
            "A personalized marketing plan tailored to your book and audience.",
        },
        {
          number: "02",
          title: "Optimization",
          description:
            "Refine Amazon listings, keywords, categories, and book descriptions.",
        },
        {
          number: "03",
          title: "Promotion",
          description:
            "Targeted book promotion campaigns to increase visibility and reader engagement.",
        },
        {
          number: "04",
          title: "Growth",
          description:
            "Track campaign performance, refine strategies, and strengthen your author brand.",
        },
      ] satisfies OurProcessStep[],
    },
    whyChoose: {
      badgeText: "Global Distribution",
      title: "Get Your Book Into Readers’ Hands, Worldwide",
      description: "",
      reasons: [
        {
          title: "U.S. & International Retail",
          description:
            "Make your book available through eligible retail channels such as Amazon and Barnes & Noble, depending on the distribution setup.",
        },
        {
          title: "Library Networks",
          description:
            "Explore eligible digital and print distribution opportunities through supported library suppliers.",
        },
        {
          title: "Print Distribution",
          description:
            "Prepare paperback and hardcover editions for retail ordering networks and print-on-demand fulfillment.",
        },
        {
          title: "Digital Platforms",
          description:
            "Reach readers on selected eBook stores such as Kindle, Apple Books, Kobo and Google Play Books.",
        },
      ] satisfies WhyChooseReason[],
    },
    publishBanner: {
      eyebrow: "",
      title: "Ready to Build Your Readership?",
      description:
        "Tell us about your book and the audience you want to reach. As a book promotion agency, we start with a conversation, not a preset package. We’ll recommend the channels that make sense for your goals.",
      buttonLabel: "Get My Free Marketing Consultation",
      buttonHref: "/contact",
      backgroundImageSrc: "/Frame 2147225869.webp",
      backgroundAlt: "Book marketing banner",
    },
    imageDesc: {
      badgeText: "Why Book Marketing Matters",
      title: "Publishing Makes Your Book Available. Marketing Helps It Get Discovered.",
      paragraphs: [
        "A book can be listed on every major retailer and still go unnoticed. Book marketing for self-published authors is about helping the right readers discover the book, understand what it offers, and decide whether it is for them.",
        "At NexiFire, we adapt the plan to your genre. A business author might benefit from media interviews and a stronger author website, while a novelist might reach readers through genre communities, ARC readers, and targeted advertising. Children's book marketing often means connecting with parents, educators and librarians rather than marketing directly to young children.",
        "Advertising self-published books also works best when the listing is ready. Before increasing ad spend, we look at your description, categories, and book cover design. If the manuscript needs further attention, our book editing services are available separately. Our goal is meaningful visibility, not promises of guaranteed sales.",
      ],
      imageSrc: "/Rectangle 23834 (4).webp",
      imageAlt: "Start Marketing Today",
      reverse: true,
    },
    whoWeServe: {
      badgeText: "Print-on-Demand",
      title: "Your Book Belongs in Readers’ Hands, Not in Boxes.",
      description:
        "Why invest in hundreds of copies before making your first sale? With NexiFire Publishing’s print-on-demand solutions, every copy is printed and shipped when ordered. No bulk printing, no inventory worries, and more freedom to promote your book and grow your readership.",
      genres: [
        "Personalized Book Promotion",
        "Publishing & Marketing Under One Roof",
        "Clear Strategies, Transparent Deliverables",
        "U.S. Market Expertise & Global Reach",
        "Long-Term Author Brand Building",
      ],
      buttonLabel: "Start Marketing Today",
      buttonHref: "/contact",
    },
    whatsIncluded: {
      badgeText: "What’s Included",
      title: "Our Marketing Services",
      description: "",
      items: [
        {
          label:
            "Amazon book marketing services: listing optimization, campaign setup and monitoring of Amazon ads for books.",
        },
        {
          label:
            "Social media marketing for authors: content planning, BookTok and Bookstagram outreach, and social media for authors across relevant channels.",
        },
        {
          label:
            "eBook marketing services: digital reader outreach, promotional campaigns and storefront optimization.",
        },
        {
          label:
            "Book PR and publicity: media pitching, press release development and relevant interview opportunities.",
        },
        {
          label:
            "Author website design and SEO: a professional online home for your books and author profile.",
        },
        {
          label:
            "Email list building: reader sign-up strategies and email campaigns for future releases.",
        },
        {
          label:
            "ARC distribution and book reviews: reach advance readers and invite honest, voluntary reviews without promising ratings or review counts.",
        },
        {
          label:
            "Book launch services: coordinated launch content, a book trailer video, and book signing outreach where included.",
        },
      ],
      imageSrc: "/Rectangle 23830 (1).webp",
      imageAlt: "Book marketing deliverables",
      iconSrc: "/Mask group.webp",
    },
    faqs: {
      badgeText: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question:
            "1. What book marketing services for self-published authors does NexiFire offer?",
          answer:
            "We offer advertising, listing optimization, social media, publicity, author websites, email marketing, and launch planning. Our book marketing for self-publishers is tailored to the genre, publishing stage, and audience, rather than a single standard campaign.",
        },
        {
          question: "2. How much does book promotion cost for authors?",
          answer:
            "Pricing depends on campaign duration, content production, outreach channels, and advertising spend. NexiFire provides an upfront proposal that separates service fees from ad budgets and other external costs. Explore our publishing packages for production needs or request a separate marketing quote.",
        },
        {
          question: "3. What is print-on-demand and how does it work?",
          answer:
            "A print-on-demand provider prints and ships a book when an eligible order is placed. There is no need to hold bulk inventory, although production, shipping, and retailer charges may apply.",
        },
        {
          question: "4. How does global book distribution work?",
          answer:
            "Your approved files and metadata are submitted to selected distribution channels. Eligible retailers and library suppliers can then offer your book in supported formats and territories. Availability does not guarantee sales or physical shelf placement.",
        },
        {
          question:
            "5. Do you offer marketing for self-help, nonfiction and children’s books?",
          answer:
            "Yes. We tailor campaigns to the readership and subject. Our children's book marketing services can include parent-focused content, educator outreach, and relevant book communities. For nonfiction, we may recommend thought leadership, publicity, or audience-specific advertising.",
        },
        {
          question: "6. Can you guarantee my book becomes a bestseller?",
          answer:
            "No. A bestseller campaign can be planned around a launch window and a defined readership, but sales and rankings depend on demand, competition, pricing, and reader response. We focus on agreed work and measurable campaign activity rather than guaranteed outcomes.",
        },
        {
          question: "7. How do I compare the best book marketing services?",
          answer:
            "When comparing book marketing firms or book advertising companies, ask about genre experience, campaign scope, ad budgets, reporting, and genuine author feedback. NexiFire combines publishing and marketing support, so we can address both presentation and promotion. Get to know our publishing team before choosing a plan.",
        },
      ],
      sidebarTitle: "Need a Marketing Plan For Your Book?",
      sidebarDescription:
        "Talk to a NexiFire specialist about your audience, campaign options, and budget.",
      sidebarButtonLabel: "Contact Us",
      sidebarButtonHref: "/contact",
    },
    testimonials: {
      badgeText: "",
      title: "Helping Authors Find Their Audience.",
      description: "",
      buttonLabel: "Read All Author Reviews",
      buttonHref: "#",
      testimonials: [
        {
          quote:
            "“My book was already published, but very few people knew about it. NexiFire helped me understand my audience, improve my Amazon listing, and develop a more focused approach to book promotion.”",
          name: "Liam Miller",
          role: "Fiction Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“I didn't want generic promotional posts that had nothing to do with my book. The marketing team took the time to understand my message and created content that aligned with my professional identity.”",
          name: "Noah Taylor",
          role: "Business & Leadership Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“Marketing a children's book was completely new to me. The team helped me develop promotional content aimed at parents and educators. I appreciated their creativity and practical approach.”",
          name: "Caleb Hawthorne",
          role: "Children’s Book Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
          featured: true,
          showAvatar: true,
        },
      ],
    },
    contact: {
      title: "Ready to Publish Your Book?",
      description:
        "Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs.",
      buttonLable: "Get My Free Marketing Consultation",
    },
  },
  "audio-book": {
    slug: "audio-book",
    hero: {
      eyebrow: "Audiobook Production Services",
      title: "Audiobook Production Services in the USA",
      description: (
        <div className="space-y-3">
          <p className="font-semibold text-black">
            Give Your Story a Voice Worth Listening To.
          </p>
          <p>
            NexiFire Publishing offers complete audio book services for authors, from finding the right narrator to recording, editing, mastering, and distribution. Whether you want to hire an audiobook narrator or record your own voice, we help turn your manuscript into a professionally produced listening experience.
          </p>
        </div>
      ),
      buttonLabel: "Start My Audiobook Today",
      buttonHref: "/contact",
    },
    introduction: {
      eyebrow: "Introduction",
      title: "Choose the Voice Your Audiobook Deserves",
      description: (
        <div className="space-y-3">
          <p>
            The right voice brings your characters, ideas, and emotions to life. At NexiFire, you can choose professional narration or tell the story yourself, with production support for either approach.
          </p>
          <h3 className="mt-4 text-xl font-bold">Professional Narrator</h3>
          <p>
            Our audiobook narration services help you find a voice actor whose delivery fits your genre, characters, and audience. Review sample auditions before choosing your narrator.
          </p>
          <h3 className="mt-4 text-xl font-bold">Author-Narrated</h3>
          <p>
            Prefer to tell your story in your own voice? We guide your recording setup and provide audio editing and mastering to prepare your recordings for submission.
          </p>
        </div>
      ),
      imageSrc: "/0eee94f7-4643-4e46-8b95-cc9232497a79 1.svg",
    },
    process: {
      badgeText: "How It Works",
      title: "How Our Audiobook Production Process Works",
      description:
        "Wondering how to make an audiobook? Our team guides you through four manageable steps, from planning your recording to preparing your book for distribution.",
      steps: [
        { number: "01", title: "Consultation & Planning", description: "Review your manuscript, narration preferences, budget, and timeline." },
        { number: "02", title: "Script Preparation & Narrator Selection", description: "Prepare the script and select a professional audiobook narrator." },
        { number: "03", title: "Recording & Audio Production", description: "Record, edit, and master your audiobook for consistent listening quality." },
        { number: "04", title: "Distribution & Launch", description: "Prepare your files and submit to your selected audiobook platforms." },
      ] satisfies OurProcessStep[],
    },
    whyChoose: {
      badgeText: "Why It Matters",
      title: "Your Next Reader Might Be a Listener",
      description: "Give Your Story a Voice Beyond the Printed Page.",
      reasons: [
        { description: "Not everyone has the time to sit down with a book. Some people discover their favorite stories while commuting, exercising, traveling, or simply unwinding after a long day. An audiobook gives your work the opportunity to become part of those everyday moments." },
        { description: "Turning your book into an audiobook doesn't mean replacing your paperback or eBook. It means giving your story another format, reaching different audiences, and creating additional opportunities to earn author royalties." },
        { description: "At NexiFire Publishing, our audio book services cover everything from manuscript preparation and audiobook narration to studio recording, audio mastering, and publishing support. Whether you're releasing your first audiobook or expanding an existing book catalog, our team helps you navigate the process from beginning to end." },
      ],
    },
    imageDesc: {
      badgeText: "Audiobook Editing & Post-Production",
      title: "Great Narration Deserves Exceptional Sound",
      paragraphs: [
        "Recording your manuscript is only part of creating a professional audiobook. Our audio production team refines every recording to deliver a clear, consistent, and enjoyable listening experience.",
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-black">Professional Audio Editing &amp; Cleanup</h3>
            <p>Our audio editing process reduces distracting background noise, mouth sounds, unwanted pauses, and inconsistencies between recording sessions while maintaining a natural narration style.</p>
          </div>
          <div>
            <h3 className="font-semibold text-black">Audio Mixing &amp; Mastering</h3>
            <p>Our audiobook mastering services prepare your recordings to meet applicable technical requirements, including volume consistency, RMS levels, peak levels, noise floor, and ACX specs.</p>
          </div>
          <div>
            <h3 className="font-semibold text-black">Sound Design &amp; Audio Enhancement</h3>
            <p>Where appropriate, we incorporate subtle sound effects, musical elements, and scene transitions that complement your storytelling without distracting listeners from the narration.</p>
          </div>
          <div>
            <h3 className="font-semibold text-black">Chapter Formatting &amp; Metadata Preparation</h3>
            <p>We organize your chapter files, prepare opening and closing credits, configure audio metadata, and create a retail sample according to your selected distribution platform&apos;s requirements.</p>
          </div>
        </div>,
      ],
      footnote: "You don't need to start from scratch. NexiFire Publishing offers standalone audiobook editing and post-production support for authors who have already completed their recordings.",
      imageSrc: "/Rectangle 23834 (6).webp",
      imageAlt: "",
      reverse: true,
    },
    publishBanner: {
      eyebrow: "",
      title: "YOUR BOOK IS WRITTEN. NOW LET'S GIVE IT A VOICE.",
      description: "Ready to convert your book to an audiobook? Share your manuscript length, preferred narration style, and publishing goals with our team. We'll recommend a personalized production plan based on your needs.",
      buttonLabel: "Get My Free Audiobook Quote",
      buttonHref: "/contact",
      backgroundImageSrc: "/Frame 2147225871.webp",
      backgroundAlt: "headphones",
    },
    audioBookSections: {
      productionDistribution: (
        <section className="bg-[#fffaf6] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-[1380px] space-y-6">
            <h2 className="project-h2">Audiobook Production &amp; Distribution</h2>
            <h3 className="text-xl font-semibold text-black">THE RIGHT PEOPLE BEHIND EVERY WORD YOU HEAR</h3>
            <p>Creating an audiobook takes more than reading a manuscript into a microphone. It requires the right voice, thoughtful pacing, clear pronunciation, consistent recording quality, and professional audio production.</p>
            <p>At NexiFire Publishing, our audiobook production services bring these elements together. We help prepare your manuscript for narration, review voice samples, and match your project with a professional audiobook narrator suited to your genre, tone, and intended audience.</p>
            <p>If you prefer to narrate your own story, our team can provide guidance on recording preparation and handle the technical post-production process. From the first recording to the final chapter, we focus on creating a listening experience that reflects your original vision.</p>
            <h3 className="pt-3 text-xl font-semibold text-black">WHERE YOUR AUDIOBOOK CAN REACH LISTENERS</h3>
            <p>Our audiobook publishing services help authors explore distribution opportunities across leading audiobook retailers, streaming services, and eligible library networks.</p>
            <p>Potential distribution channels include Audible, Amazon, Apple Books, Spotify, Google Play Books, Kobo Audiobooks, Storytel, OverDrive, and Everand.</p>
            <p>Whether you prefer exclusive distribution through an eligible ACX arrangement or a wider, non-exclusive release, we help you understand your options and develop a distribution plan aligned with your publishing goals.</p>
          </div>
        </section>
      ),
      globalDistribution: (
        <section className="bg-[#fffaf6] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-[1380px] space-y-4">
            <h2 className="project-h2">AUDIOBOOK PUBLISHING &amp; GLOBAL DISTRIBUTION</h2>
            <h3 className="text-xl font-semibold text-black">More Platforms. More Opportunities to Be Heard.</h3>
            <p>Producing an audiobook is an important milestone, but making it accessible to listeners is what comes next. NexiFire Publishing&apos;s audiobook publishing services help authors navigate the technical and practical requirements of releasing their books across selected audio platforms.</p>
            <p>From preparing audio files and metadata to coordinating platform submissions, our team simplifies the audiobook distribution process. We help authors compare exclusive and non-exclusive publishing options, understand royalty arrangements, and select distribution channels that suit their genre, readership, and long-term publishing objectives.</p>
          </div>
        </section>
      ),
      nationwideServices: (
        <section className="bg-white px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-[1380px] space-y-4">
            <h2 className="project-h2">Professional Audiobook Narration Services Across the Usa</h2>
            <p>From Miami, Florida, to authors throughout the United States, NexiFire Publishing provides personalized audiobook production services through a collaborative and accessible process.</p>
            <p>Whether you&apos;re looking to hire an audiobook narrator, arrange professional recording, or receive assistance with audio editing and distribution, our team coordinates your project remotely, allowing you to stay involved regardless of your location.</p>
          </div>
        </section>
      ),
    },
    whoWeServe: {
      badgeText: "",
      title: "EVERY STORY HAS A VOICE. WE HELP YOU FIND YOURS.",
      description: "A gripping thriller needs a different narration style than a children's story, just as a personal memoir requires a different emotional approach than a business book. At NexiFire Publishing, our audiobook narration services focus on matching the right narrator, tone, and delivery style to your book's genre and audience.",
      genres: [
        "Fiction & Novels",
        "Children's Audiobooks",
        "Memoirs & Autobiographies",
        "Business & Leadership",
        "Self-Help & Personal Development",
        "Christian & Inspirational Books",
        "Poetry & Creative Writing",
        "Academic & Educational Books",
        "Thriller & Mystery",
      ],
    },
    whatsIncluded: {
      badgeText: "What's Included",
      title: "YOUR AUDIOBOOK. YOUR RIGHTS. YOUR ROYALTIES.",
      description: (
        <div className="space-y-3">
          <p>Your story belongs to you, along with its royalties. NexiFire Publishing&#x2019;s flat-rate production model lets authors retain their agreed audiobook ownership rights and receive royalties through their chosen distribution channels without additional deductions from our company.</p>
          <p>Our audiobook production packages can include:</p>
        </div>
      ),
      items: [
        { label: "Manuscript preparation and narration script" },
        { label: "Professional narrator matching and sample auditions" },
        { label: "Studio recording or guided author narration" },
        { label: "Professional audio editing and noise reduction" },
        { label: "Audio mixing and mastering for applicable platform specifications" },
        { label: "Audiobook cover preparation and metadata support" },
        { label: "Multi-platform audiobook publishing and distribution assistance" },
        { label: "Full author royalties without an additional NexiFire commission" },
      ],
      imageSrc: "/Rectangle 23830 (8).png",
      imageAlt: "Complete publishing solutions",
      iconSrc: "/Mask group.webp",
    },
    faqs: {
      badgeText: "FAQs",
      title: "YOUR AUDIOBOOK QUESTIONS, ANSWERED",
      items: [
        { question: "01. What audiobook production services does NexiFire Publishing offer?", answer: "NexiFire Publishing offers comprehensive audiobook production services, including manuscript preparation, narrator selection, professional recording, audio editing, mastering, chapter formatting, and distribution assistance. Our services are tailored to your book's genre, length, and publishing objectives." },
        { question: "02. How much does audiobook production cost in the USA?", answer: "The audiobook production cost depends on manuscript word count, estimated finished audio hours, narrator selection, recording requirements, and post-production complexity. At NexiFire Publishing, we provide personalized quotations with transparent pricing before production begins." },
        { question: "03. How do I convert my book to an audiobook?", answer: "To convert a book to an audiobook, you need a narration-ready manuscript, a suitable narrator, professional recording, audio editing, mastering, and platform-compatible files. NexiFire Publishing coordinates these stages to help turn your written manuscript into a professionally produced audiobook." },
        { question: "04. Can I hire a professional audiobook narrator through NexiFire?", answer: "Yes. If you're looking to hire an audiobook narrator, our team helps you explore voice samples and select a narrator based on your book's genre, characters, emotional tone, and target audience." },
        { question: "05. Can I narrate my own audiobook?", answer: "Absolutely. Authors who prefer to narrate their own books can receive guidance on recording preparation, microphone setup, pacing, and delivery. Our team can then handle audio editing, mastering, and final file preparation." },
        { question: "06. Does NexiFire offer ACX audiobook production services?", answer: "Yes. Our ACX audiobook production support includes preparing recordings according to applicable technical requirements, including audio quality, chapter organization, file format, opening and closing credits, and retail sample preparation. Final acceptance remains subject to platform review." },
        { question: "07. What is the best platform for audiobooks for independent authors?", answer: "The best audiobook platform depends on your audience, distribution goals, royalty preferences, and exclusivity requirements. Audible, Spotify, Apple Books, and other audiobook retailers offer different opportunities. NexiFire Publishing helps authors select suitable distribution channels based on their publishing objectives." },
        { question: "08. What is the difference between an EPUB eBook and an audiobook?", answer: "An EPUB is a digital publication format, while an audiobook is primarily an audio recording of a book. Some EPUB files include synchronized narration, but conventional audiobook platforms generally require separate audio files. NexiFire can help prepare your manuscript for audiobook production." },
        { question: "09. Will I retain my audiobook rights and royalties with NexiFire?", answer: "Yes. Authors retain their agreed ownership and audiobook rights under our service agreement. NexiFire Publishing does not take an additional share of the author royalties under its flat-rate production arrangement. Platform fees, distribution charges, and any separately agreed narrator royalty share may still apply." },
        { question: "10. Does NexiFire produce audiobooks for children and nonfiction authors?", answer: "Yes. Our audiobook narration and production services support children's stories, fiction, memoirs, business books, self-help titles, Christian literature, and educational content. We adapt the narration style to the intended listening audience." },
        { question: "11. Can NexiFire edit an audiobook I have already recorded?", answer: "Yes. Our standalone audiobook mastering services and audio editing solutions help authors improve existing recordings, reduce unwanted noise, balance sound levels, and prepare chapter files for submission to selected distribution platforms." },
        { question: "12. How long does it take to produce an audiobook?", answer: "Audiobook production timelines depend on manuscript length, narrator availability, recording complexity, and revision requirements. NexiFire Publishing establishes a personalized production schedule before beginning your project." },
        { question: "13. Can NexiFire help me self-publish an audiobook?", answer: "Yes. Our audiobook publishing services support independent authors with production, cover preparation, metadata, platform submissions, and distribution coordination. We help you understand the requirements of self-publishing an audiobook while maintaining creative independence." },
      ],
      sidebarTitle: "READY TO GIVE YOUR STORY A VOICE?",
      sidebarDescription: "Speak with our audiobook production specialists about narration, recording, pricing, and distribution. We'll help you find the right approach for your book.",
      sidebarButtonLabel: "Contact Our Audiobook Team",
      sidebarButtonHref: "/contact",
    },
    testimonials: {
      badgeText: "Author Experiences",
      title: "THEIR STORIES. THEIR VOICES. A NEW WAY TO REACH READERS.",
      description: "",
      buttonLabel: "View All Author Reviews",
      buttonHref: "#",
      testimonials: [
        { quote: "“Hearing my novel narrated for the first time was an incredible experience. The narrator captured the personalities of my characters and brought an emotional depth to the story that I hadn't imagined before.”", name: "Rebecca Dawson", role: "Fiction & Mystery Author", avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80", featured: false, showAvatar: true },
        { quote: "“I wanted to narrate my own business book but wasn't familiar with the technical side of recording. The guidance and post-production support helped turn my recordings into something that sounded professional and polished.”", name: "Christopher Bennett", role: "Business & Leadership Author", avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80", featured: false, showAvatar: true },
        { quote: "“Finding the right voice for my children's book was important to me. I wanted something warm, expressive, and engaging. The narration captured the spirit of my story beautifully.”", name: "Emily Richardson", role: "Children's Book Author", avatarSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80", featured: true, showAvatar: true },
        { quote: "“My memoir was such a personal project, and I wanted the audiobook to carry the same emotion as the written version. The production process respected my story and the message I wanted to share.”", name: "Kathleen Morgan", role: "Memoir & Autobiography Author", avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80", featured: false, showAvatar: true },
        { quote: "“I never realized how much went into preparing an audiobook for publication. Having support with recording, mastering, and distribution made the whole process much more manageable.”", name: "Daniel Prescott", role: "Nonfiction Author", avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80", featured: false, showAvatar: true },
      ],
    },
    contact: {
      title: "Ready to Publish Your Book?",
      description: "Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs.",
      buttonLable: "Publish Your Book",
    },
  },
  "book-cover-design": {
    slug: "book-cover-design",
    hero: {
      eyebrow: "Book Cover Design",
      title: "BOOK COVER DESIGN SERVICES IN THE USA",
      description: (
        <>
          <p className="font-semibold text-black">A Cover That Stops the Scroll</p>
          <p>
            NexiFire Publishing offers book cover design services for authors who want more than a generic template. Our team creates custom book cover design solutions that are built around your genre, audience, and publishing goals. Whether you need an ebook cover, a paperback layout, or a full hardcover jacket, every design is created to help your book look credible, competitive, and ready for the market.
          </p>
        </>
      ),
      buttonLabel: "Start the Design Process",
      buttonHref: "/contact",
    },
    introduction: {
      eyebrow: "Cover Design Services",
      title: "Every Format, Designed for The Way Your Book Will Be Sold",
      description: (
        <div className="space-y-3">
          <p>
            Different formats need different design decisions, both visually and technically. At NexiFire Publishing, our professional book cover design process helps authors get the exact files they need for the platforms and formats they plan to use.
          </p>
          <p>We design:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Ebook Cover Design</li>
            <li>Paperback Front Cover, Back Cover and Spine</li>
            <li>Hardcover Dust Jacket Design</li>
            <li>Kindle Book Cover Design</li>
            <li>Amazon KDP Cover Design</li>
            <li>3D Book Mockup Design</li>
            <li>Book Series Cover Design</li>
            <li>Back Cover and Blurb Layout</li>
            <li>Cover Illustration Services where required</li>
          </ul>
          <p>
            Our book cover designers for self publishers understand that a cover has to do two jobs at once: attract attention and meet the requirements of its intended publishing platform.
          </p>
        </div>
      ),
      imageSrc: "/0eee94f7-4643-4e46-8b95-cc9232497a79 1 (1).webp",
    },
    process: {
      badgeText: "How it works",
      title: "From Your Vision to Your Finished Cover",
      description: "",
      steps: [
        {
          number: "01",
          title: "Share Your Vision",
          description:
            "Tell us about your book, genre, audience, and visual preferences. We review your brief and any references you provide.",
        },
        {
          number: "02",
          title: "Explore Original Concepts",
          description:
            "Our book cover designers develop creative directions around your manuscript, genre, and market positioning.",
        },
        {
          number: "03",
          title: "Refine the Chosen Design",
          description:
            "We refine your selected concept through feedback, adjusting typography, imagery, and composition to reflect your vision.",
        },
        {
          number: "04",
          title: "Final Delivery",
          description:
            "Receive approved digital and print-ready PDF files for your selected book formats and publishing platforms.",
        },
      ] satisfies OurProcessStep[],
    },
    whyChoose: {
      badgeText: "Why Authors Choose NexiFire for Cover Design",
      title: "Designers Who Think Beyond Aesthetics",
      description:
        "A strong cover should not just look attractive. It should communicate genre, tone, and quality in a single glance. Our team approaches every book cover design service with both creativity and market awareness.",
      reasons: [
        {
          title: "Genre-Aware Cover Development",
          description:
            "We explore comparable covers and reader expectations so your design feels relevant without losing its individuality.",
        },
        {
          title: "No Premade Templates",
          description:
            "Every custom book cover design is developed around your project rather than simply placing your title into an existing template.",
        },
        {
          title: "Platform-Ready File Preparation",
          description:
            "We account for trim size, bleed, spine dimensions, and other format requirements when preparing files for selected platforms.",
        },
        {
          title: "Real Collaboration, Not Just Order Taking",
          description:
            "When you hire a book cover designer through NexiFire Publishing, your feedback helps shape the design from concept to approval.",
        },
      ] satisfies WhyChooseReason[],
    },
    publishBanner: {
      eyebrow: "",
      title: "Give Your Book the Cover It Deserves",
      description:
        "Tell us about your story, genre, and visual preferences. Our design team will help you explore original concepts that reflect your book and publishing goals.",
      buttonLabel: "Get My Cover Concepts",
      buttonHref: "/contact",
      backgroundImageSrc: "/Frame 2147225868.webp",
      backgroundAlt: "Book cover design banner",
    },
    imageDesc: {
      badgeText: "Why your cover matters",
      title: "Your Cover Tells a Story Before Your First Page",
      paragraphs: [
        "Whether readers discover your book on Amazon, Apple Books, or a bookstore shelf, its cover creates an immediate impression. The right imagery, color palette, and typography communicate your genre and give readers a reason to take a closer look.",
        "At NexiFire Publishing, our book cover design services go beyond decoration. We consider comparable titles, visual hierarchy, readability at thumbnail size, and the emotional tone of your manuscript. The goal is a cover that feels distinctive, relevant, and true to the book behind it.",
        "Need an ebook cover design, a paperback full wrap cover, or a hardcover dust jacket? We prepare your design for the selected formats, with attention to the technical details that matter during publication.",
      ],
      listItems: [
        "Genre research and competitive visual benchmarking",
        "Original cover concepts based on your brief",
        "Custom typography for tone and readability",
        "Front cover, back cover and spine layouts for selected print formats",
        "Print-ready PDF files for approved print editions",
        "3D book mockup options for marketing and social media",
        "Cover revisions within the agreed project scope",
        "Optional cover illustration support where needed",
      ],
      imageSrc: "/Rectangle 23834 (5).webp",
      imageAlt: "Book cover design showcase",
      reverse: true,
      footnote:
        "Revision rounds and additional formats depend on your chosen package and agreed scope.",
      buttonLabel: "Start My Cover Design",
      buttonHref: "/contact",
    },
    whoWeServe: {
      badgeText: "",
      title: "A Cover Designed for Your Genre And Your Readers",
      description:
        "Every genre has its own visual language. Our book cover design artists consider imagery, composition, and typography to develop a genre-specific cover that reflects your story and speaks to the readers you want to reach.",
      genres: [
        "Fiction & Thriller",
        "Romance & Fantasy",
        "Business & Nonfiction",
        "Children’s Book Cover Designs",
        "Memoir & Biography",
        "Self-Help & Wellness",
        "Academic & Educational Titles",
        "Poetry Book Cover Design",
        "Comic Book Cover Design",
      ],
    },
    whatsIncluded: {
      badgeText: "Package inclusions",
      title: "What Every Cover Design Package Includes",
      description: (
        <div className="space-y-3">
          <p>
            No matter which package you choose, our goal is to give you a cover that feels custom, professional, and ready for the next step in your publishing journey.
          </p>
          <p>Every package includes:</p>
        </div>
      ),
      items: [
        { label: "An original custom book cover design" },
        { label: "Genre and market research before concept development" },
        { label: "Professionally structured layout and typography" },
        { label: "Files prepared for the selected book format" },
        { label: "Print-ready export preparation where applicable" },
        { label: "A dedicated design point of contact" },
        { label: "Clear revision rounds within project scope" },
        { label: "Transparent communication and flat-rate project pricing" },
        { label: "Optional cover mockup or 3D book mockup" },
        { label: "Platform-conscious preparation for common KDP specifications" },
      ],
      imageSrc: "/Rectangle 23830.webp",
      imageAlt: "Book cover design deliverables",
      iconSrc: "/Mask group.webp",
    },
    faqs: {
      badgeText: "Frequently asked questions",
      title: "YOUR BOOK COVER DESIGN QUESTIONS, ANSWERED",
      items: [
        {
          question: "01. How much does book cover design cost in the USA?",
          answer:
            "The book cover design cost depends on the format, complexity, and whether your project needs custom illustration, typography-heavy design, or a full wrap layout. At NexiFire Publishing, our book cover design pricing is based on the scope of your project, the number of formats required, and the level of customization involved.",
        },
        {
          question: "02. Why should I hire a professional book cover designer?",
          answer:
            "If you want your book to compete seriously in the market, working with a professional book cover designer can make a major difference. A professional cover improves credibility, genre recognition, readability, and overall buyer confidence.",
        },
        {
          question: "03. What is the difference between an ebook cover and a print cover?",
          answer:
            "An ebook cover design generally consists of a front cover, while a print edition may require a full wrap cover with a back cover and spine. Print covers also need dimensions based on trim size, page count, and binding specifications.",
        },
        {
          question: "04. Will my NexiFire cover work with Amazon KDP and print requirements?",
          answer:
            "We prepare designs with common platform needs in mind, including KDP cover specs for supported formats. Final file requirements may vary depending on trim size, page count, and platform updates, so we prepare files accordingly during production.",
        },
        {
          question: "05. What makes a strong book cover in today\u2019s market?",
          answer:
            "A strong cover combines good hierarchy, effective typography, genre-appropriate styling, and clear visual communication. The best professional book cover design makes your book feel trustworthy and appealing before the reader knows anything else about it.",
        },
        {
          question: "06. How many cover revisions are included?",
          answer:
            "Our cover projects include planned cover revisions within the agreed scope. The exact number may vary by package, but we build revision rounds into the process so authors can refine the design with confidence.",
        },
        {
          question: "07. Do you design covers for book series?",
          answer:
            "Yes. Our book cover designers can create a consistent visual system for multi-book projects, helping your series feel cohesive while still giving each title its own identity.",
        },
        {
          question: "08. Can I bundle cover design with formatting or publishing services?",
          answer:
            "Absolutely. NexiFire Publishing offers connected support across design, formatting, and publishing. If you need more than a standalone book cover design service, we can also help with interior formatting, self-publishing support, and related production services.",
        },
      ],
      sidebarTitle: "WANT A BETTER FIRST IMPRESSION FOR YOUR BOOK?",
      sidebarDescription:
        "Speak with the NexiFire team about your book, your design goals, and the right cover format for your release.",
      sidebarButtonLabel: "Contact Us",
      sidebarButtonHref: "/contact",
    },
    testimonials: {
      badgeText: "Author experiences",
      title: "What Authors Say About Their NexiFire Book Cover",
      description: "",
      buttonLabel: "View All Reviews",
      buttonHref: "#",
      testimonials: [
        {
          quote:
            "“I had tried a low-cost cover before, and it looked generic the moment I uploaded it. NexiFire’s team took the time to understand my book and created something that actually felt like it belonged in my genre.”",
          name: "Hannah Paul",
          role: "Fiction Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“I needed a hardcover jacket that looked professional enough to sit beside traditionally published books. The final design felt clean, polished, and ready for the market.”",
          name: "Oliver Daniel",
          role: "Nonfiction Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
          featured: false,
          showAvatar: true,
        },
        {
          quote:
            "“My children’s book needed a cover that felt warm, playful, and professional at the same time. The design team got that balance right, and the final result matched the tone of the story beautifully.”",
          name: "Grace Blackford",
          role: "Children’s Book Author",
          avatarSrc:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
          featured: true,
          showAvatar: true,
        },
      ],
    },
    contact: {
      title: "Ready to Publish Your Book?",
      description:
        "Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you\u2019ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs.",
    },
  },
};

export const publishingServiceSlugs = Object.keys(publishingServicePageData).filter(
  (slug) => slug !== "book-editing" && slug !== "audio-book",
);
