"use client";

import { motion, type Variants } from "motion/react";
import Image from "next/image";
import React from "react";
import TextFluxUnveil from "./TextFluxUnveil";

const checkIcon = "/Mask group.webp";

const ghostwritingServiceItems = [
  "Fiction ghostwriting: character development, plot, dialogue, and pacing.",
  "Memoir ghostwriting services: bring personal experiences and autobiography projects to life with sensitivity and care.",
  "Nonfiction book writing: work with a nonfiction ghostwriter to make complex ideas clear and engaging.",
  "Business book writing: develop your expertise, methods, and insights into a thought leadership book.",
  "Self-help and personal development books: practical lessons for your audience.",
  "Children’s book ghostwriting: age-appropriate storytelling and language.",
  "Ebook ghostwriting services: manuscripts developed for digital readership.",
  "Executive and inspirational books: work with a Christian ghostwriter or a writer familiar with your subject, as appropriate.",
  "Professional and educational writing: nonfiction resources and instructional books; not assessed academic work submitted as someone else’s.",
];

const includedItems = [
  "Dedicated writer and discovery sessions",
  "Author interviews and chapter-by-chapter outline for approval",
  "Manuscript writing in agreed stages",
  "Collaboration and editorial feedback throughout development",
  "Manuscript revisions and refinement within the agreed scope",
  "Signed non-disclosure agreement and contractual intellectual property transfer",
];

const mosaicEase = [0.22, 1, 0.36, 1] as const;

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const introVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const revealItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: mosaicEase,
    },
  },
};

const cardsGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: mosaicEase,
    },
  },
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
};

const CheckItem = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.li variants={revealItemVariants} className="flex items-start gap-3">
      <motion.div
        whileHover={{
          scale: 1.08,
          rotate: -6,
          transition: { duration: 0.18, ease: "easeOut" },
        }}
        className="mt-1 h-[18px] w-[18px] shrink-0"
      >
        <Image
          src={checkIcon}
          alt=""
          width={18}
          height={18}
          className="h-full w-full object-contain"
        />
      </motion.div>
      <span className="text-base leading-[1.5] text-[#444444] sm:text-md">
        {children}
      </span>
    </motion.li>
  );
};

const cardBaseClassName =
  "rounded-[22px] border border-[#EDE4DD] shadow-[0_10px_30px_rgba(60,35,12,0.08)]";

