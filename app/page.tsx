'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, stagger, type AnimationPlaybackControls } from 'motion';
import { projects } from '../lib/projects';

const ease = [0.22, 1, 0.36, 1] as const;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function Letters({ text }: { text: string }) {
 return <>{[...text].map((char, i) => <span className="char" key={i}>{char === ' ' ? '\u00a0' : char}</span>)}</>;
}

export default function Home() {
 const root = useRef<HTMLDivElement>(null);
 const [selected, setSelected] = useState(0);
 const [inWork, setInWork] = useState(false);
 const [copied, setCopied] = useState(false);
 const scrollAnimation = useRef<AnimationPlaybackControls | null>(null);
 const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

 useEffect(() => {
  const el = root.current!;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const entrance = media.matches ? null : animate(el.querySelectorAll('.hero-char .char'), {
   transform: ['translateY(110%) rotate(5deg)', 'translateY(0%) rotate(0deg)']
  }, { delay: stagger(0.024), duration: 1.1, ease });

  const scene = animate([
   [el.querySelector('.line-first')!, { transform: ['translate(0px, 0%)', 'translate(-80px, -115%)'], opacity: [1, 0] }, { at: 0, duration: 0.42 }],
   [el.querySelector('.line-second')!, { transform: ['translate(0px, 0%)', 'translate(100px, -110%)'], opacity: [1, 0] }, { at: 0.08, duration: 0.48 }],
   [el.querySelectorAll('.intro-note,.intro-action'), { transform: ['translateY(0px)', 'translateY(-24px)'], opacity: [1, 0] }, { at: 0.04, duration: 0.28, delay: stagger(0.035) }],
   [el.querySelector('.work-surface')!, { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] }, { at: 0.16, duration: 0.65 }],
   [el.querySelectorAll('.work-reveal'), { transform: ['translateY(70px)', 'translateY(0px)'], opacity: [0, 1] }, { at: 0.34, duration: 0.52, delay: stagger(0.075) }]
  ], { autoplay: false, defaultTransition: { ease: 'linear' } });

  let frame = 0;
  let progress = 0;
  let target = 0;
  function render() {
   const active = progress > 0.48;
   scene.time = scene.duration * (media.matches ? Number(active) : progress);
   setInWork(active);
  }
  function tick() {
   progress += (target - progress) * 0.15;
   if (Math.abs(target - progress) < 0.0003) progress = target;
   render();
   frame = progress === target ? 0 : requestAnimationFrame(tick);
  }
  function update() {
   const range = Math.max(1, el.offsetHeight - window.innerHeight);
   target = Math.max(0, Math.min(1, window.scrollY / range));
   if (media.matches) progress = target;
   if (!frame) frame = requestAnimationFrame(tick);
  }
  const interrupt = () => scrollAnimation.current?.stop();
  const onPreference = () => {
   entrance?.complete();
   interrupt();
   update();
  };
  update();
  progress = target;
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('wheel', interrupt, { passive: true });
  window.addEventListener('touchstart', interrupt, { passive: true });
  media.addEventListener('change', onPreference);

  return () => {
   cancelAnimationFrame(frame);
   entrance?.cancel();
   scene.cancel();
   interrupt();
   window.removeEventListener('scroll', update);
   window.removeEventListener('resize', update);
   window.removeEventListener('wheel', interrupt);
   window.removeEventListener('touchstart', interrupt);
   media.removeEventListener('change', onPreference);
   if (copyTimer.current) clearTimeout(copyTimer.current);
  };
 }, []);

 useEffect(() => {
  const panels = root.current!.querySelectorAll<HTMLElement>('.project-panel');
  const instant = reduced();
  const animations = Array.from(panels).flatMap((panel, i) => {
   const active = selected === i;
   const letters = panel.querySelectorAll('.project-letter .char');
   const meta = panel.querySelectorAll('.project-meta > *');
   return [
    animate(letters, {
     transform: active ? ['translateY(115%) rotate(4deg)', 'translateY(0%) rotate(0deg)'] : 'translateY(-115%) rotate(0deg)',
     opacity: active ? [1, 1] : 0
    }, { duration: instant ? 0 : active ? 1 : 0.52, delay: instant ? 0 : active ? stagger(0.024, { startDelay: 0.13 }) : stagger(0.016), ease }),
    animate(meta, {
     transform: active ? ['translateY(22px)', 'translateY(0px)'] : 'translateY(-12px)',
     opacity: active ? [0, 1] : 0
    }, { duration: instant ? 0 : active ? 0.7 : 0.16, delay: instant || !active ? 0 : stagger(0.07, { startDelay: 0.26 }), ease })
   ];
  });
  return () => animations.forEach(animation => animation.stop());
 }, [selected]);

 function go(work: boolean, index?: number) {
  if (index !== undefined) setSelected(index);
  scrollAnimation.current?.stop();
  const destination = work ? root.current!.offsetHeight - window.innerHeight : 0;
  if (reduced()) { window.scrollTo(0, destination); return; }
  scrollAnimation.current = animate(window.scrollY, destination, {
   duration: 0.9,
   ease: [0.25, 1, 0.5, 1],
   onUpdate: y => window.scrollTo(0, y)
  });
 }
 function wave(event: React.PointerEvent<HTMLHeadingElement>, reset = false) {
  if (reduced() || event.pointerType === 'touch') return;
  const chars = [...event.currentTarget.querySelectorAll('.char')];
  const distances = chars.map(char => {
   const r = char.getBoundingClientRect();
   return Math.hypot(event.clientX - r.left - r.width / 2, event.clientY - r.top - r.height / 2);
  });
  chars.forEach((char, i) => {
   const offset = reset ? 0 : -14 * Math.max(0, 1 - distances[i] / 170);
   animate(char, { transform: 'translateY(' + offset + 'px)' }, { duration: reset ? 0.9 : 0.48, ease });
  });
 }
 function roll(button: HTMLElement, active: boolean) {
  const options = { duration: reduced() ? 0 : 0.55, ease };
  animate(button.querySelector('.roll-track')!, { transform: active ? 'translateY(-50%)' : 'translateY(0%)' }, options);
  animate(button.querySelector('.action-arrow')!, { transform: active ? 'translate(4px, -4px)' : 'translate(0px, 0px)' }, options);
 }
 async function copy() {
  try { await navigator.clipboard.writeText('hrafsa.a@gmail.com'); setCopied(true); if (copyTimer.current) clearTimeout(copyTimer.current); copyTimer.current = setTimeout(() => setCopied(false), 2400); }
  catch { location.href = 'mailto:hrafsa.a@gmail.com'; }
 }

 return <div className="scroll-stage" ref={root}>
  <div className="portfolio" data-view={inWork ? 'work' : 'intro'}>
   <div className="work-surface" aria-hidden="true"/>
   <header className="site-top">
    <a href="#intro" className="signature" onClick={e => { e.preventDefault(); go(false); }}>hrafsa<span>Developer</span></a>
    <nav aria-label="Views"><button aria-pressed={!inWork} onClick={() => go(false)}>Intro</button><button aria-pressed={inWork} onClick={() => go(true)}>Work <sup>{projects.length}</sup></button></nav>
    <a className="github-link" href="https://github.com/hrafsa" target="_blank" rel="noreferrer">GitHub ↗</a>
   </header>
   <main className="single-stage">
    <section className="intro-scene" id="intro" inert={inWork} aria-hidden={inWork} aria-labelledby="intro-title">
     <h1 id="intro-title" aria-label="Ideas into things." onPointerMove={wave} onPointerLeave={e => wave(e, true)}>
      <span className="line-mask"><span className="hero-line line-first"><span className="hero-char" aria-hidden="true"><Letters text="Ideas into"/></span></span></span>
      <span className="line-mask second-mask"><span className="hero-line line-second serif"><span className="hero-char" aria-hidden="true"><Letters text="things."/></span></span></span>
     </h1>
     <p className="intro-note">Exploring ideas.<br/>Building useful things.<br/><span>Always a work in progress.</span></p>
     <button className="intro-action text-action" onClick={() => go(true)} onPointerEnter={e => roll(e.currentTarget, true)} onPointerLeave={e => roll(e.currentTarget, false)} onFocus={e => roll(e.currentTarget, true)} onBlur={e => roll(e.currentTarget, false)}><span className="roll-mask"><span className="roll-track"><span>Explore the work</span><span aria-hidden="true">A few things I’ve made</span></span></span><span className="action-arrow" aria-hidden="true">↗</span></button>
    </section>
    <section className="work-scene" aria-label="Selected projects" inert={!inWork} aria-hidden={!inWork}>
     <div className="work-top work-reveal"><h2>Selected work</h2><div className="project-controls"><span>{String(selected + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><button aria-label="Previous project" onClick={() => setSelected(i => (i - 1 + projects.length) % projects.length)}>←</button><button aria-label="Next project" onClick={() => setSelected(i => (i + 1) % projects.length)}>→</button></div></div>
     <div className="project-display work-reveal">{projects.map((project, i) => <article className="project-panel" key={project.title} inert={selected !== i} aria-hidden={selected !== i} data-active={selected === i}>
      <h3 className="project-heading" aria-label={project.title}>{project.display.map((line, j) => <span className={`project-line ${j ? 'serif' : ''}`} key={line}><span className="project-letter" aria-hidden="true"><Letters text={line}/></span></span>)}</h3>
      <div className="project-meta"><span className="project-type">{project.type}</span><p>{project.description}</p><div className="project-links"><a className="text-action" href={project.url} target="_blank" rel="noreferrer" onPointerEnter={e => roll(e.currentTarget, true)} onPointerLeave={e => roll(e.currentTarget, false)}><span className="roll-mask"><span className="roll-track"><span>Open project</span><span aria-hidden="true">Take a look</span></span></span><span className="action-arrow" aria-hidden="true">↗</span></a><a className="source-link" href={project.source} target="_blank" rel="noreferrer" aria-label={`Source code for ${project.title}`}>Source ↗</a></div></div>
     </article>)}</div>
    </section>
    <div className="project-index" aria-label="Project index"><span className="index-label">A few things<br/>I’ve made</span><div>{projects.map((project, i) => <button key={project.title} aria-pressed={inWork && selected === i} onClick={() => go(true, i)}><span className="index-number">{String(i + 1).padStart(2, '0')}</span><span className="index-name">{project.title}</span><span aria-hidden="true">↗</span></button>)}</div><span className="scroll-hint">{inWork ? 'Scroll up to return ↑' : 'Scroll to explore ↓'}</span></div>
   </main>
   <footer className="site-bottom"><span className="availability"><i/> Open to opportunities</span><button onClick={copy} aria-live="polite">{copied ? 'Email copied ✓' : 'Let’s talk ↗'}</button><span>ID</span></footer>
  </div>
 </div>;
}
