"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { projects } from "../lib/projects";
import { Cat, Desk } from "./illustration";

const email = "hrafsa.a@gmail.com";
const github = "https://github.com/hrafsa";
const transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

function Brand() {
  return (
    <a className="brand" href="#top">
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor">
        <path fillRule="evenodd" d="M1 14a7 7 0 0 1 13-1 6 6 0 0 1 4 0 7 7 0 1 1-1 3.4 3 3 0 0 0-2 0A7 7 0 1 1 1 14Zm7-2a4 4 0 1 0 0 8 4 4 0 1 0 0-8Zm16 0a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"/>
      </svg>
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
    <section id="contact">
      <Cat nap/>
      <h2>Let’s make something.</h2>
      <p className="availability">Open to new opportunities.</p>
      <div className="email">
        <a href={"mailto:" + email}>{email}</a>
        <button onClick={copy} aria-label="Copy email address">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <motion.path initial={{pathLength:0}} animate={{pathLength:1}} d="M4 12l5 5L20 6"/> :
              <><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></>}
          </svg>
          <span role="status">{copied ? "Copied!" : ""}</span>
        </button>
      </div>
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
          <motion.div initial={{y:12}} animate={{y:0}}>
            <h1>Hey, I’m <span>hrafsa<svg aria-hidden="true" viewBox="0 0 212 17" fill="none">
              <motion.path d="M4 13Q85 -2 206 7Q111 5 39 14" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{...transition, delay:0.2}}/>
            </svg></span>.</h1>
            <p>I build small tools for games, puzzles,<br className="wide"/> and everyday problems.</p>
            <a className="button primary" href="#work">See my work
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3v14m-6-6 6 6 6-6"/></svg>
            </a>
          </motion.div>
          <Desk/>
        </section>
        <section id="work">
          <h2>Things I’ve made<svg aria-hidden="true" viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"><path d="M6 19 11 3m4 20 14-13m-9 21 15-3"/></svg></h2>
          {projects.map(project => (
            <motion.article key={project.title} initial={{y:16}} whileInView={{y:0}} viewport={{once:true}}>
              <div className="details">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="actions">
                  <a className="link" href={project.url}>Open project <Arrow/></a>
                  <a href={project.source}>View source</a>
                </div>
              </div>
              <motion.a className="preview" href={project.url} tabIndex={-1} aria-label={"Open " + project.title} whileHover={{scale:1.02}}>
                <Image src={project.image} alt={project.alt} width={project.width} height={project.height}/>
              </motion.a>
            </motion.article>
          ))}
        </section>
        <section className="about">
          <Cat/>
          <div>
            <h2>A little about me.</h2>
            <p>I’m a developer from Indonesia. When I’m stuck on a puzzle or planning my next game, I often wonder what I could build to make it easier.</p>
          </div>
        </section>
        <Contact/>
      </main>
      <footer>
        <Brand/>
        <a className="link" href={github}>GitHub <Arrow/></a>
      </footer>
    </MotionConfig>
  );
}
