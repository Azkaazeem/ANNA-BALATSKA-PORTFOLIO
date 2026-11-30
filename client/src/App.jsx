import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import { Skills, Services, History } from './components/SkillsServicesHistory';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import { ProjectModal, PitchModal, ContactModal } from './components/Modals';
import AiRobotWidget from './components/AiRobotWidget';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function App() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [pitchOpen, setPitchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const lenisRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.ok && Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0}%`;
      }
    };
    window.addEventListener('scroll', onScroll);

    const ctx = gsap.context(() => {
      gsap.from('.gs-hero', { y: 26, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' });
      gsap.from('.gs-hero-visual', { scale: 0.92, opacity: 0, duration: 1, delay: 0.15, ease: 'power3.out' });

      gsap.to('#heroParallax', {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
      });

      gsap.utils.toArray('.gs-fade-up').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });

      document.querySelectorAll('.gs-count').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            const formatted = decimals > 0 ? counter.val.toFixed(decimals) : Math.round(counter.val);
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${prefix}${decimals > 0 ? target.toFixed(decimals) : target}${suffix}`;
          }
        });
      });
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  const navigateTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -70 });
    else gsap.to(window, { duration: 1, scrollTo: { y: el, offsetY: 70 }, ease: 'power3.inOut' });
  };

  return (
    <>
      <CustomCursor />
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="grid-bg" aria-hidden="true" />

      <Navbar onNavigate={navigateTo} onOpenPitch={() => setPitchOpen(true)} />

      <main>
        <Hero onNavigate={navigateTo} onOpenContact={() => setContactOpen(true)} />
        <About />
        <Skills />
        <Services />
        <PortfolioSection projects={projects} onSelectProject={setSelectedProject} />
        <History />
        <ContactSection />
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <PitchModal open={pitchOpen} onClose={() => setPitchOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <AiRobotWidget />
    </>
  );
}
