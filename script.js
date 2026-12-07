const iconMarkup = {
  arrowUpRight: `
    <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.25 16.75a.75.75 0 0 1 0-1.06L15.19 7.75H9a.75.75 0 0 1 0-1.5h8a.75.75 0 0 1 .75.75v8a.75.75 0 0 1-1.5 0V8.81l-7.94 7.94a.75.75 0 0 1-1.06 0Z" fill="currentColor" />
    </svg>
  `
};

const projects = [
  {
    number: "01",
    title: "Reimagining the TrueDeal Travel Platform",
    description:
      "Focused on improving usability and streamlining booking flows to create a more intuitive travel experience. Designed responsive interfaces for both web and mobile, ensuring consistency and seamless interactions across devices.",
    tags: ["UX Research", "UI Design", "Responsive"],
    image: "./assets/figma-truedeal.png",
    link: "https://www.behance.net/gallery/245873601/Reimagining-the-TrueDeal-Travel-Platform",
    accent: "#ef7d44",
    tint: "#fff0e8",
    reverse: false,
    featured: true
  },
  {
    number: "02",
    title: "Designing Cravings — where purpose meets flavor!",
    description:
      "Designed a visually engaging food platform that blends branding, UI, and storytelling to create a delightful user experience. Focused on promoting fresh meals and attractive deals while reducing food waste, using warm visuals and appetizing design elements to evoke instant craving and connection.",
    tags: ["Branding", "UI Design", "Storytelling"],
    image: "./assets/figma-cravings.png",
    link: "https://www.behance.net/gallery/237711449/Designing-Cravings-where-purpose-meets-flavor-",
    accent: "#d9532d",
    tint: "#fff0e8",
    reverse: true,
    featured: true
  },
  {
    number: "03",
    title: "SEASON: A touch of green, a world of peace",
    description:
      "Created a visually calming, nature-inspired experience that reflects the essence of greenery, sustainability, and inner peace. Focused on building a harmonious connection between users and nature through minimal layouts, soft visuals, and a soothing color palette that evokes balance and tranquility.",
    tags: ["UX Design", "Sustainability", "Branding"],
    image: "./assets/figma-season.png",
    link: "https://www.behance.net/gallery/237335551/SEASON-A-touch-of-green-a-world-of-peace",
    accent: "#56816a",
    tint: "#edf5ed",
    reverse: false,
    featured: true
  },
  {
    number: "04",
    title: "MEETOO: You're Not Alone Anymore",
    description:
      "Created an impactful and emotionally driven experience aimed at raising awareness and offering support to individuals affected by harassment and abuse. The project focuses on empathy, safe expression, and empowerment, using thoughtful visuals and a sensitive design approach to communicate that no one is alone.",
    tags: ["Social Impact", "UX Design", "Empathy"],
    image: "./assets/figma-meetoo.png",
    link: "https://www.behance.net/gallery/242537013/MEETOO-Youre-Not-Alone-Anymore",
    accent: "#8756a8",
    tint: "#f3ecfb",
    reverse: true
  },
  {
    number: "05",
    title: "Dashboard Design for Scheduling Meetings and Daily Work",
    description:
      "Developed a user-friendly dashboard experience that streamlines meeting scheduling and daily task management. Prioritized intuitive navigation, structured layouts, and clear information hierarchy to enhance productivity and reduce complexity in managing workflows.",
    tags: ["Dashboard", "Productivity", "UI Design"],
    image: "./assets/figma-dashboard.png",
    link: "https://www.behance.net/gallery/231679061/Dashboard-Design-for-Scheduling-Meetings-and-Daily-Work",
    accent: "#3768a5",
    tint: "#eaf1fb",
    reverse: false
  },
  {
    number: "06",
    title: "Lavanya — A Celebration of Timeless Jewels",
    description:
      "Crafted a premium and elegant jewelry brand experience that celebrates timeless beauty and cultural richness. Designed with a focus on storytelling, refinement, and luxury aesthetics — every detail reflects the artistry and grace of fine jewellery.",
    tags: ["Luxury Branding", "E-commerce", "UI Design"],
    image: "./assets/figma-lavanya.png",
    link: "https://www.behance.net/gallery/244698927/Lavanya-A-Celebration-of-Timeless-Jewels",
    accent: "#a86f43",
    tint: "#faf0e6",
    reverse: true
  }
];

