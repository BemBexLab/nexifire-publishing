"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { MdOutlineArrowOutward } from "react-icons/md";
import TextFluxUnveil from "./TextFluxUnveil";

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const backgroundVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.06,
  },
  visible: {
    opacity: 0.9,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headingClusterVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

const headingRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const servicesGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.18,
    },
  },
};

const serviceCardVariants: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    y: 40 + (index % 2) * 10,
    x: index % 2 === 0 ? -18 : 18,
    rotate: index % 2 === 0 ? -2.5 : 2.5,
    scale: 0.94,
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.82,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const serviceCardContentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const serviceCardTextVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const bannerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 44,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const bannerContentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const ctaVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const transparentIcon =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

const services = [
  {
    iconSrc: "/image 2.webp",
    title: "Manuscript Development & Ghostwriting Support",
    description:
      "Have a story in mind but aren't sure how to finish it? Our professional ghostwriters help develop your ideas, strengthen your manuscript, and preserve the voice that makes your story yours.",
  },
  {
    iconSrc: "/image 2 (1).webp",
    title: "Professional Editing & Proofreading",
    description:
      "Our self publishing editing services help improve your manuscript's clarity, structure, grammar, and readability. From developmental editing to final proofreading, we refine your writing without losing your individual style.",
  },
  {
    iconSrc: "/image 2 (2).webp",
    title: "Interior Formatting for Print, Hardcover & eBook",
    description:
      "We prepare your manuscript for digital and print publication with carefully designed layouts, consistent typography, and formatting aligned with your selected publishing platform's requirements.",
  },
  {
    iconSrc: "/image 2 (3).webp",
    title: "Custom Book Cover Design & Illustration",
    description:
      "Give readers a reason to pick up your book. Our designers create custom book covers and illustrations that reflect your story, complement your genre, and appeal to your intended audience.",
  },
  {
    iconSrc: "/image 2 (4).webp",
    title: "ISBN Assignment & U.S. Copyright Office Registration",
    description:
      "We assist with ISBN assignment, barcode generation, and U.S. copyright registration, helping you understand the requirements for identifying your book and protecting your intellectual property.",
  },
  {
    iconSrc: "/image 2 (5).webp",
    title: "Print-on-Demand, Hardcover, Paperback & eBook Production",
    description:
      "Publish your book in the formats your readers prefer. Our print-on-demand and eBook publishing solutions support paperback, hardcover, and digital editions without requiring large upfront print orders.",
  },
  {
    iconSrc: "/image 2 (6).webp",
    title: "Audiobook Narration & Production",
    description:
      "Give your story another way to reach readers. We coordinate professional narration, audio editing, and mastering to prepare your audiobook for selected digital distribution platforms.",
  },
  {
    iconSrc: "/image 2 (7).webp",
    title: "Book Translation Into Multiple Languages",
    description:
      "Reach readers beyond English-speaking markets. Our book translation services help adapt your manuscript into additional languages while respecting its original meaning, tone, and cultural context.",
  },

  {
    iconSrc: "/image 2.webp",
    title:
      "Digital Distribution to Amazon, Audible, Apple Books & More",
    description:
      "Our self published book distribution services help make your book available through Amazon, Apple Books, Kobo, Barnes & Noble, Audible, and other eligible retail and distribution channels.",
  },
  {
    iconSrc: "/image 2 (1).webp",
    title: "Retail & Bookstore Book Placement",
    description:
      "Take your book beyond online marketplaces. We help authors explore retail distribution and physical bookstore placement opportunities, subject to retailer requirements and acceptance.",
  },
  {
    iconSrc: "/image 2 (2).webp",
    title: "Book Signing Event Coordination",
    description:
      "Connect with readers in person. Our team assists with book signing arrangements, venue outreach, event planning, and promotional materials based on your publishing and marketing goals.",
  },
  {
    iconSrc: "/image 2 (3).webp",
    title: "Book Fair & Exhibition Placement",
    description:
      "Introduce your work to new audiences through relevant book fairs and literary exhibitions. We help identify suitable events and coordinate participation based on availability and eligibility.",
  },
  {
    iconSrc: "/image 2 (4).webp",
    title: "Amazon A+ Content Optimization",
    description:
      "Make your Amazon book listing more engaging with professionally designed A+ Content, compelling visuals, and informative descriptions that help potential readers understand what makes your book worth exploring.",
  },
  {
    iconSrc: "/image 2 (5).webp",
    title: "Social Media Marketing, Reels & Video Content",
    description:
      "Our self publishing marketing services help authors build awareness through targeted social media content, promotional videos, reels, and reader engagement strategies tailored to their books.",
  },
  {
    iconSrc: "/image 2 (6).webp",
    title: "Author Website Design & Setup",
    description:
      "Give your writing a professional home online. We create author websites that showcase your books, introduce your story, connect readers with your work, and support your long-term author brand.",
  },
  {
    iconSrc: "/image 2 (7).webp",
    title: "Times Square Display",
    description:
      "Explore opportunities to showcase your book through digital billboard advertising in Times Square, helping you create a memorable promotional moment for your author brand.",
  },
  {
    iconSrc: "/image 2 (7).webp",
    title: "Amazon Paid Ads",
    description:
      "Reach readers actively searching for books like yours. Our team develops and manages Amazon advertising campaigns based on your genre, target audience, marketing objectives, and advertising budget.",
  },
];

