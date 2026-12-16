"use client";

import Image from "next/image";
import heroEllipse from "../public/Ellipse 19.webp";
import React from "react";
import TextFluxUnveil from "./TextFluxUnveil";
import { motion, Variants } from "motion/react";
import { MdOutlineArrowOutward } from "react-icons/md";
import styles from "./HomeHero.module.css";

const heroTitle = "Professional Self Publishing Services. Your Book. Your Rights. Your Success.";
const heroDescription =
  "You've put your heart into writing your book. Now let us help you publish it the right way. NexiFire Publishing is a full-service self publishing company that takes care of everything from manuscript preparation to worldwide book distribution, while you retain ownership, creative control, and your author royalties.";

const heroBooks = [
  {
    src: "/hero-books/fresh-paths.webp",
    alt: "FreshPathsUnfolding",
  },
  {
    src: "/hero-books/unfolding-integration.webp",
    alt: "The Book of Unfolding Integration",
  },
  {
    src: "/hero-books/the-labyrinth.webp",
    alt: "The Labyrinth",
  },
  {
    src: "/hero-books/bees-colony.webp",
    alt: "The Bee's Colony",
  },
  {
    src: "/hero-books/lottery-killer.webp",
    alt: "The Lottery Killer",
  },
];

const heroLogos = [
  { src: "/clients/logo01.webp", alt: "Client logo 1" },
  { src: "/clients/logo02.webp", alt: "Client logo 2" },
  { src: "/clients/logo03.webp", alt: "Client logo 3" },
  { src: "/clients/logo04.webp", alt: "Client logo 4" },
  { src: "/clients/logo05.webp", alt: "Client logo 5" },
  { src: "/clients/logo08.webp", alt: "Client logo 8" },
  { src: "/clients/logo09.webp", alt: "Client logo 9" },
  { src: "/clients/logo10.webp", alt: "Client logo 10" },
  { src: "/clients/logo11.webp", alt: "Client logo 11" },
  { src: "/clients/logo12.webp", alt: "Client logo 12" },
  { src: "/clients/logo13.webp", alt: "Client logo 13" },
  { src: "/clients/logo14.webp", alt: "Client logo 14" },
  { src: "/clients/logo15.webp", alt: "Client logo 15" },
  { src: "/clients/logo16.webp", alt: "Client logo 16" },
];

const HeroAccent = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="202"
      height="202"
      viewBox="0 0 202 202"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        opacity="0.1"
        d="M108.053 200.897C116.189 196.274 123.857 192.356 131.097 189.184L127.487 194.017C122.86 200.209 115.107 202.686 108.053 200.897ZM69.5266 173.872C74.1842 172.173 78.8531 169.807 83.4992 166.671C112.952 146.793 137.284 133.421 157.73 127.78C165.446 125.65 172.587 124.627 179.231 124.767L159.783 150.794C157.557 151.239 155.287 151.782 152.974 152.42C134.029 157.648 112.013 169.298 86.098 186.254L69.5266 173.872ZM32.309 146.062C49.6808 152.176 68.7708 151.989 87.5123 139.34C116.965 119.462 141.298 106.09 161.743 100.448C175.436 96.67 187.319 96.3733 197.823 99.882C197.807 99.9045 197.791 99.928 197.774 99.9505L181.257 122.056C173.745 121.643 165.677 122.693 156.988 125.091C136.083 130.86 111.437 144.451 81.9396 164.36C76.9152 167.751 71.8641 170.207 66.8269 171.854L32.309 146.062ZM88.4777 188.032C113.939 171.434 135.389 160.165 153.716 155.108C154.902 154.781 156.075 154.481 157.234 154.206L134.402 184.762C125.163 188.511 115.26 193.509 104.616 199.652C103.543 199.137 102.504 198.513 101.515 197.774L88.4777 188.032ZM4.72139 100.139C10.0241 104.516 15.7258 108.57 21.7303 111.996C42.6213 123.915 67.3643 128.318 91.5263 112.01C120.979 92.1319 145.312 78.7605 165.757 73.1189C174.117 70.812 181.803 69.8033 188.912 70.1658L194.016 73.98C201.424 79.515 203.516 89.522 199.348 97.4553C188.07 93.5115 175.387 93.7909 161.002 97.7604C140.096 103.529 115.451 117.12 85.9527 137.029C64.2643 151.667 42.0901 148.89 22.6007 138.808L7.44928 127.486C-0.75971 121.352 -2.44138 109.725 3.6926 101.516L4.72139 100.139ZM19.2701 80.6682C21.4173 82.1023 23.611 83.4662 25.8467 84.7424C46.7736 96.6889 71.5507 101.118 95.7282 84.8217C120.802 67.9212 142.169 55.7308 160.591 49.0042L185.097 67.315C178.794 67.4134 172.112 68.4722 165.016 70.4303C144.11 76.1988 119.465 89.7899 89.9667 109.699C66.9682 125.221 43.4219 121.163 23.1117 109.575C17.2157 106.211 11.6099 102.217 6.3926 97.9022L19.2701 80.6682ZM34.9475 59.6871C54.7982 69.5944 77.6452 72.2274 99.9806 57.1725C114.225 47.5713 127.274 39.4924 139.266 33.0696L157.934 47.0185C139.564 53.9863 118.518 66.0988 94.17 82.5102C71.1578 98.0211 47.5774 93.9378 27.2289 82.3216C25.0936 81.1026 22.9963 79.8004 20.9413 78.4317L34.9475 59.6871ZM51.5591 37.4559C68.1882 42.5989 86.2528 41.801 103.995 29.8424C109.691 26.0027 115.197 22.4068 120.52 19.0621L136.801 31.2277C124.995 37.6177 112.241 45.547 98.4224 54.861C77.3315 69.0769 55.7643 66.8325 36.6445 57.4161L51.5591 37.4559ZM69.8804 12.9364C80.6007 13.8013 91.6811 11.8197 102.706 5.75152L118.127 17.274C113.054 20.4764 107.826 23.8981 102.436 27.5309C85.8912 38.683 69.0522 39.706 53.332 35.0832L69.8804 12.9364ZM73.9804 7.44944C80.1144 -0.759478 91.7412 -2.44161 99.9503 3.69217L100.242 3.91021C90.7344 8.89039 81.1894 10.7316 71.8702 10.2735L73.9804 7.44944Z"
        fill="#FF5B01"
      />
    </svg>
  );
};