const relaxdocScreens = [
  { name: "Login", phone: "./assets/1-transparent.png" },
  { name: "Home", phone: "./assets/2-transparent.png" },
  { name: "Popular Categories", phone: "./assets/3-transparent.png" },
  { name: "Nutritional Drinks", phone: "./assets/4-transparent.png" },
  { name: "Medical Equipment", phone: "./assets/5-transparent.png" },
  { name: "Product Details", phone: "./assets/6-transparent.png" },
  { name: "Loan Assistance", phone: "./assets/7-transparent.png" },
  { name: "My Profile", phone: "./assets/8-transparent.png" }
];

const projectList = document.getElementById("project-list");
const projectPrevious = document.getElementById("project-prev");
const projectNext = document.getElementById("project-next");
const carouselDots = document.getElementById("carousel-dots");
const siteHeader = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const themeButtons = Array.from(document.querySelectorAll(".theme-pill"));
const heroStage = document.querySelector(".hero-stage");
const liveLayout = document.querySelector(".live-layout");
const liveFocusButtons = Array.from(document.querySelectorAll(".live-focus-button"));
const intentChips = Array.from(document.querySelectorAll(".intent-chip"));
const contactEmail = document.querySelector('.contact-pill[href^="mailto:"]');
const menuButton = document.querySelector(".mobile-menu-button");
const mobileDrawer = document.querySelector(".mobile-drawer");
const backHomeButton = document.querySelector(".back-home-button");
const drawerCloseTriggers = Array.from(document.querySelectorAll("[data-drawer-close]"));
const statNumbers = Array.from(document.querySelectorAll(".stat-number[data-count]"));
const revealTargets = Array.from(
  document.querySelectorAll(".reveal-on-scroll, .section-motion")
);
const sectionHashes = [...new Set(navLinks.map((link) => link.getAttribute("href")))];
const sectionTargets = sectionHashes
  .map((href) => document.querySelector(href))
  .filter(Boolean);

let activeProjectIndex = 0;
let touchStartX = 0;

const normalizeIndex = (index, count) => (index + count) % count;

const renderProjects = () => {
  if (!projectList) return;

  projectList.innerHTML = `
    <div class="selected-work-image-stage">
      ${projects.map((project, index) => `
        <button class="selected-work-image-wrapper" type="button" data-project-index="${index}" aria-label="Show ${project.title}">
          <span class="selected-work-image-frame">
            <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async" />
          </span>
        </button>
      `).join("")}
    </div>
    <div class="selected-work-image-caption" aria-live="polite">
      <h3 id="selected-work-active-heading"></h3>
      <a id="selected-work-active-link" class="cta cta-dark" target="_blank" rel="noopener noreferrer">
        <span>View Project</span>${iconMarkup.arrowUpRight}
      </a>
    </div>`;

  carouselDots.innerHTML = projects
    .map((project, index) => `<button class="carousel-dot" type="button" aria-label="Show project ${index + 1}: ${project.title}"></button>`)
    .join("");

  activeProjectIndex = 0;
  updateProjectCarousel();
};