const MosiacCards = () => {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-24">
      <motion.div
        className="mx-auto max-w-[1440px]"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
      >
        <motion.div
          variants={introVariants}
          className="mx-auto max-w-[1090px] text-center"
        >
          <motion.div
            variants={revealItemVariants}
            className="mx-auto mb-6 flex w-fit items-center justify-center rounded-[9px] px-4 py-2 text-sm text-[#4E4741] sm:px-5 sm:text-base"
            style={{
              background:
                "linear-gradient(90deg, rgba(178, 64, 2, 0.10) 0%, rgba(178, 64, 2, 0.00) 82%)",
            }}
          >
            <TextFluxUnveil text="Services and inclusions" />
          </motion.div>

          <motion.h2
            variants={revealItemVariants}
            className="project-h2 leading-[1.04] tracking-[-0.06em]"
          >
            Book Ghostwriting Services Built Around Your Story
          </motion.h2>

        </motion.div>

        <motion.div
          variants={cardsGridVariants}
          className="mt-10 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:mt-14 xl:grid-cols-12 xl:auto-rows-[minmax(150px,auto)] xl:gap-5"
        >
          <motion.div
            variants={cardsGridVariants}
            className="contents"
          >
            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.22, ease: "easeOut" },
              }}
              className={`${cardBaseClassName} flex h-full min-w-0 flex-col bg-[#FFF4EC] p-6 sm:col-span-2 sm:p-7 xl:col-start-1 xl:col-span-7 xl:row-start-1 xl:row-span-2 xl:p-8`}
            >
              <motion.h3
                variants={revealItemVariants}
                className="text-lg font-semibold leading-tight text-[#2E2E2E] sm:text-xl"
              >
                Ghostwriting for every kind of author
              </motion.h3>
              <motion.ul
                variants={listVariants}
                className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2"
              >
                {ghostwritingServiceItems.map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.22, ease: "easeOut" },
              }}
              className={`${cardBaseClassName} flex h-full min-w-0 flex-col bg-[#FFF9F5] p-6 sm:col-span-1 sm:p-7 xl:col-start-8 xl:col-span-5 xl:row-start-1 xl:p-8`}
            >
              <motion.h3
                variants={revealItemVariants}
                className="text-lg font-semibold leading-tight text-[#2E2E2E] sm:text-xl"
              >
                What’s included
              </motion.h3>
              <motion.ul
                variants={listVariants}
                className="mt-6 grid gap-x-6 gap-y-3 2xl:grid-cols-2"
              >
                {includedItems.map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.22, ease: "easeOut" },
              }}
              className={`${cardBaseClassName} flex h-full min-w-0 flex-col justify-between bg-[#2F2925] p-6 sm:col-span-1 sm:p-7 xl:col-start-8 xl:col-span-5 xl:row-start-2 xl:p-8`}
            >
              <motion.h3
                variants={revealItemVariants}
                className="text-lg font-semibold leading-tight text-white sm:text-xl"
              >
                Your Story. Your Voice. Your Ownership.
              </motion.h3>
              <motion.p
                variants={revealItemVariants}
                className="mt-4 text-base leading-[1.6] text-white/85 sm:text-md"
              >
                Your ideas deserve to be protected. Every project begins with a signed confidentiality agreement, ensuring your manuscript remains private. Our professional ghostwriters bring your vision to life while you retain full ownership, copyright, and creative control. Your story, your legacy, your name on the cover.
              </motion.p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={cardsGridVariants}
            className="contents"
          >
            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.22, ease: "easeOut" },
              }}
              className={`${cardBaseClassName} flex h-full min-w-0 flex-col bg-white p-6 sm:col-span-1 sm:p-7 xl:col-start-1 xl:col-span-5 xl:row-start-3 xl:p-8`}
            >
              <motion.h3
                variants={revealItemVariants}
                className="text-lg font-semibold leading-tight text-[#2E2E2E] sm:text-xl"
              >
                Professional Ghostwriting at Transparent Prices
              </motion.h3>
              <motion.p
                variants={revealItemVariants}
                className="mt-4 text-base leading-[1.6] text-[#444444] sm:text-md"
              >
                Great storytelling shouldn't come with unexpected costs. NexiFire Publishing offers affordable book ghostwriting services tailored to your manuscript length, genre, research requirements, and creative goals. With flexible packages, personalized quotes, and transparent pricing, we ensure you understand your investment before we begin writing.
              </motion.p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.22, ease: "easeOut" },
              }}
              className={`${cardBaseClassName} flex h-full min-w-0 flex-col bg-[#FFF4EC] p-6 sm:col-span-1 sm:p-7 xl:col-start-6 xl:col-span-7 xl:row-start-3 xl:p-8`}
            >
              <motion.h3
                variants={revealItemVariants}
                className="text-lg font-semibold leading-tight text-[#2E2E2E] sm:text-xl"
              >
                Why work with a ghostwriter?
              </motion.h3>
              <motion.p
                variants={revealItemVariants}
                className="mt-4 max-w-[760px] text-base leading-[1.6] text-[#444444] sm:text-md"
              >
                If you have ever wondered, “How do I hire a writer for my book?”, NexiFire Publishing can help you take the first step. Our experienced ghostwriters help authors organize years of knowledge, develop creative ideas, overcome writing challenges, and transform unfinished drafts into professionally structured manuscripts. Through personalized collaboration, we help you bring your book to life while preserving your unique perspective and creative ownership.
              </motion.p>
            </motion.div>

          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MosiacCards;
