import { useRef, type ReactNode, type MouseEvent } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useAnimationFrame,
  useVelocity,
} from "framer-motion";
import { useReady } from "./ready";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Titre révélé mot par mot, masque overflow hidden. */
export function SplitText({
  text,
  className = "",
  delay = 0,
  onReady = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  onReady?: boolean;
}) {
  const reduce = useReducedMotion();
  const ready = useReady();
  const words = text.split(" ");
  const go = onReady ? { animate: ready ? "in" : "out" } : { whileInView: "in", viewport: { once: true, amount: 0.4 } };
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial="out"
            {...go}
            variants={{
              out: reduce ? { opacity: 0 } : { y: "110%" },
              in: reduce ? { opacity: 1 } : { y: "0%" },
            }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.06 }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Apparition à l'entrée dans la vue (une seule fois). */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 40,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Parallaxe verticale liée au défilement. */
export function Parallax({ children, speed = 60, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-speed, speed]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Élément attiré par la souris. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  return (
    <motion.div className="inline-block" style={{ x, y }} onMouseMove={move} onMouseLeave={() => (x.set(0), y.set(0))}>
      {children}
    </motion.div>
  );
}

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Bande de texte infinie, vitesse liée au défilement. */
export function Marquee({ items, baseVelocity = -3 }: { items: string[]; baseVelocity?: number }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-25, -50, v)}%`);
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    base.set(base.get() + dir.current * baseVelocity * (delta / 1000) * (1 + Math.abs(f)));
  });
  const row = items.map((t, i) => (
    <span key={i} className="flex items-center gap-[0.4em] pr-[0.4em]">
      <span>{t}</span>
      <span className="text-primary text-[0.5em]">✦</span>
    </span>
  ));
  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-foreground/10 py-6 md:py-10" aria-hidden="true">
      <motion.div className="flex font-display text-[clamp(3rem,10vw,9rem)] leading-none tracking-tight" style={{ x }}>
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  );
}

/** Image cinéma : révélation clip-path, contre-zoom, parallaxe, vignette et grain. */
export function CineImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  sizes = "100vw",
  srcSet,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  srcSet?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  return (
    <motion.div
      ref={ref}
      data-cursor="Voir"
      className={`group relative overflow-hidden bg-surface ${className}`}
      initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <motion.div className="absolute inset-[-10%]" style={{ y }}>
        <motion.img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.04]"
          initial={reduce ? false : { scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        />
      </motion.div>
      <div className="vignette pointer-events-none absolute inset-0" />
    </motion.div>
  );
}

/** Bouton principal : magnétique, remplissage qui monte, flèche qui glisse. */
export function CtaButton({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "ghost" }) {
  const solid = variant === "solid";
  return (
    <Magnetic>
      <a
        href={href}
        className={`group relative inline-flex min-h-[52px] items-center gap-3 overflow-hidden rounded-full px-7 text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
          solid ? "bg-primary text-primary-foreground" : "border border-foreground/25 text-foreground"
        }`}
      >
        <span
          className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-cine group-hover:scale-y-100 ${
            solid ? "bg-foreground" : "bg-primary"
          }`}
        />
        <span className={`relative transition-colors duration-300 ${solid ? "" : "group-hover:text-primary-foreground"}`}>{children}</span>
        <span className="relative h-4 w-4 overflow-hidden">
          <span className={`absolute inset-0 transition-transform duration-300 ease-cine group-hover:translate-x-full ${solid ? "" : "group-hover:text-primary-foreground"}`}>→</span>
          <span className={`absolute inset-0 -translate-x-full transition-transform duration-300 ease-cine group-hover:translate-x-0 ${solid ? "" : "group-hover:text-primary-foreground"}`}>→</span>
        </span>
      </a>
    </Magnetic>
  );
}

/** Petite légende éditoriale : 01 · TITRE */
export function Kicker({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="mb-8 flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-foreground/60">
      <span className="text-primary">{n}</span>
      <span className="h-px w-10 bg-foreground/20" />
      {children}
    </p>
  );
}