const updateProjectCarousel = () => {
  const wrappers = Array.from(projectList?.querySelectorAll(".selected-work-image-wrapper") || []);
  const dots = Array.from(carouselDots?.querySelectorAll(".carousel-dot") || []);

  activeProjectIndex = normalizeIndex(activeProjectIndex, projects.length);

  wrappers.forEach((wrapper, index) => {
    const image = wrapper.querySelector("img");
    const frame = wrapper.querySelector(".selected-work-image-frame");

    if (frame) {
      frame.style.width = "100%";
      frame.style.height = "100%";
    }

    wrapper.classList.remove("is-image-active", "is-image-left", "is-image-right", "is-image-hidden");

    let position = "hidden";
    if (index === activeProjectIndex) position = "active";
    else if (index === normalizeIndex(activeProjectIndex - 1, projects.length)) position = "left";
    else if (index === normalizeIndex(activeProjectIndex + 1, projects.length)) position = "right";

    wrapper.classList.add(`is-image-${position}`);
    wrapper.tabIndex = position === "hidden" ? -1 : 0;
    wrapper.setAttribute("aria-hidden", String(position === "hidden"));
  });

  const project = projects[activeProjectIndex];
  const heading = document.getElementById("selected-work-active-heading");
  const link = document.getElementById("selected-work-active-link");
  if (heading) {
    heading.textContent = project.title;
    heading.style.color = "#c92a2a";
  }
  if (link) link.href = project.link;

  dots.forEach((dot, index) => {
    const isActive = index === activeProjectIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-current", String(isActive));
  });
};

let selectedWorkTransitioning = false;

const selectedWorkTransform = (slot) => {
  if (slot === "active") return "translate(-50%, -50%) scale(1) rotate(0deg)";
  if (slot === "left") return "translate(calc(-50% - 300px), calc(-50% + 28px)) scale(0.78) rotate(-8deg)";
  if (slot === "right") return "translate(calc(-50% + 300px), calc(-50% + 28px)) scale(0.78) rotate(8deg)";
  return "translate(-50%, -50%) scale(0.72) rotate(0deg)";
};