const HomeServices = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <motion.div
          variants={backgroundVariants}
          className="absolute inset-x-0 bottom-[260px] top-0 opacity-90 sm:bottom-[275px] lg:bottom-[320px]"
          style={{
            backgroundImage: "url('/Frame 2147225705 (1).webp')",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
          aria-hidden="true"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        />

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 pb-10 pt-10 sm:px-6 sm:pb-14 md:px-10 md:pt-16 lg:px-16 lg:pb-24 lg:pt-20"
        >
          <motion.div
            variants={headingClusterVariants}
            className="mx-auto flex w-full max-w-[390px] flex-col items-center text-center sm:max-w-[640px] lg:max-w-full"
          >
            <motion.div
              variants={headingRevealVariants}
              className="mx-auto mb-3 flex w-fit items-center justify-center rounded-[8px] px-4 py-2 text-center text-sm text-black sm:px-5 sm:text-base"
              style={{
                background:
                  "linear-gradient(90deg, rgba(178, 64, 2, 0.13) 0%, rgba(178, 64, 2, 0.00) 79.96%)",
              }}
            >
              <TextFluxUnveil text="What We Offer" />
            </motion.div>

            <motion.h2
              variants={headingRevealVariants}
              className="project-h2 block w-full max-w-full text-center sm:max-w-none"
            >
              Full-Service Book Publishing, All in One Company
            </motion.h2>

            <motion.p
              variants={headingRevealVariants}
              className="mt-4 max-w-[350px] text-[#777777] sm:max-w-full sm:text-lg"
            >
              Everything independent authors and self-publishers need to write, publish, distribute, and promote their books, supported by one dedicated publishing team.
            </motion.p>
          </motion.div>

          <motion.div
            variants={servicesGridVariants}
            className="services-scroll-view mt-8 flex w-full max-w-none snap-x snap-mandatory scroll-px-1 gap-3 self-center overflow-x-auto px-1 py-3 sm:mt-10 sm:grid sm:max-w-[760px] sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 md:max-w-[920px] lg:max-w-[1860px] lg:grid-cols-4 lg:gap-5"
          >
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                custom={index}
                variants={serviceCardVariants}
                className="flex w-full min-w-0 snap-start flex-none flex-col rounded-[18px] border border-white/65 bg-white/52 p-4 shadow-[0_10px_26px_rgba(120,92,70,0.08)] backdrop-blur-[4px] sm:h-full sm:w-full sm:min-w-0 sm:max-w-none sm:flex-auto sm:p-6"
                whileHover={{
                  y: -8,
                  scale: 1.015,
                  boxShadow: "0 18px 36px rgba(120,92,70,0.16)",
                }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <motion.div
                  variants={serviceCardContentVariants}
                  className="flex h-full flex-col"
                >
                  <motion.div variants={serviceCardTextVariants}>
                    <Image
                      src={service.iconSrc || transparentIcon}
                      alt=""
                      width={52}
                      height={52}
                      sizes="52px"
                      className="h-[52px] w-[52px] object-contain"
                    />
                  </motion.div>
                  <motion.h3
                    variants={serviceCardTextVariants}
                    className="mt-3 min-h-[40px] text-base font-semibold leading-tight text-[#282828] sm:mt-6 sm:min-h-0 sm:text-lg"
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p
                    variants={serviceCardTextVariants}
                    className="mt-2 text-sm leading-[1.55] text-[#444444]"
                  >
                    {service.description}
                  </motion.p>
                </motion.div>
              </motion.article>
            ))}
          </motion.div>

          <div className="mt-12 flex w-full flex-col items-center sm:mt-14 lg:mt-16">
            <motion.div
              variants={bannerVariants}
              className="relative mt-12 w-full max-w-[360px] overflow-hidden rounded-[18px] border border-black/10 sm:mt-14 sm:max-w-[760px] lg:mt-16 lg:max-w-[1120px]"
              style={{
                backgroundImage: "url('/Frame 417.webp')",
                backgroundPosition: "center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.58)_44%,rgba(0,0,0,0.18)_100%)] lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.54)_32%,rgba(0,0,0,0.16)_62%,rgba(0,0,0,0.02)_100%)]" />
              <div className="relative z-10 flex min-h-[280px] w-full items-end px-5 py-6 sm:min-h-[320px] sm:px-8 sm:py-8 lg:min-h-[384px] lg:items-center lg:px-10">
                <motion.div
                  variants={bannerContentVariants}
                  className="max-w-[400px] text-white sm:max-w-[809px]"
                >
                  <motion.p
                    variants={itemVariants}
                    className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-white/80 sm:text-base"
                  >
                    Why Self-Publishing Wins Today
                  </motion.p>
                  <motion.h3
                    variants={headingRevealVariants}
                    className="text-[1.8rem] font-light uppercase leading-[1.03] tracking-wide sm:text-[2.2rem] lg:text-[2.8rem]"
                  >
                    Your Story Doesn't Need a Publisher's Permission
                  </motion.h3>

                  <motion.p
                    variants={headingRevealVariants}
                    className="mt-4 text-sm leading-[1.55] text-white sm:mt-5 sm:text-base"
                  >
                    Traditional publishing can involve lengthy submission processes, editorial restrictions, and contractual royalty arrangements. Self-publishing gives you greater freedom over your book, its release, and its future. <br /> At NexiFire Publishing, we help you explore the best self publishing options for your manuscript, with professional production, flexible distribution, and the freedom to publish on your own terms.
                  </motion.p>

                  <motion.a
                    variants={ctaVariants}
                    href="/contact"
                    className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[linear-gradient(90deg,#B24002_0%,#FF5B01_100%)] px-5 py-3 text-sm font-light text-white transition hover:brightness-[0.98] sm:w-fit sm:text-base"
                  >
                    Submit Your Manuscript
                    <span className="ml-2 text-lg leading-none">
                      <MdOutlineArrowOutward />
                    </span>
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <style jsx global>{`
        .services-scroll-view {
          -webkit-overflow-scrolling: touch;
          touch-action: pan-x pan-y;
        }

        @media (max-width: 639px) {
          .services-scroll-view {
            scrollbar-width: thin;
            scrollbar-color: rgba(178, 64, 2, 0.72) rgba(178, 64, 2, 0.14);
          }


          .services-scroll-view::-webkit-scrollbar {
            height: 5px;
          }

          .services-scroll-view::-webkit-scrollbar-track {
            background: rgba(178, 64, 2, 0.14);
            border-radius: 999px;
          }

          .services-scroll-view::-webkit-scrollbar-thumb {
            background: rgba(178, 64, 2, 0.72);
            border-radius: 999px;
          }



        }
      `}</style>
    </>
  );
};

export default HomeServices;
