import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import titleImg from "../../assets/nitro-bacground.png";
import CanScene from "./CanScene";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "./SocialIcons";

const socials = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "X", href: "#", Icon: XIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
];

const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export default function Hero() {
  const reduceMotion = useReducedMotion() ?? false;
  const titleRef = useRef<HTMLHeadingElement>(null); // the can centres itself on this

  return (
    <section className="relative w-full overflow-hidden bg-[radial-gradient(55%_40%_at_50%_72%,#1b1b1b_0%,var(--color-background)_70%)]">
      {/* Stage: title image + 3D can, laid out as % of the 1920px Figma frame */}
      <div className="relative mx-auto aspect-[1920/760] w-[min(100%,var(--container-width))] max-[650px]:aspect-[1/0.6]">
        <motion.h1
          ref={titleRef}
          className="absolute top-[33.8%] left-[8.85%] w-[86%] leading-none max-[650px]:top-[20%] max-[650px]:left-[4%] max-[650px]:w-[92%]"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <img
            src={titleImg}
            alt="Nitro"
            draggable={false}
            className="h-auto w-full select-none"
          />
        </motion.h1>

        <div
          role="img"
          aria-label="Nitro zero sugar energy drink can"
          className="pointer-events-none absolute inset-0 z-20"
        >
          <CanScene reduceMotion={reduceMotion} anchorRef={titleRef} />
        </div>
      </div>

      {/* Bottom row */}
      <motion.div
        className="mx-auto grid w-[min(1745px,calc(100%_-_40px))] grid-cols-1 items-center justify-items-start gap-7 pt-6 pb-10 md:w-[min(1745px,calc(100%_-_64px))] md:grid-cols-[1fr_auto_1fr] md:justify-items-stretch md:pt-[clamp(24px,4vw,70px)] md:pb-[clamp(40px,8vw,150px)]"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.7 }}
      >
        <p className="max-w-[440px] text-[13px] leading-relaxed uppercase">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac.
        </p>

        <div className="flex gap-4 md:gap-[30px]">
          <a
            href="#shop"
            className="flex h-[42px] w-[130px] items-center justify-center border border-[#8a8a8a] bg-yellow-400 text-xs font-medium text-black-500 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-black focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent md:w-[148px]"
          >
            Buy Now
          </a>
          <a
            href="#about"
            className="flex h-[42px] w-[130px] items-center justify-center border border-[#8a8a8a] bg-transparent text-xs font-medium text-white transition-all duration-300 hover:border-white hover:bg-black-600 hover:text-yellow-600 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent md:w-[148px]"
          >
            More info
          </a>
        </div>

        <ul className="flex gap-7 md:justify-self-end">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-accent text-accent transition-colors hover:bg-accent hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