const changeProject = (direction) => {
  if (selectedWorkTransitioning || projects.length < 2) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    activeProjectIndex = normalizeIndex(activeProjectIndex + direction, projects.length);
    updateProjectCarousel();
    startSelectedWorkAutoplay();
    return;
  }

  stopSelectedWorkAutoplay();
  selectedWorkTransitioning = true;

  const forward = direction > 0;
  const wrappers = Array.from(projectList.querySelectorAll(".selected-work-image-wrapper"));
  const oldActive = activeProjectIndex;
  const oldLeft = normalizeIndex(activeProjectIndex - 1, projects.length);
  const oldRight = normalizeIndex(activeProjectIndex + 1, projects.length);
  const newIndex = normalizeIndex(activeProjectIndex + direction, projects.length);
  const nextUpcomingIndex = normalizeIndex(activeProjectIndex + 2, projects.length);
  const incomingProject = projects[newIndex];
  const heading = document.getElementById("selected-work-active-heading");
  const link = document.getElementById("selected-work-active-link");
  let handedOff = false;

  if (link) {
    link.style.pointerEvents = "none";
    link.setAttribute("aria-disabled", "true");
  }

  const positionForSlot = (slot) => {
    if (slot === "active") return { x: 0, y: 0, scale: 1, rotate: 0 };
    if (slot === "left") return { x: -300, y: 28, scale: 0.78, rotate: -8 };
    if (slot === "right") return { x: 300, y: 28, scale: 0.78, rotate: 8 };
    return { x: 0, y: 42, scale: 0.72, rotate: 0 };
  };

  const ease = (t) => t * t * (3 - 2 * t);
  const duration = 1000;
  const startTime = performance.now();

  const upcomingWrapper = wrappers[nextUpcomingIndex];
  if (upcomingWrapper) {
    upcomingWrapper.classList.remove("is-image-hidden", "is-image-active", "is-image-left", "is-image-right");
    upcomingWrapper.classList.add("is-image-right");
    upcomingWrapper.style.visibility = "visible";
    upcomingWrapper.style.opacity = "0.92";
    upcomingWrapper.style.zIndex = "2";
  }

  const animateFrame = (now) => {
    const raw = Math.min(1, (now - startTime) / duration);
    const progress = ease(raw);

    wrappers.forEach((wrapper, index) => {
      let fromSlot = "hidden";
      let toSlot = "hidden";

      if (index === oldActive) {
        fromSlot = "active";
        toSlot = forward ? "left" : "right";
      } else if (index === oldLeft) {
        fromSlot = "left";
        toSlot = forward ? "hidden" : "active";
      } else if (index === oldRight) {
        fromSlot = "right";
        toSlot = forward ? "active" : "hidden";
      } else if (index === newIndex) {
        fromSlot = "right";
        toSlot = "right";
      }

      const from = positionForSlot(fromSlot);
      const to = positionForSlot(toSlot);
      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const scale = from.scale + (to.scale - from.scale) * progress;
      const rotate = from.rotate + (to.rotate - from.rotate) * progress;

      let opacity = 1;
      if (fromSlot === "hidden") opacity = raw < 0.12 ? 0 : Math.min(1, (raw - 0.12) / 0.38);
      if (toSlot === "hidden") opacity = raw > 0.66 ? Math.max(0, 1 - (raw - 0.66) / 0.34) : opacity;

      wrapper.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale}) rotate(${rotate}deg)`;
      wrapper.style.opacity = String(opacity);

      if (toSlot === "active" && raw >= 0.42) wrapper.style.zIndex = "3";
      else if (fromSlot === "active" && raw >= 0.42) wrapper.style.zIndex = "2";
      else wrapper.style.zIndex = fromSlot === "hidden" ? "1" : "2";
    });

    if (raw >= 0.30 && raw < 0.45) {
      const fade = (raw - 0.30) / 0.15;
      if (heading) {
        heading.style.opacity = String(1 - fade);
        heading.style.transform = `translateY(${fade * 8}px)`;
      }
      if (link) {
        link.style.opacity = String(1 - fade);
        link.style.transform = `translateY(${fade * 8}px)`;
      }
    }

    if (raw >= 0.45 && raw < 0.65) {
      if (!handedOff) {
        handedOff = true;
        activeProjectIndex = newIndex;
        if (heading) {
          heading.textContent = incomingProject.title;
          heading.style.color = "#c92a2a";
          heading.style.opacity = "0";
          heading.style.transform = "translateY(8px)";
        }
        if (link) {
          link.href = incomingProject.link;
          link.removeAttribute("aria-disabled");
          link.style.pointerEvents = "auto";
        }
        updateProjectCarousel();
      }
      const reveal = (raw - 0.45) / 0.20;
      if (heading) {
        heading.style.opacity = String(reveal);
        heading.style.transform = `translateY(${(1 - reveal) * 8}px)`;
      }
      if (link) {
        link.style.opacity = String(reveal);
        link.style.transform = `translateY(${(1 - reveal) * 8}px)`;
      }
    }

    if (raw < 1) requestAnimationFrame(animateFrame);
    else {
      wrappers.forEach((wrapper) => {
        wrapper.style.transform = "";
        wrapper.style.opacity = "";
        wrapper.style.zIndex = "";
      });
      if (heading) {
        heading.style.opacity = "1";
        heading.style.transform = "";
      }
      if (link) {
        link.style.opacity = "1";
        link.style.transform = "";
      }
      activeProjectIndex = newIndex;
      selectedWorkTransitioning = false;
      updateProjectCarousel();
      startSelectedWorkAutoplay();
    }
  };

  requestAnimationFrame(animateFrame);
};

renderProjects();

heroStage?.addEventListener("pointermove", (event) => {
  const bounds = heroStage.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
  const y = ((event.clientY - bounds.top) / bounds.height) * 100;
  heroStage.style.setProperty("--pointer-x", `${x}%`);
  heroStage.style.setProperty("--pointer-y", `${y}%`);
});

heroStage?.addEventListener("pointerleave", () => {
  heroStage.style.removeProperty("--pointer-x");
  heroStage.style.removeProperty("--pointer-y");
});

liveFocusButtons.forEach((button) => {
  button.addEventListener("click", () => {
    liveFocusButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    liveLayout?.setAttribute("data-focus", button.dataset.liveFocus || "research");
  });
});

intentChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    intentChips.forEach((item) => item.classList.toggle("is-active", item === chip));
    if (contactEmail) {
      const subject = `Let's talk about ${chip.dataset.intent || "a project"}`;
      contactEmail.href = `mailto:gargibiswas1382003@gmail.com?subject=${encodeURIComponent(subject)}`;
    }
  });
});

