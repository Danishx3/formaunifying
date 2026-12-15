export async function initStitchingAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ]);

  gsap.registerPlugin(ScrollTrigger);
  // Prevent mobile browser URL bar show/hide from triggering ScrollTrigger jumps
  ScrollTrigger.config({ ignoreMobileResize: true });

  const mm = gsap.matchMedia();

  // 1. Desktop-only multi-layer hero parallax
  mm.add('(min-width: 1024px)', () => {
    const heroSection = document.querySelector<HTMLElement>('[data-hero-parallax]');
    if (heroSection) {
      const bgLayer = heroSection.querySelector<HTMLElement>('[data-parallax-bg]');
      const fgLayer = heroSection.querySelector<HTMLElement>('[data-parallax-fg]');
      const accentLayer = heroSection.querySelector<HTMLElement>('[data-parallax-accent]');

      if (bgLayer) {
        gsap.to(bgLayer, {
          y: 28,
          force3D: true,
          ease: 'none',
          scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
      if (fgLayer) {
        gsap.to(fgLayer, {
          y: -18,
          force3D: true,
          ease: 'none',
          scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
      if (accentLayer) {
        gsap.to(accentLayer, {
          y: -34,
          force3D: true,
          ease: 'none',
          scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
    }
  });

  // 2. Mobile subtle hero image vertical scale scrub (clipped inside frame)
  mm.add('(max-width: 1023px)', () => {
    const heroSection = document.querySelector<HTMLElement>('[data-hero-parallax]');
    const heroPhoto = heroSection?.querySelector<HTMLElement>('[data-parallax-fg] img');
    if (heroSection && heroPhoto) {
      gsap.fromTo(
        heroPhoto,
        { scale: 1.06, y: 0 },
        {
          scale: 1,
          y: -10,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        }
      );
    }
  });

  // 3. Pinned horizontal category rail on desktop only (mobile uses native touch swipe)
  mm.add('(min-width: 1024px)', () => {
    const railWrapper = document.querySelector<HTMLElement>('[data-category-rail-wrapper]');
    const railTrack = document.querySelector<HTMLElement>('[data-category-rail-track]');
    if (!railWrapper || !railTrack) return;

    railTrack.classList.remove('overflow-x-auto', 'snap-x', 'snap-mandatory');
    railTrack.classList.add('overflow-visible');

    const getScrollAmount = () => Math.max(0, railTrack.scrollWidth - railWrapper.clientWidth + 16);

    if (getScrollAmount() > 20) {
      gsap.to(railTrack, {
        x: () => -getScrollAmount(),
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: railWrapper,
          start: 'top 18%',
          end: () => `+=${Math.round(getScrollAmount())}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });
    }

    return () => {
      railTrack.classList.add('overflow-x-auto', 'snap-x', 'snap-mandatory');
      railTrack.classList.remove('overflow-visible');
      gsap.set(railTrack, { clearProps: 'transform' });
    };
  });

  // 4. "WHAT WE DO" letters slide in cleanly on scroll
  const whatWeDoHeading = document.querySelector<HTMLElement>('[data-what-we-do-heading]');
  if (whatWeDoHeading && whatWeDoHeading.getBoundingClientRect().top > window.innerHeight * 0.92) {
    const letters = whatWeDoHeading.querySelectorAll<HTMLElement>('[data-letter]');
    if (letters.length > 0) {
      gsap.from(letters, {
        x: -14,
        opacity: 0.2,
        duration: 0.42,
        stagger: 0.03,
        force3D: true,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: whatWeDoHeading,
          start: 'top 90%',
          once: true,
        },
      });
    }
  }

  // 5. Flat pattern outline -> finished garment morph scrubbed vertically on both mobile & desktop
  const patternSection = document.querySelector<HTMLElement>('[data-pattern-morph]');
  if (patternSection) {
    const outlinePaths = patternSection.querySelectorAll<SVGGeometryElement>('[data-pattern-outline]');
    const finishedLayer = patternSection.querySelector<HTMLElement>('[data-finished-garment]');

    outlinePaths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: patternSection,
        start: 'top 85%',
        end: 'bottom 55%',
        scrub: 0.4,
      },
    });

    if (outlinePaths.length) {
      tl.to(outlinePaths, { strokeDashoffset: 0, duration: 1, stagger: 0.12 });
    }
    if (finishedLayer) {
      tl.fromTo(
        finishedLayer,
        { opacity: 0.2, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.8, clearProps: 'transform' },
        0.3
      );
    }
  }

  // 6. Needle & thread progress scrubbed vertically on both mobile & desktop
  const processTrack = document.querySelector<HTMLElement>('[data-process-track]');
  const processThread = document.querySelector<SVGPathElement>('#process-thread-path');
  const processNeedle = document.querySelector<HTMLElement>('#process-needle');
  if (processTrack && processThread) {
    const len = processThread.getTotalLength();
    gsap.set(processThread, { strokeDasharray: len, strokeDashoffset: len });

    gsap.to(processThread, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: processTrack,
        start: 'top 82%',
        end: 'bottom 65%',
        scrub: 0.4,
      },
    });

    if (processNeedle) {
      gsap.to(processNeedle, {
        xPercent: 92,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: processTrack,
          start: 'top 82%',
          end: 'bottom 65%',
          scrub: 0.4,
        },
      });
    }
  }

  // 7. Vertical stagger reveals for cards, pillars, and FAQs on scroll
  const scrollItems = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-item]')).filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92
  );
  if (scrollItems.length > 0) {
    gsap.set(scrollItems, { y: 20, opacity: 0.35 });
    ScrollTrigger.batch(scrollItems, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          force3D: true,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      },
    });
  }

  // 8. Section slant reveals
  document.querySelectorAll<HTMLElement>('[data-slant-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.92) return;
    gsap.fromTo(
      el,
      { y: 20, opacity: 0.35 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        force3D: true,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });
}
