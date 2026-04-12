gsap.registerPlugin(ScrollTrigger);

gsap.from(".header", {
  y: -80,
  opacity: 0,
  duration: 1
});

gsap.from(".hero-title", {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.3
});

gsap.from(".hero-subtitle", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.6
});

gsap.from(".btn", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 0.9
});

gsap.utils.toArray("section").forEach((section) => {
  gsap.from(section, {
    opacity: 0,
    y: 40,
    duration: 1,
    scrollTrigger: {
      trigger: section,
      start: "top 85%"
    }
  });
});