projectPrevious?.addEventListener("click", () => changeProject(-1));
projectNext?.addEventListener("click", () => changeProject(1));

carouselDots?.addEventListener("click", (event) => {
  const dot = event.target.closest(".carousel-dot");
  if (!dot) return;
  activeProjectIndex = Array.from(carouselDots.children).indexOf(dot);
  updateProjectCarousel();
});

projectList?.addEventListener("click", (event) => {
  const wrapper = event.target.closest(".selected-work-image-wrapper");
  if (!wrapper || wrapper.classList.contains("is-image-active")) return;
  activeProjectIndex = Number(wrapper.dataset.projectIndex);
  updateProjectCarousel();
});

projectList?.addEventListener("pointerdown", (event) => {
  touchStartX = event.clientX;
});

projectList?.addEventListener("pointerup", (event) => {
  const distance = event.clientX - touchStartX;
  if (Math.abs(distance) > 42) changeProject(distance > 0 ? -1 : 1);
});

projectList?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") changeProject(-1);
  if (event.key === "ArrowRight") changeProject(1);
});

const updateHeaderState = () => {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 18);
};

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const setActiveNav = (activeHref) => {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === activeHref);
  });
};

const updateActiveNav = () => {
  const headerOffset = siteHeader?.getBoundingClientRect().height || 88;
  const marker = window.scrollY + headerOffset + 56;
  let activeHref = "#top";

  sectionTargets.forEach((section) => {
    if (section.id !== "top" && section.offsetTop <= marker) {
      activeHref = `#${section.id}`;
    }
  });

  const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
  if (nearBottom && document.querySelector("#contact")) {
    activeHref = "#contact";
  }

  setActiveNav(activeHref);
  document.body.classList.toggle("show-back-home", activeHref !== "#top" && window.scrollY > 220);
};

updateActiveNav();
window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("resize", updateActiveNav);

const setDrawerOpen = (isOpen) => {
  document.body.classList.toggle("drawer-open", isOpen);
  menuButton?.setAttribute("aria-expanded", String(isOpen));
  mobileDrawer?.setAttribute("aria-hidden", String(!isOpen));
};

menuButton?.addEventListener("click", () => {
  setDrawerOpen(!document.body.classList.contains("drawer-open"));
});

drawerCloseTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => setDrawerOpen(false));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveNav(link.getAttribute("href"));
    setDrawerOpen(false);
  });
});

backHomeButton?.addEventListener("click", () => {
  setActiveNav("#top");
  setDrawerOpen(false);
  document.body.classList.remove("show-back-home");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDrawerOpen(false);
  }
});

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "" : "dark";
    if (nextTheme) {
      root.dataset.theme = nextTheme;
      localStorage.setItem("portfolio-theme", nextTheme);
    } else {
      delete root.dataset.theme;
      localStorage.removeItem("portfolio-theme");
    }
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observerInstance.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.15
    }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const formatCounterValue = (value, suffix) => `${Math.round(value)}${suffix}`;

