"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import TextFluxUnveil from "./TextFluxUnveil";
import styles from "./OurProcess.module.css";

export type OurProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type OurProcessProps = {
  badgeText?: string;
  title: string;
  description: string;
  steps: OurProcessStep[];
  layout?: "grid" | "open-circle";
};

const ProcessCard = ({ step }: { step: OurProcessStep }) => (
  <article className={styles.card}>
    <Image
      src="/Frame 344.webp"
      alt=""
      width={80}
      height={80}
      className={styles.pin}
    />
    <div className={styles.paper}>
      <p className={styles.number}>{step.number}</p>
      <h3 className={styles.stepTitle}>{step.title}</h3>
      <p className={styles.stepDescription}>{step.description}</p>
    </div>
  </article>
);

const StepConnector = () => (
  <svg
    className={styles.connector}
    viewBox="0 0 148 160"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M2 4C61 19 118 69 146 156"
      fill="none"
      stroke="#ffa074"
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray="14 13"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

const stepButtonClass =
  "grid size-11 place-items-center rounded-full bg-white text-xl text-[#B24002] shadow-md transition-colors hover:bg-[#f6eee8]";

export default function OurProcess({
  badgeText,
  title,
  description,
  steps,
  layout = "grid",
}: OurProcessProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeIndex = steps.length ? currentIndex % steps.length : 0;
  const activeStep = steps[activeIndex];
  const fourColumns = layout === "grid" && steps.length === 4;

  return (
    <section className="scroll-mt-24 bg-[#fffaf6] px-4 sm:px-6 md:px-10 lg:px-16 xl:scroll-mt-32">
      <div className="mx-auto max-w-[1640px]">
        <div className="mx-auto max-w-[1260px] text-center">
          {badgeText && (
            <div className="mx-auto mb-3 w-fit rounded-[8px] bg-[#b2400214] px-4 py-2 text-sm text-black sm:px-5 sm:text-base">
              <TextFluxUnveil text={badgeText} />
            </div>
          )}
          <h2 className="project-h2 block w-full max-w-full">{title}</h2>
          <p className="mx-auto mt-4 max-w-[1050px] text-base leading-6 text-[#726c69] sm:text-lg">
            {description}
          </p>
        </div>

        {activeStep && (
          <div className="mx-auto mt-12 max-w-md md:hidden">
            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              aria-live="polite"
            >
              <ProcessCard step={activeStep} />
            </motion.div>
            {steps.length > 1 && (
              <div className="mt-5 flex items-center justify-center gap-4">
                <button
                  type="button"
                  className={stepButtonClass}
                  onClick={() => setCurrentIndex((current) => (current - 1 + steps.length) % steps.length)}
                  aria-label="Previous step"
                >
                  <span aria-hidden="true">‹</span>
                </button>
                <span className="text-sm text-[#4f4f4f]">
                  {activeIndex + 1} / {steps.length}
                </span>
                <button
                  type="button"
                  className={stepButtonClass}
                  onClick={() => setCurrentIndex((current) => (current + 1) % steps.length)}
                  aria-label="Next step"
                >
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            )}
          </div>
        )}

        <ol
          role="list"
          className={`${styles.steps} ${fourColumns ? styles.fourColumns : ""}`}
        >
          {steps.map((step, index) => (
            <li className={styles.step} key={step.number}>
              <ProcessCard step={step} />
              {index < steps.length - 1 && <StepConnector />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
