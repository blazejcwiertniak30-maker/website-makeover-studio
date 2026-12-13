import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useMotionValue } from "framer-motion";
import { EASE } from "./primitives";
import { setReady } from "./ready";
import { SITE } from "@/config/site";

/** Défilement fluide Lenis (désactivé si mouvement réduit). */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let destroy = () => {};
    import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({ lerp: 0.1, anchors: true });
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      destroy = () => lenis.destroy();
    });
    return () => {
      cancelAnimationFrame(raf);
      destroy();
    };
  }, []);
  return null;
}

/** Générique d'ouverture : compteur, nom ligne par ligne, rideau. Une fois par session. */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);
  useEffect(() => {
    const seen = sessionStorage.getItem("lumen-intro") === "1";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      setReady();
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1900);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(done, 200);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  function done() {
    sessionStorage.setItem("lumen-intro", "1");
    setShow(false);
    setTimeout(setReady, 350);
  }
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-background p-6 md:p-12"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="flex justify-between text-[0.7rem] uppercase tracking-[0.3em] text-foreground/60">
            <span>Un film de</span>
            <button onClick={done} className="min-h-11 min-w-11 uppercase tracking-[0.3em] hover:text-primary">
              Passer
            </button>
          </div>
          <div className="font-display text-[clamp(3rem,12vw,10rem)] leading-[0.85] tracking-tight">
            {["Atelier", "Lumen"].map((l, i) => (
              <span key={l} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.15 }}
                >
                  {i === 1 ? <em className="text-primary">{l}</em> : l}
                </motion.span>
              </span>
            ))}
          </div>
          <div className="flex items-end justify-between">
            <span className="text-[0.7rem] uppercase tracking-[0.3em] text-foreground/60">Chargement</span>
            <span className="font-display text-[clamp(4rem,14vw,12rem)] leading-none tabular-nums">{String(n).padStart(3, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Curseur : point + cercle avec inertie. Souris uniquement. */
export function Cursor() {
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState("");
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 28 });
  const sy = useSpring(y, { stiffness: 300, damping: 28 });
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    const mv = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      const c = t?.closest("[data-cursor]");
      setLabel(c?.getAttribute("data-cursor") ?? "");
      setBig(!!t?.closest("a,button,summary,input,textarea,select,label"));
    };
    addEventListener("pointermove", mv);
    return () => {
      removeEventListener("pointermove", mv);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);
  if (!on) return null;
  const size = label ? 88 : big ? 56 : 32;
  return (
    <>
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" style={{ x, y }} />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border border-primary/70 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, backgroundColor: label ? "var(--primary)" : "rgba(0,0,0,0)" }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {label}
      </motion.div>
    </>
  );
}

const LINKS = [
  { href: "#probleme", label: "Le problème" },
  { href: "#concepts", label: "Concepts" },
  { href: "#offre", label: "L’offre" },
  { href: "#methode", label: "Méthode" },
  { href: "#contact", label: "Contact" },
];

/** Navigation : se masque en descendant, revient en remontant. Menu plein écran sur mobile. */
export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const reduce = useReducedMotion();
  useMotionValueEvent(scrollY, "change", (v) => {
    setHidden(v > last.current && v > 200);
    setSolid(v > 40);
    last.current = v;
  });
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid && !open ? "bg-background/70 backdrop-blur-md" : ""}`}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10" aria-label="Navigation principale">
          <a href="#top" className="font-display text-xl tracking-tight">
            Atelier <em className="text-primary">Lumen</em>
          </a>
          <ul className="hidden items-center gap-8 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-foreground/70 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="hidden min-h-11 items-center rounded-full border border-primary/60 px-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground lg:inline-flex">
            Maquette gratuite
          </a>
          <button
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <motion.span className="block h-px w-6 bg-foreground" animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} />
            <motion.span className="block h-px w-6 bg-foreground" animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} />
          </button>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[45] flex flex-col justify-end bg-background px-6 pb-12 pt-24 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.2 : 0.7, ease: EASE }}
          >
            <ul className="space-y-2">
              {LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-1 font-display text-[clamp(2.5rem,12vw,4rem)] leading-tight"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.07 }}
                  >
                    <span className="font-sans text-xs text-primary">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-xs uppercase tracking-[0.3em] text-foreground/60">{SITE.zone}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Grain de film fixe sur tout le site. */
export function Grain() {
  return <div className="grain pointer-events-none fixed inset-0 z-[80]" aria-hidden="true" />;
}
