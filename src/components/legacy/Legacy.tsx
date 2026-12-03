import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";

import playerImg from "../../assets/player-hero-image.png";
import canImg from "../../assets/nitro-can.png";

/*
  Section 2 — built from the 1920 x 1098 Figma frame (navbar = 76px of it,
  so the stage is 1920 x 1022).

  md and up : the Figma artboard, positioned in % so it scales as one piece.
  below md  : stacked — player card with the can crossing it, tagline below.

  `cqw` = 1% of the stage width, so type and radius scale with the artboard.
*/

const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

// "PROD / UCING" is split mid-word on purpose, exactly as in the design
const lines = ["SINCE", "2002", "PROD", "UCING"];

const titleVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const lineVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease } },
};

export default function Legacy() {
  const reduceMotion = useReducedMotion() ?? false;
  const stage = useRef<HTMLDivElement>(null);

  // Subtle scroll parallax on the can (moves ±3% of its own width)
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start end", "end start"],
  });
  const canX = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-3%", "3%"]);

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[radial-gradient(60%_50%_at_75%_60%,#141414_0%,var(--color-background)_70%)] py-10 md:py-0"
    >
      <div
        ref={stage}
        className="@container relative mx-auto w-[min(100%,var(--container-width))] px-5 md:aspect-[1920/1022] md:px-0"
      >
        {/* Player card + can (wrapper disappears on md+ so both position against the stage) */}
        <div className="relative md:contents">
          <motion.div
            className="relative aspect-[884/920] w-full overflow-hidden rounded-3xl md:absolute md:top-[4.5%] md:left-[3.33%] md:w-[46.04%] md:rounded-[2.08cqw]"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease }}
          >
            <img
              src={playerImg}
              alt="Footballer dribbling a ball under stadium lights"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </motion.div>

          {/* Can: 1488px wide at left 216px / centre y ≈ 50% in the Figma frame */}
          <div className="pointer-events-none absolute top-[52%] left-1/2 z-10 w-[135%] -translate-x-1/2 -translate-y-1/2 md:top-[49.8%] md:left-[11.25%] md:w-[77.5%] md:translate-x-0">
            <motion.div style={{ x: canX }}>
              <motion.img
                src={canImg}
                alt="Nitro energy drink can"
                draggable={false}
                className="h-auto w-full select-none"
                initial={reduceMotion ? false : { opacity: 0, x: -80, rotate: -2 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, ease, delay: 0.15 }}
              />
            </motion.div>
          </div>
        </div>

        {/* Tagline: 185px type, 594px wide, left 1258px / top 195px in the frame */}
        <motion.h2
          className="mt-10 font-display text-[26cqw] leading-[0.93] font-black tracking-[-0.03em] text-accent italic md:absolute md:top-[11.6%] md:left-[65.5%] md:z-20 md:mt-0 md:w-[30.9%] md:text-[9.64cqw]"
          variants={titleVariants}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="sr-only">Since 2002 producing</span>
          {lines.map((line) => (
            <span key={line} aria-hidden="true" className="-my-[0.06em] block overflow-hidden py-[0.06em]">
              <motion.span variants={lineVariants} className="block whitespace-nowrap">
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>
      </div>
    </section>
  );
}