const HeroHeadingMark = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="115"
      height="41"
      viewBox="0 0 115 41"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M109.738 40.196C106.935 35.4193 103.405 32.6089 98.3115 30.4576C97.724 29.8541 99.0305 29.9087 99.383 29.8848C102.523 29.7822 105.78 32.1283 108.23 34.1441C104.707 25.9946 99.115 17.1118 91.3732 12.6142C82.5078 7.22497 69.5228 6.81039 62.2094 14.927C66.005 20.5592 68.8698 27.592 67.8589 34.5043C65.7189 43.2756 56.2855 41.5393 53.6684 33.3284C51.547 26.6686 53.349 19.2463 57.2777 13.5507C38.9062 -6.75808 10.9773 1.59174 0.46692 25.2643C0.455133 25.294 0.437427 25.3209 0.414885 25.3434C0.392343 25.366 0.365438 25.3837 0.335814 25.3955C0.30619 25.4073 0.274469 25.413 0.24259 25.4121C0.21071 25.4112 0.179343 25.4039 0.150403 25.3905C0.121315 25.3793 0.0947515 25.3624 0.0722622 25.3408C0.0497729 25.3193 0.03181 25.2934 0.0194226 25.2648C0.00703511 25.2362 0.000471279 25.2054 0.000115497 25.1743C-0.000240189 25.1431 0.00561863 25.1122 0.01735 25.0833C9.96207 -0.2065 39.4416 -9.12439 59.2018 11.2349C64.7222 5.3005 73.4219 3.16711 81.2325 4.58987C95.2594 6.96642 106.054 20.382 109.553 33.635C110.195 32.3088 110.312 30.7818 110.945 29.4567C111.688 27.9062 114.039 25.8017 114.089 27.0264C113.405 28.524 112.838 30.0718 112.391 31.6562C111.912 33.2501 111.42 35.0653 111.016 36.6788L110.947 36.9875L110.205 40.1053C110.195 40.155 110.17 40.2006 110.134 40.2364C110.098 40.2721 110.052 40.2963 110.002 40.306C109.952 40.3157 109.9 40.3104 109.854 40.2908C109.807 40.2713 109.767 40.2383 109.738 40.196ZM57.2264 26.8043C55.7674 36.0429 64.531 40.7951 64.604 31.1371C64.2861 26.3221 62.7837 21.6603 60.2303 17.5658C58.5332 20.3739 57.5054 23.5351 57.2264 26.8043Z"
        fill="#B24002"
      />
    </svg>
  );
};

const heroContainerVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.14,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroTextRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 34,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroTextLineVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

const heroWordRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroBooksFanContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const heroBooksFanVariants: Variants = {
  hidden: (index: number) => {
    const centerOffset = index - (heroBooks.length - 1) / 2;

    return {
      opacity: 0,
      x: centerOffset * 42,
      y: 120 - Math.abs(centerOffset) * 10,
      rotate: centerOffset * 7,
      scale: 0.76,
    };
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const AnimatedText = ({ text }: { text: string }) => (
  <motion.span variants={heroTextLineVariants}>
    {text.split(" ").map((word, index) => (
      <React.Fragment key={index}>
        {index > 0 && " "}
        <motion.span className={styles.word} variants={heroWordRevealVariants} data-hero-word>
          {word}
        </motion.span>
      </React.Fragment>
    ))}
  </motion.span>
);

const HeroButtons = () => (
  <motion.div variants={heroItemVariants} className={styles.actions}>
    <a href="/contact" className={styles.primary}>
      Get My Free Publishing Consultation
      <MdOutlineArrowOutward aria-hidden="true" />
    </a>
    <a href="/pricing-packages" className={styles.secondary}>
      Explore Our Publishing Packages
      <MdOutlineArrowOutward aria-hidden="true" />
    </a>
  </motion.div>
);

const LogoMarquee = () => (
  <div className={styles.logoStrip} aria-label="Featured partner logos">
    <div className={styles.logoWindow}>
      <div className={styles.logoTrack}>
        {[0, 1].map((group) => (
          <div className={styles.logoGroup} key={group} aria-hidden={group === 1}>
            {heroLogos.map((logo) => (
              <div className={styles.logo} key={logo.src}>
                <Image src={logo.src} alt={logo.alt} width={132} height={44} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default function HomeHero() {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [underlineWidth, setUnderlineWidth] = React.useState<number>();

  React.useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const measureLastLine = () => {
      const words = Array.from(heading.querySelectorAll<HTMLElement>("[data-hero-word]"));
      if (!words.length) return;

      const lastLineTop = Math.max(...words.map((word) => word.offsetTop));
      const lastLineWords = words.filter((word) => word.offsetTop === lastLineTop);
      const left = Math.min(...lastLineWords.map((word) => word.offsetLeft));
      const right = Math.max(...lastLineWords.map((word) => word.offsetLeft + word.offsetWidth));
      setUnderlineWidth(Math.round((right - left) * 0.72));
    };

    measureLastLine();
    const observer = new ResizeObserver(measureLastLine);
    observer.observe(heading);

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.hero}>
      <HeroAccent className={styles.leftAccent} />
      <HeroAccent className={styles.rightAccent} />

      <motion.div
        className={styles.intro}
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className={styles.badge} variants={heroTextRevealVariants}>
          <TextFluxUnveil text="NEXIFIRE PUBLISHING" />
        </motion.div>

        <motion.div className={styles.headline} variants={heroTextRevealVariants}>
          <div className={styles.portrait} aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"
              alt=""
              width={84}
              height={84}
            />
            <HeroHeadingMark className={styles.arrow} />
          </div>
          <h1 ref={headingRef} className={styles.title}>
            <AnimatedText text={heroTitle} />
            <Image
              src={heroEllipse}
              alt=""
              preload
              className={styles.underline}
              style={underlineWidth ? { width: underlineWidth } : undefined}
            />
          </h1>
        </motion.div>

        <motion.p className={styles.description} variants={heroTextRevealVariants}>
          {heroDescription}
        </motion.p>

        <HeroButtons />
      </motion.div>

      <div className={styles.stage}>
        <motion.div
          className={styles.books}
          aria-label="Featured books"
          variants={heroBooksFanContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {heroBooks.map((book, index) => (
            <motion.div
              key={book.src}
              custom={index}
              variants={heroBooksFanVariants}
              className={styles.book}
            >
              <Image
                src={book.src}
                alt={book.alt}
                width={700}
                height={1019}
                sizes="(max-width: 639px) 29vw, 17vw"
                loading={index === 2 ? "eager" : "lazy"}
                fetchPriority={index === 2 ? "high" : undefined}
              />
            </motion.div>
          ))}
        </motion.div>
        <LogoMarquee />
      </div>
    </section>
  );
}
