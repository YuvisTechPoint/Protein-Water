export default async function initHeroAnimation(selector: string) {
  if (typeof window === 'undefined') return;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return; // respect user preference

  try {
    // lazy-load Lottie and GSAP/ScrollTrigger only when needed
    const [lottie, gsapModule] = await Promise.all([
      // @ts-ignore - optional dependency
      import('lottie-web').catch(() => null),
      // @ts-ignore - optional dependency
      import('gsap').catch(() => null),
    ]);

    // Initialize Lottie animation if available
    const el = document.querySelector(selector);
    if (lottie && el) {
      // NOTE: developer should replace the animationData placeholder with actual Lottie JSON
      (lottie as any).loadAnimation({
        container: el,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        // animationData: <PLACEHOLDER - replace in production>,
      });
    }

    // Basic GSAP scroll-trigger hook to fade in hero CTAs, if GSAP is available
    if (gsapModule) {
      const gsap = gsapModule.default;
      // lazy-load ScrollTrigger if present
      try {
        // @ts-ignore - optional dependency
        const ScrollTrigger = (await import('gsap/ScrollTrigger')).default;
        gsap.registerPlugin(ScrollTrigger);
        gsap.from('[data-animate="cta"]', { opacity: 0, y: 20, duration: 0.6, stagger: 0.08, scrollTrigger: { trigger: selector, start: 'top center' } });
      } catch (e) {
        // fallback simple animation
        gsap.from('[data-animate="cta"]', { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 });
      }
    }
  } catch (err) {
    // silently fail — animation is progressive enhancement
    // console.warn('Animation init failed', err)
  }
}