const animateCounter = (counter) => {
  if (counter.dataset.counted === "true") return;

  const target = Number(counter.dataset.count);
  const suffix = counter.dataset.suffix || "";

  if (!Number.isFinite(target)) return;

  counter.dataset.counted = "true";

  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (motionReduced) {
    counter.textContent = formatCounterValue(target, suffix);
    return;
  }

  const duration = 900;
  const startTime = performance.now();
  counter.textContent = formatCounterValue(0, suffix);

  const tick = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = formatCounterValue(target * eased, suffix);

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observerInstance.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -18% 0px",
      threshold: 0.35
    }
  );

  statNumbers.forEach((counter) => counterObserver.observe(counter));
} else {
  statNumbers.forEach(animateCounter);
}

let selectedWorkAutoplayTimer = null;
let selectedWorkPaused = false;
let selectedWorkInViewport = false;
let selectedWorkHasStarted = false;

const stopSelectedWorkAutoplay = () => {
  if (selectedWorkAutoplayTimer) window.clearTimeout(selectedWorkAutoplayTimer);
  selectedWorkAutoplayTimer = null;
};

const startSelectedWorkAutoplay = () => {
  stopSelectedWorkAutoplay();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!selectedWorkInViewport || projects.length < 2) return;
  const delay = selectedWorkHasStarted ? 4000 : 1000;
  selectedWorkHasStarted = true;
  selectedWorkAutoplayTimer = window.setTimeout(() => {
    selectedWorkAutoplayTimer = null;
    changeProject(1);
  }, delay);
};

const selectedWorkSection = document.getElementById("work-gallery");
const selectedWorkObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    selectedWorkInViewport = entry.isIntersecting;
    if (selectedWorkInViewport) startSelectedWorkAutoplay();
    else stopSelectedWorkAutoplay();
  });
}, { threshold: 0.12 });

if (selectedWorkSection) selectedWorkObserver.observe(selectedWorkSection);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopSelectedWorkAutoplay();
  else startSelectedWorkAutoplay();
});

const relaxdocStage = document.getElementById("relaxdoc-3d-stage");
const relaxdocTrack = document.getElementById("relaxdoc-3d-track");
const relaxdocDots = document.getElementById("relaxdoc-3d-dots");
let relaxdocActiveIndex = 0;
let relaxdocTimer = null;
let relaxdocTransitioning = false;
let relaxdocInViewport = false;

const relaxdocModulo = (index) => (index + relaxdocScreens.length) % relaxdocScreens.length;
let relaxdocGeometry = null;

const relaxdocMeasureGeometry = () => {
  if (!relaxdocStage) return;
  const width = relaxdocStage.getBoundingClientRect().width;
  const compact = width < 460;
  const phoneWidth = compact ? 112 : 140;
  const baseScale = compact ? 0.96 : 1;
  const centreWidth = phoneWidth * 1.07 * baseScale;
  const innerWidth = phoneWidth * 0.90 * baseScale;
  const outerWidth = phoneWidth * 0.78 * baseScale;
  const gap = compact ? 8 : 11;
  relaxdocGeometry = {
    centre: { x: 0, y: 0, z: 110, scale: 1.07 * baseScale, rotateY: 0, rotateZ: 0 },
    "inner-left": { x: -(centreWidth * 0.5 + innerWidth * 0.5 + gap), y: 18, z: 40, scale: 0.90 * baseScale, rotateY: 12, rotateZ: -3 },
    "inner-right": { x: (centreWidth * 0.5 + innerWidth * 0.5 + gap), y: 18, z: 40, scale: 0.90 * baseScale, rotateY: -12, rotateZ: 3 },
    "outer-left": { x: -(centreWidth * 0.5 + innerWidth + outerWidth * 0.5 + gap * 2), y: 44, z: -20, scale: 0.78 * baseScale, rotateY: 18, rotateZ: -4 },
    "outer-right": { x: (centreWidth * 0.5 + innerWidth + outerWidth * 0.5 + gap * 2), y: 44, z: -20, scale: 0.78 * baseScale, rotateY: -18, rotateZ: 4 },
    hidden: { x: width * 0.58, y: 58, z: -120, scale: 0.72 * baseScale, rotateY: -22, rotateZ: 5 }
  };
};

