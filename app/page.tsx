"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, stagger, useScroll, useTransform, type Variants } from "motion/react";
import { projects } from "../lib/projects";
import { Cat, Desk } from "./illustration";

const email = "hrafsa.a@gmail.com";
const github = "https://github.com/hrafsa";
const transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

const group: Variants = {
  visible: { transition: { delayChildren: stagger(.09) } },
};
const rise: Variants = {
  hidden: { opacity: .55, y: 18 },
  visible: { opacity: 1, y: 0, transition },
};
const onScroll = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: .12 },
  variants: group,
};

const ink: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { ...transition, duration: .48 } },
};

function Lettering({ text, letters = false, delay = 0, interval = .055 }: {
  text: string;
  letters?: boolean;
  delay?: number;
  interval?: number;
}) {
  const pieces = letters ? Array.from(text) : text.split(" ");
  return (
    <motion.span variants={{
      visible: { transition: { delayChildren: stagger(interval, { startDelay: delay }) } },
    }}>
      {pieces.map((piece, i) => (
        <Fragment key={i}>
          {!letters && i > 0 && " "}
          <span className="ink-mask">
            <motion.span className="reveal" variants={ink}>{piece}</motion.span>
          </span>
        </Fragment>
      ))}
    </motion.span>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top">
        <Image src="/mark.svg" width={64} height={40} alt="" loading="eager"/>
      hrafsa
    </a>
  );
}

function Arrow() {
  return <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 15 15 5M5 5h10v10"/>
  </svg>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = "mailto:" + email;
    }
  }

  return (
    <motion.section id="contact" {...onScroll}>
      <Cat nap/>
      <h2><Lettering text="Let’s make something."/></h2>
      <motion.p variants={rise} className="availability reveal">Open to new opportunities.</motion.p>
      <motion.div className="email reveal" variants={rise}>
        <a href={"mailto:" + email}>{email}</a>
        <button onClick={copy} aria-label="Copy email address">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <motion.path initial={{pathLength:0}} animate={{pathLength:1}} d="M4 12l5 5L20 6"/> :
              <><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></>}
          </svg>
          <span role="status">{copied ? "Copied!" : ""}</span>
        </button>
      </motion.div>
    </motion.section>
  );
}

// The loop needs a neighbour on each side, even with just two projects.
const slides = projects.length === 2 ? [...projects, ...projects] : projects;

const digit: Variants = {
  enter: (direction: number) => ({ y: direction * 100 + "%" }),
  exit: (direction: number) => ({ y: direction * -100 + "%" }),
};

