document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".main-header");
  const progressBar = document.querySelector(".progress-bar");
  const scrollToTopBtn = document.querySelector(".scroll-to-top-btn");
  const fadeElements = document.querySelectorAll(".fade-in");

  // --- INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  fadeElements.forEach((element) => observer.observe(element));

  // --- SCROLL-BASED ACTIONS ---
  const handleScroll = () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / docHeight) * 100;

    // Progress bar
    if (progressBar) {
      progressBar.style.width = `${scrolled}%`;
    }

    // Header visibility
    if (header) {
      header.classList.toggle("visible", scrollTop > 100);
    }

    // Scroll to top button visibility
    if (scrollToTopBtn) {
      scrollToTopBtn.classList.toggle("visible", scrollTop > 400);
    }
  };

  window.addEventListener("scroll", handleScroll);

  // --- SMOOTH SCROLLING FOR NAV LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // --- SCROLL TO TOP BUTTON ACTION ---
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // --- INITIALIZATION LOGS ---
  console.log("[v2] Innspiro website with Tailwind CSS loaded.");
  console.log("[v2] All interactions initialized.");
});