const relaxdocTransform = (slot) => relaxdocGeometry?.[slot] || { x: 0, y: 0, z: 0, scale: 1, rotateY: 0, rotateZ: 0 };

const relaxdocApplySlot = (card, slot) => {
  const value = relaxdocTransform(slot);
  card.className = `relaxdoc-3d-card${slot === "centre" ? " is-centre" : ""}${slot.includes("left") || slot.includes("right") ? ` is-${slot}` : ""}`;
  card.style.transform = `translate3d(calc(-50% + ${value.x}px), calc(-50% + ${value.y}px), ${value.z}px) scale(${value.scale}) rotateY(${value.rotateY}deg) rotateZ(${value.rotateZ}deg)`;
  card.style.opacity = slot === "hidden" ? "0" : "1";
  card.style.visibility = slot === "hidden" ? "hidden" : "visible";
  card.style.zIndex = slot === "centre" ? "10" : slot.startsWith("inner") ? "7" : slot.startsWith("outer") ? "4" : "1";
};

const updateRelaxdocShowcase = () => {
  const cards = Array.from(relaxdocTrack?.querySelectorAll(".relaxdoc-3d-card") || []);
  cards.forEach((card, index) => {
    const offset = relaxdocModulo(index - relaxdocActiveIndex);
    let slot = "hidden";
    const compactShowcase = (relaxdocStage?.getBoundingClientRect().width || 0) < 460;
    if (offset === 0) slot = "centre";
    else if (!compactShowcase && offset === 7) slot = "inner-left";
    else if (!compactShowcase && offset === 6) slot = "outer-left";
    else if (!compactShowcase && offset === 1) slot = "inner-right";
    else if (!compactShowcase && offset === 2) slot = "outer-right";
    else if (compactShowcase && offset === 7) slot = "inner-left";
    else if (compactShowcase && offset === 1) slot = "inner-right";

    relaxdocApplySlot(card, slot);
  });

  Array.from(relaxdocDots?.querySelectorAll(".relaxdoc-3d-dot") || []).forEach((dot, index) => {
    dot.classList.toggle("is-active", index === relaxdocActiveIndex);
  });
};

