import { useEffect, useRef, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";

// Export each can from Figma as a transparent PNG and name them like this:
import engCan from "../../assets/products/can-eng.png";
import redCan from "../../assets/products/can-red.png";
import greenCan from "../../assets/products/can-green.png";
import skyCan from "../../assets/products/can-sky.png";
import blueCan from "../../assets/products/can-blue.png";

/*
  Section 3 — built from the 1920 x 1098 Figma frame (navbar = 76px of it,
  so the stage is 1920 x 1022).

  lg and up : Figma artboard. Every can is positioned by its CENTRE x and its
              top edge, both in % of the stage, and sized in cqw
              (1cqw = 1% of the stage width), so it all scales as one piece.
  below lg  : swipeable snap carousel, opens centred on the featured can.

  Numbers below come from your Figma values:
    x     = (left + width / 2) / 1920 * 100
    y     = (top - 76) / 1022 * 100
    w     = width / 1920 * 100
    gap   = (info top - can bottom) / 1920 * 100
    shift = (info centre - can centre) / 1920 * 100
    scale = can width / green can width   (used by the carousel only)
*/

type Product = {
  name: string;
  price: string;
  img: string;
  x: number;
  y: number;
  w: number;
  gap: number;
  shift: number;
  scale: number;
  glow: string; // hover glow colour
};

const products: Product[] = [
  { name: "Nitro Eng",   price: "10.58", img: engCan,   x: 10.63, y: 30.9, w: 8.73,  gap: 2.4,  shift: 0.16, scale: 0.653, glow: "#f0a800" },
  { name: "Nitro Red",   price: "11.00", img: redCan,   x: 29.48, y: 23.1, w: 10.31, gap: 2.4,  shift: 0.73, scale: 0.772, glow: "#e03a3a" },
  { name: "Nitro Green", price: "12.00", img: greenCan, x: 50,    y: 12.4, w: 13.37, gap: 1.85, shift: 0.21, scale: 1,     glow: "#E0E600" },
  { name: "Nitro Sky",   price: "11.00", img: skyCan,   x: 72.24, y: 23.1, w: 10.31, gap: 2.4,  shift: 0,    scale: 0.772, glow: "#36c9ee" },
  { name: "Nitro Blue",  price: "10.58", img: blueCan,  x: 89.47, y: 30.9, w: 8.73,  gap: 2.4,  shift: 0,    scale: 0.653, glow: "#4a4bff" },
];

const FEATURED = 2; // Nitro Green
const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export default function Products() {
  const reduceMotion = useReducedMotion() ?? false;
  const list = useRef<HTMLUListElement>(null);

  // Carousel only: start with the featured can centred
  useEffect(() => {
    const el = list.current;
    if (!el || el.scrollWidth <= el.clientWidth) return; // desktop: list is display:contents
    const item = el.children[FEATURED] as HTMLElement;
    el.scrollLeft = item.offsetLeft - (el.clientWidth - item.clientWidth) / 2;
  }, []);

  return (
    <section
      id="shop"
      className="relative w-full overflow-hidden bg-[radial-gradient(45%_55%_at_50%_50%,#1f1f1f_0%,var(--color-background)_72%)] py-14 lg:py-0"
    >
      <h2 className="sr-only">Nitro flavours</h2>

      <div className="@container relative mx-auto w-[min(100%,var(--container-width))] lg:aspect-[1920/1022]">
        <ul
          ref={list}
          role="list"
          className="flex snap-x snap-mandatory items-end gap-6 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-10 lg:contents [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p, i) => {
            const vars = {
              "--x": `${p.x}%`,
              "--y": `${p.y}%`,
              "--w": `${p.w}cqw`,
              "--gap": `${p.gap}cqw`,
              "--shift": `${p.shift}cqw`,
              "--s": p.scale,
              "--glow": p.glow,
            } as CSSProperties;

            return (
              <motion.li
                key={p.name}
                style={vars}
                className="group flex w-[180px] shrink-0 snap-center flex-col items-center sm:w-[210px] lg:absolute lg:top-(--y) lg:left-(--x) lg:w-auto lg:shrink lg:-translate-x-1/2"
                initial={reduceMotion ? false : { opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                // featured can first, then outward
                transition={{ duration: 0.8, ease, delay: Math.abs(i - FEATURED) * 0.12 }}
              >
                <img
                  src={p.img}
                  alt={`${p.name} energy drink can`}
                  loading="lazy"
                  draggable={false}
                  className="h-auto w-[calc(var(--s)*85%)] select-none transition-[translate,filter] duration-500 ease-out group-hover:-translate-y-2 group-hover:drop-shadow-[0_0_28px_var(--glow)] lg:w-(--w)"
                />

                <div className="mt-5 flex flex-col items-center gap-[3px] text-center lg:mt-(--gap) lg:translate-x-(--shift)">
                  <h3 className="font-display text-xl leading-tight font-extrabold text-white uppercase italic lg:text-[max(13px,1.25cqw)]">
                    {p.name}
                  </h3>
                  <p className="text-sm text-[#b5b5b5] lg:text-[max(11px,0.83cqw)]">High intensity</p>
                  <p className="text-[22px] font-semibold text-white lg:text-[max(15px,1.5cqw)]">
                    {p.price} $
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}