import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { CineImage, CtaButton, EASE, Kicker, Marquee, Parallax, Reveal, SplitText } from "@/components/cine/primitives";
import { MAINTENANCE, OFFERS, SITE } from "@/config/site";
import hero from "@/assets/v4/hero.webp.asset.json";
import heroSm from "@/assets/v4/hero-sm.webp.asset.json";
import probleme from "@/assets/v4/probleme.webp.asset.json";
import avant from "@/assets/v4/avant.webp.asset.json";
import apres from "@/assets/v4/apres.webp.asset.json";
import concept1 from "@/assets/v4/concept1.webp.asset.json";
import concept2 from "@/assets/v4/concept2.webp.asset.json";
import offre from "@/assets/v4/offre.webp.asset.json";
import cta from "@/assets/v4/cta.webp.asset.json";

/* ---------- poussière lumineuse ---------- */
function Dust() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(devicePixelRatio, 1.5);
    const N = innerWidth < 768 ? 30 : 70;
    const ps = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.15 + 0.03, a: Math.random() }));
    let raf = 0;
    let run = true;
    const size = () => {
      cv.width = cv.clientWidth * dpr;
      cv.height = cv.clientHeight * dpr;
    };
    size();
    addEventListener("resize", size);
    const io = new IntersectionObserver((e) => (run = !!e[0]?.isIntersecting));
    io.observe(cv);
    const f = (t: number) => {
      raf = requestAnimationFrame(f);
      if (!run) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const p of ps) {
        p.y -= p.v / 600;
        if (p.y < 0) p.y = 1;
        const x = (p.x + Math.sin(t / 4000 + p.a * 6) * 0.01) * cv.width;
        ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t / 1500 + p.a * 10));
        ctx.fillStyle = "#e8b04a";
        ctx.beginPath();
        ctx.arc(x, p.y * cv.height, p.r * dpr, 0, 6.283);
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(f);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", size);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