const renderRelaxdocShowcase = () => {
  if (!relaxdocTrack || !relaxdocDots) return;
  relaxdocTrack.innerHTML = "";
  relaxdocDots.innerHTML = "";

  relaxdocScreens.forEach((screen, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "relaxdoc-3d-card";
    card.dataset.screenIndex = String(index);
    card.setAttribute("aria-label", `Show ${screen.name}`);
    card.innerHTML = `<img src="${screen.phone}" alt="${screen.name}" loading="eager" decoding="async" />`;
    card.addEventListener("click", () => changeRelaxdocScreen(index));
    relaxdocTrack.appendChild(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "relaxdoc-3d-dot";
    dot.setAttribute("aria-label", `Show ${screen.name}`);
    dot.addEventListener("click", () => changeRelaxdocScreen(index));
    relaxdocDots.appendChild(dot);
  });

  relaxdocScreens.forEach((screen) => {
    const image = new Image();
    image.decoding = "async";
    image.src = screen.phone;
  });

  updateRelaxdocShowcase();
};

renderRelaxdocShowcase();
relaxdocMeasureGeometry();

if (relaxdocStage) {
  const relaxdocResizeObserver = new ResizeObserver(() => {
    relaxdocMeasureGeometry();
    updateRelaxdocShowcase();
  });
  relaxdocResizeObserver.observe(relaxdocStage);
}

const stopRelaxdocAutoplay = () => {
  if (relaxdocTimer) window.clearTimeout(relaxdocTimer);
  relaxdocTimer = null;
};

const scheduleRelaxdocAutoplay = (delay = 1500) => {
  stopRelaxdocAutoplay();
  if (!relaxdocInViewport) return;
  relaxdocTimer = window.setTimeout(() => changeRelaxdocScreen(relaxdocActiveIndex + 1), delay);
};

let relaxdocHasStarted = false;

const changeRelaxdocScreen = (nextIndex) => {
  if (relaxdocTransitioning) return;
  const normalized = relaxdocModulo(nextIndex);
  if (normalized === relaxdocActiveIndex) return;

  stopRelaxdocAutoplay();
  relaxdocTransitioning = true;

  const cards = Array.from(relaxdocTrack.querySelectorAll(".relaxdoc-3d-card"));
  const oldActive = relaxdocActiveIndex;
  const startTime = performance.now();
  const duration = 900;
  const ease = (t) => t * t * (3 - 2 * t);

  const animateFrame = (now) => {
    const raw = Math.min(1, (now - startTime) / duration);
    const progress = ease(raw);

    cards.forEach((card, index) => {
      const oldOffset = relaxdocModulo(index - oldActive);
      const newOffset = relaxdocModulo(index - normalized);
      const oldSlot = relaxdocSlotForOffset(oldOffset);
      const newSlot = relaxdocSlotForOffset(newOffset);

      const from = relaxdocTransform(oldSlot);
      const to = relaxdocTransform(newSlot);

      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const z = from.z + (to.z - from.z) * progress;
      const scale = from.scale + (to.scale - from.scale) * progress;
      const rotateY = from.rotateY + (to.rotateY - from.rotateY) * progress;
      const rotateZ = from.rotateZ + (to.rotateZ - from.rotateZ) * progress;

      card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) scale(${scale}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
      card.style.opacity = newSlot === "hidden" && progress > 0.78 ? "0" : "1";
      card.style.visibility = newSlot === "hidden" && progress > 0.78 ? "hidden" : "visible";
      card.style.zIndex = newSlot === "centre" ? "10" : newSlot.startsWith("inner") ? "7" : newSlot.startsWith("outer") ? "4" : "1";
    });

    if (raw < 1) {
      requestAnimationFrame(animateFrame);
    } else {
      relaxdocActiveIndex = normalized;
      relaxdocTransitioning = false;
      updateRelaxdocShowcase();
      cards.forEach((card, index) => {
        const offset = relaxdocModulo(index - relaxdocActiveIndex);
        const visible = offset === 0 || offset === 1 || offset === 2 || offset === 6 || offset === 7;
        card.style.visibility = visible ? "visible" : "hidden";
        card.style.opacity = visible ? "1" : "0";
      });
      scheduleRelaxdocAutoplay(1500);
    }
  };

  requestAnimationFrame(animateFrame);
};

if (relaxdocStage) {
  const relaxdocObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      relaxdocInViewport = entry.isIntersecting;
      if (relaxdocInViewport) {
        if (!relaxdocHasStarted) {
          relaxdocHasStarted = true;
          scheduleRelaxdocAutoplay(1000);
        } else {
          scheduleRelaxdocAutoplay(1500);
        }
      } else {
        stopRelaxdocAutoplay();
      }
    });
  }, { threshold: 0.25 });
  relaxdocObserver.observe(relaxdocStage);
}

relaxdocDots?.addEventListener("click", (event) => {
  const dot = event.target.closest(".relaxdoc-3d-dot");
  if (!dot) return;
  changeRelaxdocScreen(Array.from(relaxdocDots.children).indexOf(dot));
});

const relaxdocSlotForOffset = (offset) => {
  const compact = (relaxdocStage?.getBoundingClientRect().width || 0) < 460;
  if (offset === 0) return "centre";
  if (!compact && offset === 7) return "inner-left";
  if (!compact && offset === 6) return "outer-left";
  if (!compact && offset === 1) return "inner-right";
  if (!compact && offset === 2) return "outer-right";
  if (compact && offset === 7) return "inner-left";
  if (compact && offset === 1) return "inner-right";
  return "hidden";
};