function Work() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "start 35%"],
  });
  const entryY = useTransform(scrollYProgress, [0, .65, 1], [42, 8, 0]);
  const [viewport, carousel] = useEmblaCarousel({
    align: "start",
    loop: projects.length > 1,
    duration: 29,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [{ selected, direction }, setSlide] = useState({ selected: 0, direction: 1 });
  const current = selected % projects.length;

  useEffect(() => {
    if (!carousel) return;
    const sync = () => {
      const selected = carousel.selectedScrollSnap();
      const previous = carousel.previousScrollSnap();
      const steps = (selected - previous + slides.length) % slides.length;
      setSlide({ selected, direction: steps > slides.length / 2 ? -1 : 1 });
    };
    carousel.on("select", sync).on("reInit", sync);
    sync();
    return () => {
      carousel.off("select", sync).off("reInit", sync);
    };
  }, [carousel]);

  const go = useCallback((step: number) => {
    if (!carousel) return;
    const rail = carousel.rootNode();
    if (rail.contains(document.activeElement)) rail.focus({ preventScroll: true });
    if (step > 0) carousel.scrollNext();
    else carousel.scrollPrev();
  }, [carousel]);

  useEffect(() => {
    if (!carousel || projects.length < 2) return;
    const rail = carousel.rootNode();
    let distance = 0;
    let lastInput = -Infinity;
    let lastStep = -Infinity;
    let direction = 0;
    let magnitude = 0;
    const recent: { time: number; strength: number }[] = [];

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      const { deltaMode, deltaX, deltaY, timeStamp } = event;
      if (!deltaX || Math.abs(deltaX) < Math.abs(deltaY)) return;
      event.preventDefault();

      const sign = Math.sign(deltaX);
      const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : deltaMode === WheelEvent.DOM_DELTA_PAGE ? rail.clientWidth : 1;
      const pixels = Math.abs(deltaX) * unit;
      if (timeStamp - lastInput > 140 || direction !== sign) {
        distance = 0;
        lastStep = -Infinity;
        direction = sign;
        magnitude = pixels;
        recent.length = 0;
      }
      lastInput = timeStamp;
      // Track the recent strength of the gesture, including during the cooldown.
      // A decaying momentum tail must not accumulate into another slide change.
      magnitude += (pixels - magnitude) * .35;
      recent.push({ time: timeStamp, strength: magnitude });
      while (recent[0].time < timeStamp - 160) recent.shift();
      const peak = recent.reduce((max, sample) => Math.max(max, sample.strength), 0);
      const repeating = Number.isFinite(lastStep);
      if (repeating && (timeStamp - lastStep < 300 || magnitude < 3 || magnitude < peak * .85)) {
        distance = 0;
        return;
      }
      distance += pixels;
      if (distance >= (repeating ? 56 : 24)) {
        distance = 0;
        lastStep = timeStamp;
        go(sign);
      }
    }

    rail.addEventListener("wheel", onWheel, { passive: false });
    return () => rail.removeEventListener("wheel", onWheel);
  }, [carousel, go]);

  return (
    <section ref={section} id="work" aria-labelledby="work-title" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        go(event.key === "ArrowRight" ? 1 : -1);
      }}>
      <motion.h2 id="work-title" {...onScroll}><Lettering text="Things I’ve made"/><svg aria-hidden="true" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"><path d="M6 19 11 3m4 20 14-13m-9 21 15-3"/></svg></motion.h2>
      {projects.length > 1 && (
        <div className="project-controls">
          <span className="project-count" aria-hidden="true">
            <span className="digit-window">
              <AnimatePresence initial={false} custom={direction}>
                <motion.span key={current} variants={digit} custom={direction}
                  initial="enter" animate={{ y: "0%" }} exit="exit"
                  transition={{ ...transition, duration: .28 }}>
                  {current + 1}
                </motion.span>
              </AnimatePresence>
            </span>
            / {projects.length}
          </span>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {projects[current].title}, {current + 1} of {projects.length}
          </span>
          {[-1, 1].map(step => (
            <button key={step} aria-label={step < 0 ? "Previous project" : "Next project"}
              aria-controls="projects" onClick={() => go(step)}>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={step < 0 ? "M17 10H3m6-6-6 6 6 6" : "M3 10h14m-6-6 6 6-6 6"}/>
              </svg>
            </button>
          ))}
        </div>
      )}
      <motion.div id="projects" className="reveal" style={{ y: entryY }} ref={viewport} tabIndex={projects.length > 1 ? 0 : -1}
        role="group" aria-label="Projects">
        <div className="project-track">
          {slides.map((project, index) => (
            <article inert={index !== selected} key={index}>
              <motion.div className="details" variants={group}
                initial="hidden" whileInView="visible" viewport={{ amount: .08 }}>
                <h3 className="project-title">
                  <Lettering text={project.title} interval={.045}/>
                </h3>
                <motion.p variants={rise} className="reveal">{project.description}</motion.p>
                <motion.div className="actions reveal" variants={rise}>
                  <a className="link" href={project.url}>Open project <Arrow/></a>
                  {project.source && <a href={project.source}>View source</a>}
                </motion.div>
              </motion.div>
              <a className="preview" href={project.url} tabIndex={-1} aria-label={"Open " + project.title}>
                <Image src={project.image} alt={project.alt} loading={index < 2 ? "eager" : "lazy"} width={project.width} height={project.height}/>
              </a>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      <header id="top">
        <Brand/>
        <nav aria-label="Main">
          <a className="link" href={github}>GitHub <Arrow/></a>
          <a className="button dark" href="#contact">Get in touch</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <motion.div initial="hidden" animate="visible">
            <h1 aria-label="Hey, I’m hrafsa.">
              <Lettering text="Hey, I’m" interval={.095}/>{" "}
              <span className="signature"><Lettering text="hrafsa" letters delay={.18} interval={.036}/><svg aria-hidden="true" viewBox="0 0 212 17" fill="none">
              <motion.path d="M4 13Q85 -2 206 7Q111 5 39 14" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{...transition, delay:0.5}}/>
            </svg></span><Lettering text="." delay={.4}/>
            </h1>
            <p><Lettering text="I’m a developer who loves turning ideas into websites and apps that feel easy to use." delay={.38} interval={.028}/></p>
            <motion.a variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: .78, duration: .3 } } }} className="button primary reveal" href="#work">See my work
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3v14m-6-6 6 6 6-6"/></svg>
            </motion.a>
          </motion.div>
          <Desk/>
        </section>
        <Work/>
        <motion.section className="about" {...onScroll}>
          <Cat/>
          <div>
            <h2><Lettering text="A little about me."/></h2>
            <motion.p variants={rise} className="reveal">I like figuring out how things work. Sometimes that means tracing a bug through the code. Other times it means finding a way to save someone a few clicks.</motion.p>
          </div>
        </motion.section>
        <Contact/>
      </main>
      <footer>
        <Brand/>
        <a className="link" href={github}>GitHub <Arrow/></a>
      </footer>
    </MotionConfig>
  );
}