/* ---------- 1. HERO ---------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.3]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const mx = useSpring(useMotionValue(0), { stiffness: 50, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 50, damping: 20 });
  const bgX = useTransform(mx, (v) => v * -18);
  const bgY = useTransform(my, (v) => v * -12);
  const dX = useTransform(mx, (v) => v * -40);
  const dY = useTransform(my, (v) => v * -28);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || reduce) return;
    const m = (e: PointerEvent) => {
      mx.set(e.clientX / innerWidth - 0.5);
      my.set(e.clientY / innerHeight - 0.5);
    };
    addEventListener("pointermove", m);
    return () => removeEventListener("pointermove", m);
  }, [mx, my, reduce]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale: zoom }}>
        <motion.div className="absolute inset-[-4%]" style={{ x: bgX, y: bgY }}>
          <img
            src={hero.url}
            srcSet={`${heroSm.url} 1280w, ${hero.url} 1904w`}
            sizes="100vw"
            width={1904}
            height={816}
            alt="Studio de cinéma plongé dans le noir, un grand écran doré éclaire la brume"
            fetchPriority="high"
            className="kenburns h-full w-full object-cover object-[70%_center]"
          />
        </motion.div>
        <motion.div className="absolute inset-0" style={{ x: dX, y: dY }}>
          <Dust />
        </motion.div>
      </motion.div>
      <div className="vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent md:via-background/40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />

      <motion.div style={{ opacity: fade, y: textY }} className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-24 md:px-10 md:pb-28">
        <p className="mb-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
          Création et refonte de sites · {SITE.zone}
        </p>
        <h1 className="max-w-[14ch] font-display text-[clamp(2.9rem,9vw,9.5rem)] leading-[0.92] tracking-[-0.03em]">
          <SplitText text="Votre site vous fait perdre des clients." onReady delay={0.1} />{" "}
          <em className="text-primary">
            <SplitText text="Chaque jour." onReady delay={0.5} />
          </em>
        </h1>
        <motion.div
          className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.6 }}
        >
          <p className="max-w-md text-lg text-foreground/75 md:text-xl">On le refait pour qu’il vende.</p>
          <div className="flex flex-wrap items-center gap-6">
            <CtaButton href="#contact">Je veux un site qui vend</CtaButton>
            <a href="#methode" className="link-line min-h-11 content-center text-sm font-semibold text-foreground/80">
              Voir comment on travaille
            </a>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 right-5 z-10 hidden flex-col items-center gap-3 md:right-10 md:flex" aria-hidden="true">
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-foreground/60 [writing-mode:vertical-rl]">Défiler</span>
        <span className="relative h-14 w-px overflow-hidden bg-foreground/15">
          <span className="scrollcue absolute inset-x-0 top-0 h-1/2 bg-primary" />
        </span>
      </div>
    </section>
  );
}

/* ---------- 2. LE PROBLÈME ---------- */
const TRUTHS = ["Il ne rassure pas.", "Il ne dit pas quoi faire.", "Personne ne le trouve sur Google."];
export function Probleme() {
  return (
    <section id="probleme" className="relative overflow-hidden py-28 md:py-44">
      <div className="absolute inset-0 opacity-50">
        <Parallax speed={80} className="absolute inset-[-10%]">
          <img src={probleme.url} alt="" width={1792} height={1008} loading="lazy" className="h-full w-full object-cover" />
        </Parallax>
        <div className="vignette absolute inset-0" />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/60 to-background" />
      </div>
      <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
        <Kicker n="01">Le problème</Kicker>
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-[-0.03em] md:col-span-7">
            <SplitText text="Soyons honnêtes." />
          </h2>
          <Reveal className="md:col-span-4 md:col-start-9 md:pt-6" delay={0.2}>
            <p className="text-lg leading-relaxed text-foreground/75 md:text-xl">
              Votre site est lent, daté ou confus. Vos visiteurs le voient en quelques secondes et partent chez votre concurrent.
              Vous ne le saurez jamais : ils ne vous préviennent pas.
            </p>
          </Reveal>
        </div>
        <ol className="mt-24 md:mt-40">
          {TRUTHS.map((t, i) => (
            <li key={t} className={`border-t border-foreground/10 py-8 md:py-12 ${i === 1 ? "md:pl-[16%]" : i === 2 ? "md:pl-[32%]" : ""}`}>
              <Reveal delay={0.05}>
                <span className="mb-3 block text-xs font-semibold tracking-[0.3em] text-primary">0{i + 1}</span>
                <span className="block font-display text-[clamp(2.2rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">{t}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 3. MANIFESTE ---------- */
const MANIFESTO =
  "Un site n’est pas une carte de visite. C’est votre meilleur vendeur. Soit il travaille pour vous, soit il travaille contre vous.";
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.15, 1]);
  const gold = w.startsWith("vendeur") || w.startsWith("contre");
  return (
    <motion.span style={{ opacity: o }} className={gold ? "text-primary" : ""}>
      {w}{" "}
    </motion.span>
  );
}
export function Manifeste() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = MANIFESTO.split(" ");
  return (
    <section className="letterbox relative py-32 md:py-52">
      <div ref={ref} className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Kicker n="02">Manifeste</Kicker>
        <p className="font-display text-[clamp(2rem,5.5vw,5.5rem)] leading-[1.05] tracking-[-0.02em]">
          {words.map((w, i) => (
            <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
          ))}
        </p>
      </div>
    </section>
  );
}

export function Bande() {
  return <Marquee items={["Restaurants", "Artisans", "Garages", "Instituts", "Bâtiment", "Commerces", "Cabinets", "Hôtels"]} />;
}

/* ---------- 4. CONCEPTS / AVANT-APRÈS ---------- */
function BeforeAfter() {
  const [x, setX] = useState(50);
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden select-none" data-cursor="Glisser">
      <img src={apres.url} alt="Après : écran affichant un site sombre et premium aux titres dorés" width={1536} height={960} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <img
        src={avant.url}
        alt="Avant : vieil écran affichant un site daté et encombré"
        width={1536}
        height={960}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover grayscale-[0.6]"
        style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}
      />
      <div className="vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-y-0 w-px bg-primary" style={{ left: `${x}%` }}>
        <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground">⇆</span>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em]">Avant</span>
      <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-primary-foreground">Après</span>
      <input
        type="range"
        min={0}
        max={100}
        value={x}
        onChange={(e) => setX(+e.target.value)}
        aria-label="Comparer avant et après"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
export function Concepts() {
  return (
    <section id="concepts" className="py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Kicker n="03">Concepts</Kicker>
        <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end">
          <h2 className="font-display text-[clamp(2.8rem,7vw,7rem)] leading-[0.9] tracking-[-0.03em] md:col-span-8">
            <SplitText text="Même entreprise." /> <em className="text-primary"><SplitText text="Autre film." delay={0.2} /></em>
          </h2>
          <Reveal className="md:col-span-4">
            <p className="text-foreground/70">
              Ce sont des concepts de démonstration, pas des clients réels. Faites glisser pour voir la différence.
            </p>
          </Reveal>
        </div>
        <Reveal y={60}>
          <BeforeAfter />
        </Reveal>
        <div className="mt-6 grid gap-6 md:mt-10 md:grid-cols-12 md:gap-10">
          <figure className="md:col-span-5 md:mt-24">
            <CineImage src={concept1.url} alt="Concept : site de restaurant sur téléphone, à la lueur des bougies" width={1536} height={960} className="aspect-[4/5]" sizes="(min-width:768px) 40vw, 100vw" />
            <figcaption className="mt-4 flex justify-between text-xs uppercase tracking-[0.25em] text-foreground/60">
              <span>Concept · Restaurant</span>
              <span className="text-primary">01</span>
            </figcaption>
          </figure>
          <figure className="md:col-span-7">
            <CineImage src={concept2.url} alt="Concept : site de garage automobile sur grand écran, dans l’atelier" width={1536} height={960} className="aspect-[16/11]" sizes="(min-width:768px) 58vw, 100vw" />
            <figcaption className="mt-4 flex justify-between text-xs uppercase tracking-[0.25em] text-foreground/60">
              <span>Concept · Garage</span>
              <span className="text-primary">02</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. L'OFFRE ---------- */
export function Offre() {
  return (
    <section id="offre" className="bg-surface py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Kicker n="04">L’offre</Kicker>
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <h2 className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.9] tracking-[-0.03em]">
                <SplitText text="Prix fixes." /> <em className="text-primary"><SplitText text="Affichés." delay={0.15} /></em>
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-foreground/70">
                  La maquette est gratuite. Vous la voyez, puis vous décidez. Pas de devis flou, pas de surprise.
                </p>
              </Reveal>
              <CineImage src={offre.url} alt="Stylo plume doré posé sur une maquette de site imprimée" width={1152} height={1440} className="mt-10 hidden aspect-[4/5] max-w-md md:block" sizes="35vw" />
            </div>
          </div>
          <div className="md:col-span-7">
            <Reveal>
              <div className="mb-4 flex items-baseline justify-between border-y border-primary/40 py-6">
                <span className="font-display text-3xl md:text-4xl">La maquette</span>
                <span className="font-display text-4xl text-primary md:text-5xl">0 €</span>
              </div>
            </Reveal>
            {OFFERS.map((o, i) => (
              <Reveal key={o.name} delay={0.05}>
                <article className={`border-b border-foreground/10 py-10 md:py-14 ${i === 1 ? "md:pl-12" : ""}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-none tracking-[-0.02em]">
                      <span className="mr-4 align-top font-sans text-xs tracking-[0.3em] text-primary">0{i + 1}</span>
                      {o.name}
                    </h3>
                    <span className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-primary">{o.price}</span>
                  </div>
                  <p className="mt-4 text-lg text-foreground/75">{o.pitch}</p>
                  {o.intro && <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-foreground/60">{o.intro}</p>}
                  <ul className="mt-4 grid gap-x-8 gap-y-2 text-foreground/85 sm:grid-cols-2">
                    {o.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="text-primary">+</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
            <Reveal>
              <div className="mt-10 grid gap-2 md:grid-cols-[auto_1fr] md:gap-10">
                <span className="font-display text-3xl text-primary">{MAINTENANCE.price}</span>
                <p className="text-foreground/70">
                  <strong className="text-foreground">Maintenance.</strong> {MAINTENANCE.text}
                </p>
              </div>
              <p className="mt-8 text-sm text-foreground/60">
                Prix fixes, non négociables. Les frais de tiers (nom de domaine, hébergement, outils de réservation) ne sont pas compris.
              </p>
              <div className="mt-10">
                <CtaButton href="#contact">Demander ma maquette</CtaButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. MÉTHODE ---------- */
const STEPS = [
  { t: "On écoute.", d: "Vous nous dites qui sont vos clients et ce qu’ils cherchent. Quelques lignes suffisent." },
  { t: "On démolit l’existant.", d: "On liste tout ce qui fait fuir vos visiteurs. Sans politesse inutile." },
  { t: "On reconstruit.", d: "Une maquette pensée pour vendre, gratuite. Vous ne payez que si elle vous convainc." },
  { t: "On met en ligne.", d: "On vous accompagne jusqu’à la mise en ligne. Votre site commence à travailler." },
];
export function Methode() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-62%"]);
  const line = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
  const mob = useRef<HTMLOListElement>(null);
  const { scrollYProgress: mp } = useScroll({ target: mob, offset: ["start 0.7", "end 0.6"] });
  return (
    <section id="methode" className="letterbox relative">
      {/* ordinateur : défilement horizontal épinglé */}
      <div ref={ref} className="relative hidden h-[320vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-[1600px] px-10">
            <Kicker n="05">Méthode</Kicker>
            <h2 className="font-display text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.03em]">
              Quatre étapes. <em className="text-primary">Zéro blabla.</em>
            </h2>
          </div>
          <motion.div style={{ x }} className="relative mt-16 flex w-[260vw] gap-[6vw] pl-10">
            <svg className="pointer-events-none absolute left-10 top-[3.2rem] h-10 w-[230vw]" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
              <motion.path d="M0 20 C 120 0, 200 40, 330 20 S 560 0, 660 20 S 880 40, 1000 20" fill="none" stroke="var(--primary)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" style={{ pathLength: line }} />
            </svg>
            {STEPS.map((s, i) => (
              <article key={s.t} className="relative w-[52vw] shrink-0 pt-24">
                <span className="absolute left-0 top-0 font-display text-[7rem] leading-none text-foreground/10">0{i + 1}</span>
                <span className="absolute left-0 top-[2.6rem] h-4 w-4 rounded-full border-2 border-primary bg-background" />
                <h3 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-none tracking-[-0.02em]">{s.t}</h3>
                <p className="mt-6 max-w-md text-lg text-foreground/70">{s.d}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
      {/* mobile : pile verticale */}
      <div className="px-5 py-28 md:hidden">
        <Kicker n="05">Méthode</Kicker>
        <h2 className="font-display text-[clamp(2.8rem,12vw,4rem)] leading-[0.9] tracking-[-0.03em]">
          Quatre étapes. <em className="text-primary">Zéro blabla.</em>
        </h2>
        <ol ref={mob} className="relative mt-14 space-y-14 pl-10">
          <svg className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-1" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true">
            <motion.path d="M1 0 L1 100" stroke="var(--primary)" strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" style={{ pathLength: mp }} />
          </svg>
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative">
              <span className="absolute -left-10 top-1 h-4 w-4 rounded-full border-2 border-primary bg-background" />
              <Reveal>
                <span className="text-xs font-semibold tracking-[0.3em] text-primary">0{i + 1}</span>
                <h3 className="mt-2 font-display text-4xl leading-none">{s.t}</h3>
                <p className="mt-4 text-foreground/70">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 7. OBJECTIONS ---------- */
const OBJ = [
  { q: "C’est cher.", a: "Un site qui fait fuir vos clients coûte plus cher. Nos prix sont fixes : 249 €, 399 € ou 699 €. Et la maquette est gratuite, vous jugez avant de payer." },
  { q: "Je peux le faire moi-même.", a: "Oui. Vous pouvez aussi faire votre comptabilité seul. La vraie question : combien de clients perdez-vous pendant que vous apprenez ?" },
  { q: "Mon site actuel suffit.", a: "Ouvrez-le sur votre téléphone. Demandez-vous honnêtement si vous appelleriez. Si vous hésitez, vos clients aussi." },
  { q: "Je n’ai pas le temps.", a: "Quelques lignes sur votre activité, c’est tout ce qu’il nous faut. On fait le reste. Vous validez la maquette, puis on met en ligne." },
];
export function Objections() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <Kicker n="06">Objections</Kicker>
          <h2 className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.9] tracking-[-0.03em]">
            <SplitText text="Vous hésitez." /> <em className="text-primary"><SplitText text="Normal." delay={0.15} /></em>
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {OBJ.map((o, i) => {
            const on = open === i;
            return (
              <div key={o.q} className="border-b border-foreground/10">
                <h3>
                  <button
                    className="group flex min-h-16 w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.8rem,3.5vw,3rem)] leading-tight"
                    aria-expanded={on}
                    onClick={() => setOpen(on ? null : i)}
                  >
                    <span className="transition-colors group-hover:text-primary">{o.q}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="shrink-0 text-primary">
                      +
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                      <p className="max-w-xl pb-8 text-lg text-foreground/75">{o.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. APPEL À L'ACTION ---------- */
export function Final() {
  const [state, setState] = useState<"idle" | "sent" | "off">("idle");
  const [err, setErr] = useState<Record<string, string>>({});
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const er: Record<string, string> = {};
    if (!d["nom"]?.trim()) er["nom"] = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d["email"] ?? "")) er["email"] = "Adresse e-mail invalide.";
    if (!d["message"]?.trim()) er["message"] = "Dites-nous en quelques mots.";
    setErr(er);
    if (Object.keys(er).length) return;
    if (!SITE.email) {
      setState("off");
      return;
    }
    const body = encodeURIComponent(`${d["message"]}\n\n${d["nom"]} · ${d["email"]}`);
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Demande de maquette")}&body=${body}`;
    setState("sent");
  }
  const field = "w-full border-b border-foreground/25 bg-transparent py-4 text-lg outline-hidden transition-colors placeholder:text-foreground/40 focus:border-primary";
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Parallax speed={60} className="absolute inset-[-10%]">
          <img src={cta.url} alt="" width={1904} height={816} loading="lazy" className="h-full w-full object-cover" />
        </Parallax>
        <div className="vignette absolute inset-0" />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/55 to-background" />
      </div>
      <div className="relative mx-auto grid min-h-[100svh] max-w-[1600px] items-center gap-16 px-5 py-28 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <Kicker n="07">Maintenant</Kicker>
          <h2 className="font-display text-[clamp(2.6rem,6.5vw,7rem)] leading-[0.92] tracking-[-0.03em]">
            <SplitText text="Dans 30 jours, votre site travaille pour vous." />{" "}
            <em className="text-foreground/60"><SplitText text="Ou vous continuez à perdre des clients." delay={0.3} /></em>
          </h2>
        </div>
        <div className="md:col-span-5">
          <Reveal className="bg-background/80 p-6 backdrop-blur-md md:p-10">
            <AnimatePresence mode="wait">
              {state === "sent" ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }} className="py-10 text-center" role="status">
                  <svg viewBox="0 0 52 52" className="mx-auto h-20 w-20" aria-hidden="true">
                    <motion.circle cx="26" cy="26" r="24" fill="none" stroke="var(--primary)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE }} />
                    <motion.path d="M15 27 l7 7 l15 -16" fill="none" stroke="var(--primary)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.6 }} />
                  </svg>
                  <p className="mt-6 font-display text-3xl">C’est noté.</p>
                  <p className="mt-2 text-foreground/70">Votre messagerie s’est ouverte : envoyez le message, on vous répond vite.</p>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Maquette gratuite, sans engagement</p>
                  {(
                    [
                      ["nom", "Votre nom", "text", "name"],
                      ["email", "Votre e-mail", "email", "email"],
                    ] as const
                  ).map(([n, l, t, ac]) => (
                    <div key={n}>
                      <label htmlFor={n} className="sr-only">{l}</label>
                      <input id={n} name={n} type={t} autoComplete={ac} placeholder={l} className={field} aria-invalid={!!err[n]} aria-describedby={`${n}-e`} />
                      <p id={`${n}-e`} className="mt-1 text-sm text-primary">{err[n]}</p>
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="sr-only">Votre message</label>
                    <textarea id="message" name="message" rows={3} placeholder="Votre activité, votre site actuel…" className={`${field} resize-none`} aria-invalid={!!err["message"]} aria-describedby="message-e" />
                    <p id="message-e" className="mt-1 text-sm text-primary">{err["message"]}</p>
                  </div>
                  <button type="submit" className="group relative min-h-[52px] w-full overflow-hidden rounded-full bg-primary text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground">
                    <span className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-cine group-hover:scale-y-100" />
                    <span className="relative">Je veux un site qui vend →</span>
                  </button>
                  {state === "off" && (
                    <p role="status" className="text-sm text-foreground/75">
                      L’envoi en ligne n’est pas encore activé. Revenez très vite, ou contactez-nous directement.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. FOOTER ---------- */
export function Footer() {
  return (
    <footer className="border-t border-foreground/10 px-5 py-14 md:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none">
            Atelier <em className="text-primary">Lumen</em>
          </p>
          <p className="mt-4 max-w-sm text-sm text-foreground/60">Création, refonte et maintenance de sites internet pour les entreprises, en {SITE.zone}.</p>
        </div>
        <ul className="space-y-3 text-sm md:col-span-3">
          <li><a href="#contact" className="link-line">Demander une maquette</a></li>
          {SITE.email && <li><a href={`mailto:${SITE.email}`} className="link-line">{SITE.email}</a></li>}
          {SITE.phone && <li><a href={`tel:${SITE.phone}`} className="link-line">{SITE.phone}</a></li>}
        </ul>
        <ul className="space-y-3 text-sm md:col-span-3">
          <li><a href="/mentions-legales" className="link-line">Mentions légales</a></li>
          <li><a href="/mentions-legales#confidentialite" className="link-line">Confidentialité</a></li>
        </ul>
      </div>
      <p className="mx-auto mt-14 max-w-[1600px] text-xs text-foreground/50">© {new Date().getFullYear()} Atelier Lumen</p>
    </footer>
  );
}
