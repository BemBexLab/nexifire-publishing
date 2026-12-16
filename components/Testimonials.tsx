"use client";

import { motion, type Variants, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import TextFluxUnveil from "./TextFluxUnveil";
import styles from "./Testimonials.module.css";
import { FiArrowUpRight } from "react-icons/fi";

export type TestimonialItem = {
  quote: string;
  name: string;
  role?: string;
  avatarSrc: string;
  featured?: boolean;
  showAvatar?: boolean;
};

export type TestimonialsProps = {
  badgeText?: string;
  title: string;
  description: string;
  buttonLabel?: string;
  buttonHref?: string;
  testimonials: TestimonialItem[];
};

const introEase = [0.22, 1, 0.36, 1] as const;

const introContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const introItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: introEase,
    },
  },
};

const TestimonialCard = ({
  item,
  highlighted,
  scrollable = false,
  animatePosition = false,
}: {
  item: TestimonialItem;
  highlighted?: boolean;
  scrollable?: boolean;
  animatePosition?: boolean;
}) => {
  const isHighlighted = highlighted ?? Boolean(item.featured);

  return (
    <motion.article
      layout={animatePosition ? "position" : undefined}
      transition={
        animatePosition
          ? { layout: { duration: 0.95, ease: introEase } }
          : undefined
      }
      className={`${styles.card} ${isHighlighted ? styles.featured : ""} grid h-full grid-rows-[auto_1fr_auto] min-w-0 gap-y-5 rounded-[16px] p-5 sm:p-7 shadow-[0_18px_34px_rgba(61,38,17,0.09)] lg:gap-y-5 xl:gap-y-6 ${
        isHighlighted
          ? "bg-[linear-gradient(180deg,#C44C00_0%,#BC4C03_100%)] text-white"
          : "bg-[#f8f3ef] text-[#57514d]"
      }`}
    >
      <div
        className={`${styles.quoteMark} text-6xl font-semibold leading-none lg:text-5xl xl:text-6xl ${
          isHighlighted ? "text-white" : "text-[#FF5B01]"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="46"
          height="47"
          viewBox="0 0 58 49"
          fill="none"
        >
          <path
            d="M0 48.8709V31.0226C0 22.8067 2.41667 16.0073 7.25 10.6245C12.2767 5.24165 19.5267 1.70032 29 0.000488281V7.43728C23.2 8.57051 19.0433 10.6953 16.53 13.8117C14.0167 16.7864 12.5667 20.6819 12.18 25.4981H23.2V48.8709H0Z"
            fill={isHighlighted ? "white" : "#FF5B01"}
          />
          <path
            d="M29 48.8709V31.0226C29 22.8067 31.4167 16.0073 36.25 10.6245C41.2767 5.24165 48.5267 1.70032 58 0.000488281V7.43728C52.2 8.57051 48.0433 10.6953 45.53 13.8117C43.0167 16.7864 41.5667 20.6819 41.18 25.4981H52.2V48.8709H29Z"
            fill={isHighlighted ? "white" : "#FF5B01"}
          />
        </svg>
      </div>

      <p
        tabIndex={scrollable ? 0 : undefined}
        className={`${styles.quote} break-words text-base leading-relaxed ${
          isHighlighted ? "text-white" : "text-[#5b5551]"
        }`}
      >
        {item.quote}
      </p>

      <div className={`${styles.author} flex items-center gap-3.5 lg:gap-2.5`}>
        {item.showAvatar === false ? null : (
          <Image
            src={item.avatarSrc}
            alt={item.name}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover lg:h-10 lg:w-10"
          />
        )}
        <div className="min-w-0">
          <div
            className={`text-lg leading-tight lg:text-base ${
              isHighlighted ? "text-[#FFFFFF]" : "text-[#444444]"
            }`}
          >
            {item.name}
          </div>
          {item.role ? (
            <div
              className={`mt-1 text-xs leading-snug ${
                isHighlighted ? "text-white/80" : "text-[#6F6863]"
              }`}
            >
              {item.role}
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
};

const Testimonials = ({
  badgeText,
  title,
  description,
  buttonLabel,
  buttonHref,
  testimonials,
}: TestimonialsProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationStep, setRotationStep] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const count = testimonials.length;
  const activeItem = testimonials[activeIndex % count];
  const layered = count >= 3;
  const dataFeaturedIndex = testimonials.findIndex((item) => item.featured);
  const featuredIndex =
    dataFeaturedIndex >= 0 ? dataFeaturedIndex : Math.min(2, count - 1);
  const otherTestimonials = testimonials
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => index !== featuredIndex);

  useEffect(() => {
    if (!layered || prefersReducedMotion || rotationPaused) return;

    const intervalId = window.setInterval(() => {
      setRotationStep((currentStep) => currentStep + 1);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [layered, prefersReducedMotion, rotationPaused]);

  const otherCount = otherTestimonials.length;
  const pairStart = otherCount
    ? (Math.floor(rotationStep / 3) * 2) % otherCount
    : 0;
  const visibleTestimonials = layered
    ? [
        otherTestimonials[pairStart],
        otherTestimonials[(pairStart + 1) % otherCount],
        { item: testimonials[featuredIndex], index: featuredIndex },
      ]
        .filter(
          (entry): entry is { item: TestimonialItem; index: number } =>
            entry !== undefined && entry.item !== undefined,
        )
        .map((entry, index, entries) =>
          entries[(index + (rotationStep % entries.length)) % entries.length],
        )
    : testimonials.map((item, index) => ({ item, index }));

  return (
    <section
      id="testimonials"
      className={`${styles.section} ${layered ? styles.layered : ""} px-4 py-10 sm:px-6 lg:px-10 lg:py-16`}
    >
      <div className={`mx-auto max-w-[1380px] ${styles.frame}`}>
        <motion.div
          className={`mb-8 max-w-[780px] ${styles.intro}`}
          variants={introContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          {badgeText && (
            <motion.div variants={introItemVariants} className={`mb-3 w-fit rounded-[8px] bg-[#b2400214] px-4 py-2 text-sm text-black sm:px-5 sm:text-base ${styles.badge}`}>
              <TextFluxUnveil text={badgeText} />
            </motion.div>
          )}
          <motion.h2 variants={introItemVariants} className={`project-h2 block w-full max-w-full text-left ${styles.title}`}>
            {title}
          </motion.h2>
          {description && (
            <motion.p variants={introItemVariants} className="mt-4 text-base leading-relaxed text-[#444444] sm:text-lg">
              {description}
            </motion.p>
          )}
          {buttonLabel && buttonHref && (
            <motion.div variants={introItemVariants}>
              <Link href={buttonHref} className="mt-5 inline-flex items-center gap-2 rounded-[8px] bg-[linear-gradient(90deg,#B24002_0%,#FF5B01_100%)] px-4 py-2 text-base text-white transition hover:brightness-[1.03]">
                {buttonLabel} <span aria-hidden="true"><FiArrowUpRight size={25} /></span>
              </Link>
            </motion.div>
          )}
        </motion.div>

        {activeItem && (
          <div className={`mx-auto w-full max-w-xl md:hidden ${styles.mobileCarousel}`}>
            <div aria-live="polite">
              <TestimonialCard
                item={activeItem}
                highlighted={
                  layered ? activeIndex === featuredIndex : activeItem.featured
                }
              />
            </div>
            {count > 1 && (
              <div className={`mt-4 flex items-center justify-center gap-4 ${styles.controls}`}>
                <button type="button" aria-label="Previous testimonial"
                  onClick={() => setActiveIndex((current) => (current - 1 + count) % count)}
                  className="grid size-11 place-items-center rounded-full bg-white text-xl text-[#B24002] shadow-sm hover:bg-[#f6eee8]">
                  <span aria-hidden="true">‹</span>
                </button>
                <span className="text-sm text-[#4f4f4f]">{(activeIndex % count) + 1} / {count}</span>
                <button type="button" aria-label="Next testimonial"
                  onClick={() => setActiveIndex((current) => (current + 1) % count)}
                  className="grid size-11 place-items-center rounded-full bg-white text-xl text-[#B24002] shadow-sm hover:bg-[#f6eee8]">
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            )}
          </div>
        )}

        <div
          className={`hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3 ${styles.cards}`}
          onMouseEnter={() => setRotationPaused(true)}
          onMouseLeave={() => setRotationPaused(false)}
          onFocusCapture={() => setRotationPaused(true)}
          onBlurCapture={() => setRotationPaused(false)}
        >
          {visibleTestimonials.map(({ item, index }) => (
            <TestimonialCard
              key={item.name}
              item={item}
              highlighted={layered ? index === featuredIndex : item.featured}
              scrollable={layered}
              animatePosition={layered}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
