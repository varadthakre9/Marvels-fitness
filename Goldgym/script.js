const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const siteHeader = document.querySelector(".site-header");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const sections = document.querySelectorAll("main section[id]");
const navLinkMap = new Map(
  Array.from(navLinks).map((link) => [link.getAttribute("href")?.replace("#", ""), link])
);
const isLowPowerDevice =
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
  (navigator.deviceMemory && navigator.deviceMemory <= 4);

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("open");
    });
  });
}

const revealElements = document.querySelectorAll(
  ".section h2, .service-card, .trainer-card, .plan-card, .branch-card, .testimonial, .gallery-grid img, .about-card, .contact-form"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

const setScrollEffects = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);
  if (!prefersReducedMotion.matches && !isLowPowerDevice) {
    const pageBgShift = Math.max(-90, -scrollTop * 0.08);
    const heroShift = Math.min(110, scrollTop * 0.14);

    document.documentElement.style.setProperty("--page-bg-shift", `${pageBgShift}px`);
    document.documentElement.style.setProperty("--hero-shift", `${heroShift}px`);
  } else {
    document.documentElement.style.setProperty("--page-bg-shift", "0px");
    document.documentElement.style.setProperty("--hero-shift", "0px");
  }

  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", scrollTop > 24);
  }

  let activeSection = null;
  const triggerPoint = scrollTop + window.innerHeight * 0.3;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (triggerPoint >= sectionTop && triggerPoint < sectionBottom) {
      activeSection = section;
    }
  });

  if (activeSection) {
    const sectionId = activeSection.id;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const sectionRange = Math.max(1, activeSection.offsetHeight - window.innerHeight);
    const sectionScrolled = Math.min(
      Math.max(scrollTop - activeSection.offsetTop, 0),
      sectionRange
    );
    const sectionProgress = (sectionScrolled / sectionRange) * 100;
    document.documentElement.style.setProperty("--section-progress", `${sectionProgress}%`);
  }
};

setScrollEffects();
let isTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (isTicking) {
      return;
    }

    window.requestAnimationFrame(() => {
      setScrollEffects();
      isTicking = false;
    });

    isTicking = true;
  },
  { passive: true }
);

sections.forEach((section) => {
  const navLink = navLinkMap.get(section.id);
  if (navLink) {
    navLink.setAttribute("aria-controls", section.id);
  }
});
