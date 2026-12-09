let engine: ReturnType<typeof importEngine> | undefined;

async function importEngine() {
  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}

/** Share one download; keep the scroll engine out of the first render. */
export function loadAnimationEngine() {
  return engine ??= importEngine();
}
