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
            <img src="${project.image}" alt="${project.title}" loading="eager" decoding="async" />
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

  Promise.all(projects.map((project) => {
    const image = new Image();
    image.src = project.image;
    return image.decode?.().catch(() => undefined);
  })).then(() => {
    if (selectedWorkInViewport) startSelectedWorkAutoplay(1500);
  });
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

    setTimeout(() => animateFrame(performance.now()), 16);
  };

  requestAnimationFrame(animateFrame);
};

const changeProjectCoordinated = (direction) => {
  if (selectedWorkTransitioning || projects.length < 2) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    activeProjectIndex = normalizeIndex(activeProjectIndex + direction, projects.length);
    updateProjectCarousel();
    startSelectedWorkAutoplay(1500);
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
  const incomingIndex = normalizeIndex(activeProjectIndex + (forward ? 2 : -2), projects.length);
  const heading = document.getElementById("selected-work-active-heading");
  const link = document.getElementById("selected-work-active-link");

  const positionForSlot = (slot) => {
    if (slot === "active") return { x: 0, y: 0, scale: 1, rotate: 0 };
    if (slot === "left") return { x: -300, y: 28, scale: 0.78, rotate: -8 };
    if (slot === "right") return { x: 300, y: 28, scale: 0.78, rotate: 8 };
    return { x: 0, y: 42, scale: 0.72, rotate: 0 };
  };

  const ease = (t) => t * t * (3 - 2 * t);
  const duration = 1000;
  const startTime = performance.now();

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
      } else if (index === incomingIndex) {
        fromSlot = "hidden";
        toSlot = forward ? "right" : "left";
      }

      let from = positionForSlot(fromSlot);
      let to = positionForSlot(toSlot);

      if (index === incomingIndex) {
        from = forward
          ? { x: 430, y: 42, scale: 0.72, rotate: 12 }
          : { x: -430, y: 42, scale: 0.72, rotate: -12 };
      }

      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const scale = from.scale + (to.scale - from.scale) * progress;
      const rotate = from.rotate + (to.rotate - from.rotate) * progress;

      let opacity = 1;
      if (fromSlot === "hidden") opacity = Math.min(1, raw / 0.18);
      if (toSlot === "hidden") opacity = Math.max(0, 1 - raw / 0.72);

      wrapper.style.visibility = opacity > 0.02 ? "visible" : "hidden";
      wrapper.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale}) rotate(${rotate}deg)`;
      wrapper.style.opacity = String(opacity);

      if (toSlot === "active") wrapper.style.zIndex = "3";
      else if (fromSlot === "active") wrapper.style.zIndex = progress < 0.55 ? "3" : "2";
      else wrapper.style.zIndex = fromSlot === "hidden" ? "1" : "2";
    });

    if (raw < 1) {
      setTimeout(() => animateFrame(performance.now()), 16);
    } else {
      wrappers.forEach((wrapper) => {
        wrapper.style.visibility = "";
        wrapper.style.transform = "";
        wrapper.style.opacity = "";
        wrapper.style.zIndex = "";
      });

      activeProjectIndex = newIndex;
      updateProjectCarousel();

      if (heading) {
        heading.style.opacity = "1";
        heading.style.transform = "";
      }
      if (link) {
        link.style.opacity = "1";
        link.style.transform = "";
        link.removeAttribute("aria-disabled");
        link.style.pointerEvents = "";
      }

      selectedWorkTransitioning = false;
      startSelectedWorkAutoplay(1500);
    }
  };

  requestAnimationFrame(animateFrame);
};

window.addEventListener("pointermove", (event) => {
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

projectPrevious?.addEventListener("click", () => changeProjectCoordinated(-1));
projectNext?.addEventListener("click", () => changeProjectCoordinated(1));

carouselDots?.addEventListener("click", (event) => {
  const dot = event.target.closest(".carousel-dot");
  if (!dot) return;
  const index = Array.from(carouselDots.children).indexOf(dot);
  if (index !== activeProjectIndex) {
    const direction = normalizeIndex(index - activeProjectIndex, projects.length) <= projects.length / 2 ? 1 : -1;
    changeProjectCoordinated(direction);
  }
});

projectList?.addEventListener("click", (event) => {
  const wrapper = event.target.closest(".selected-work-image-wrapper");
  if (!wrapper || wrapper.classList.contains("is-image-active") || wrapper.classList.contains("is-image-hidden")) return;
  const index = Number(wrapper.dataset.projectIndex);
  if (index === normalizeIndex(activeProjectIndex - 1, projects.length)) changeProjectCoordinated(-1);
  else if (index === normalizeIndex(activeProjectIndex + 1, projects.length)) changeProjectCoordinated(1);
});

projectList?.addEventListener("pointerdown", (event) => {
  touchStartX = event.clientX;
});

projectList?.addEventListener("pointerup", (event) => {
  const distance = event.clientX - touchStartX;
  if (Math.abs(distance) > 42) changeProjectCoordinated(distance > 0 ? -1 : 1);
});

projectList?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") changeProjectCoordinated(-1);
  if (event.key === "ArrowRight") changeProjectCoordinated(1);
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

const startSelectedWorkAutoplay = (delay = 1500) => {
  stopSelectedWorkAutoplay();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!selectedWorkInViewport || projects.length < 2) return;
  selectedWorkHasStarted = true;
  selectedWorkAutoplayTimer = window.setTimeout(() => {
    selectedWorkAutoplayTimer = null;
    changeProjectCoordinated(1);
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
const relaxdocVisibleBounds = [
  { iw: 1122, ih: 1402, bx: 257, by: 99, bw: 607, bh: 1210 },
  { iw: 1122, ih: 1402, bx: 257, by: 99, bw: 607, bh: 1210 },
  { iw: 1122, ih: 1402, bx: 253, by: 74, bw: 617, bh: 1246 },
  { iw: 1122, ih: 1402, bx: 258, by: 108, bw: 605, bh: 1154 },
  { iw: 1024, ih: 1536, bx: 153, by: 88, bw: 715, bh: 1356 },
  { iw: 1122, ih: 1402, bx: 246, by: 68, bw: 628, bh: 1272 },
  { iw: 1122, ih: 1402, bx: 249, by: 57, bw: 625, bh: 1273 },
  { iw: 1122, ih: 1402, bx: 271, by: 85, bw: 581, bh: 1233 }
];
let relaxdocActiveIndex = 0;
let relaxdocTransitioning = false;
let relaxdocGeometry = null;
let relaxdocAnimationFrame = null;
let relaxdocAutoplayTimer = null;

const relaxdocModulo = (index) => (index + relaxdocScreens.length) % relaxdocScreens.length;

const relaxdocMeasureGeometry = () => {
  if (!relaxdocStage) return;
  const width = relaxdocStage.getBoundingClientRect().width;
  const mobile = width < 520;
  const tablet = width < 620;
  const centreHeight = mobile ? 250 : tablet ? 430 : 460;
  const sideHeight = mobile ? 200 : tablet ? 350 : 380;
  const centreWidth = centreHeight * 0.502;
  const sideWidth = sideHeight * 0.502;
  const gap = mobile ? 10 : 16;
  const d = (centreWidth + sideWidth) * 0.5 + gap;
  const boundaryX = width * 0.5 + sideWidth * 0.5 + 10;

  relaxdocGeometry = {
    width,
    centre: { x: 0, y: 0, z: 100, height: centreHeight, scale: 1, rotateY: 0, rotateZ: 0 },
    left: { x: -d, y: 16, z: 20, height: sideHeight, scale: 1, rotateY: 6, rotateZ: -4 },
    right: { x: d, y: 16, z: 20, height: sideHeight, scale: 1, rotateY: -6, rotateZ: 4 },
    leftExit: { x: -boundaryX, y: 30, z: -40, height: sideHeight * 0.9, scale: 0.9, rotateY: 10, rotateZ: -5 },
    rightEntry: { x: boundaryX, y: 30, z: -40, height: sideHeight * 0.9, scale: 0.9, rotateY: -10, rotateZ: 5 },
    hidden: { x: boundaryX, y: 30, z: -80, height: sideHeight * 0.82, scale: 0.82, rotateY: -10, rotateZ: 5 }
  };
};

const relaxdocEase = (t) => t * t * (3 - 2 * t);

const relaxdocApplyTransform = (card, position, screenIndex) => {
  const bounds = relaxdocVisibleBounds[screenIndex];
  const scale = position.height / bounds.bh;
  const visibleWidth = bounds.bw * scale;
  const canvasWidth = bounds.iw * scale;
  const canvasHeight = bounds.ih * scale;
  const centreOffsetX = (bounds.bx + bounds.bw * 0.5 - bounds.iw * 0.5) * scale;
  const centreOffsetY = (bounds.by + bounds.bh * 0.5 - bounds.ih * 0.5) * scale;
  const image = card.querySelector("img");

  card.style.width = `${visibleWidth}px`;
  card.style.height = `${position.height}px`;
  card.style.transform = `translate3d(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px), ${position.z}px) scale(${position.scale}) rotateY(${position.rotateY}deg) rotateZ(${position.rotateZ}deg)`;
  if (image) {
    image.style.width = `${canvasWidth}px`;
    image.style.height = `${canvasHeight}px`;
    image.style.left = `calc(50% - ${centreOffsetX}px)`;
    image.style.top = `calc(50% - ${centreOffsetY}px)`;
    image.style.transform = "translate(-50%, -50%)";
  }
};

const relaxdocApplyRestState = () => {
  if (!relaxdocTrack || !relaxdocGeometry) return;
  const cards = Array.from(relaxdocTrack.querySelectorAll(".relaxdoc-3d-card"));
  const leftIndex = relaxdocModulo(relaxdocActiveIndex - 1);
  const rightIndex = relaxdocModulo(relaxdocActiveIndex + 1);

  cards.forEach((card, index) => {
    card.className = "relaxdoc-3d-card";
    card.style.opacity = "0";
    card.style.visibility = "hidden";
    card.style.zIndex = "1";

    let positionName = "hidden";
    if (index === leftIndex) positionName = "left";
    else if (index === relaxdocActiveIndex) positionName = "centre";
    else if (index === rightIndex) positionName = "right";

    if (positionName !== "hidden") {
      relaxdocApplyTransform(card, relaxdocGeometry[positionName], index);
      card.classList.add(`is-${positionName}`);
      card.style.opacity = "1";
      card.style.visibility = "visible";
      card.style.zIndex = positionName === "centre" ? "10" : "7";
    } else {
      relaxdocApplyTransform(card, relaxdocGeometry.hidden, index);
    }
  });
};

const renderRelaxdocShowcase = async () => {
  if (!relaxdocTrack) return;
  relaxdocTrack.replaceChildren();

  relaxdocScreens.forEach((screen, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "relaxdoc-3d-card";
    card.dataset.screenIndex = String(index);
    card.setAttribute("aria-label", `Show ${screen.name}`);
    card.innerHTML = `<img src="${screen.phone}" alt="${screen.name}" loading="eager" decoding="async" />`;
    card.addEventListener("click", () => changeRelaxdocScreen(index));
    relaxdocTrack.appendChild(card);
  });

  relaxdocMeasureGeometry();
  await Promise.all(relaxdocScreens.map((screen) => {
    const image = new Image();
    image.src = screen.phone;
    return image.decode?.().catch(() => undefined);
  }));
  relaxdocApplyRestState();
  relaxdocScheduleAutoplay(1000);
};

const relaxdocInterpolate = (from, to, progress) => ({
  x: from.x + (to.x - from.x) * progress,
  y: from.y + (to.y - from.y) * progress,
  z: from.z + (to.z - from.z) * progress,
  height: from.height + (to.height - from.height) * progress,
  scale: from.scale + (to.scale - from.scale) * progress,
  rotateY: from.rotateY + (to.rotateY - from.rotateY) * progress,
  rotateZ: from.rotateZ + (to.rotateZ - from.rotateZ) * progress
});

const changeRelaxdocScreen = (nextIndex) => {
  if (relaxdocTransitioning || !relaxdocGeometry) return;
  const normalized = relaxdocModulo(nextIndex);
  if (normalized === relaxdocActiveIndex) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    relaxdocActiveIndex = normalized;
    relaxdocApplyRestState();
    relaxdocScheduleAutoplay(1500);
    return;
  }

  relaxdocTransitioning = true;
  if (relaxdocAnimationFrame) cancelAnimationFrame(relaxdocAnimationFrame);
  if (relaxdocAutoplayTimer) window.clearTimeout(relaxdocAutoplayTimer);

  const cards = Array.from(relaxdocTrack.querySelectorAll(".relaxdoc-3d-card"));
  const oldActive = relaxdocActiveIndex;
  const outgoingLeftIndex = relaxdocModulo(oldActive - 1);
  const oldCentreIndex = oldActive;
  const oldRightIndex = relaxdocModulo(oldActive + 1);
  const incomingRightIndex = relaxdocModulo(oldActive + 2);
  const startTime = performance.now();
  const duration = 1000;

  cards.forEach((card, index) => {
    if (index === outgoingLeftIndex || index === oldCentreIndex || index === oldRightIndex || index === incomingRightIndex) {
      card.style.visibility = "visible";
      card.style.opacity = "1";
    }
  });

  const animateFrame = (now) => {
    const raw = Math.min(1, (now - startTime) / duration);
    const progress = relaxdocEase(raw);
    const orbitalLift = Math.sin(Math.PI * progress);

    cards.forEach((card, index) => {
      let from;
      let to;

      if (index === outgoingLeftIndex) {
        from = relaxdocGeometry.left;
        to = relaxdocGeometry.leftExit;
      } else if (index === oldCentreIndex) {
        from = relaxdocGeometry.centre;
        to = relaxdocGeometry.left;
      } else if (index === oldRightIndex) {
        from = relaxdocGeometry.right;
        to = relaxdocGeometry.centre;
      } else if (index === incomingRightIndex) {
        from = relaxdocGeometry.rightEntry;
        to = relaxdocGeometry.right;
      } else {
        return;
      }

      const position = relaxdocInterpolate(from, to, progress);
      if (index === oldCentreIndex || index === oldRightIndex) position.y -= orbitalLift * 14;
      if (index === incomingRightIndex) position.y -= orbitalLift * 8;

      relaxdocApplyTransform(card, position, index);
      card.style.zIndex = index === oldRightIndex ? "10" : index === oldCentreIndex ? (progress < 0.55 ? "9" : "7") : index === outgoingLeftIndex ? "5" : "6";

      if (index === outgoingLeftIndex) card.style.opacity = String(Math.max(0, 1 - Math.pow(progress, 1.5)));
      else if (index === incomingRightIndex) card.style.opacity = String(Math.min(1, progress / 0.12));
      else card.style.opacity = "1";
    });

    if (raw < 1) {
      relaxdocAnimationFrame = requestAnimationFrame(animateFrame);
    } else {
      relaxdocActiveIndex = normalized;
      relaxdocTransitioning = false;
      relaxdocApplyRestState();
      relaxdocScheduleAutoplay(1500);
    }
  };

  relaxdocAnimationFrame = requestAnimationFrame(animateFrame);
};

const relaxdocScheduleAutoplay = (delay = 1500) => {
  if (relaxdocAutoplayTimer) window.clearTimeout(relaxdocAutoplayTimer);
  relaxdocAutoplayTimer = window.setTimeout(() => {
    if (!document.hidden) changeRelaxdocScreen(relaxdocActiveIndex + 1);
  }, delay);
};

if (relaxdocStage) {
  const relaxdocResizeObserver = new ResizeObserver(() => {
    relaxdocMeasureGeometry();
    if (!relaxdocTransitioning) relaxdocApplyRestState();
  });
  relaxdocResizeObserver.observe(relaxdocStage);
}

renderRelaxdocShowcase();
