const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-links");
const heroCarousel = document.getElementById("heroCarousel");
const planZones = document.querySelectorAll(".plan-zone");
const planDetails = document.getElementById("planDetails");
const floorPlan = document.querySelector(".floor-plan");
const planTooltip = document.getElementById("planTooltip");
const planTooltipImage = document.getElementById("planTooltipImage");
const planTooltipTitle = document.getElementById("planTooltipTitle");
const planTooltipCopy = document.getElementById("planTooltipCopy");
const pricingToggle = document.getElementById("pricing-toggle");
const boothLabel = document.getElementById("booth-label");
const partnerLabel = document.getElementById("partner-label");
const priceAmounts = document.querySelectorAll(".price-amount");
const galleryTrack = document.querySelector(".gallery-track");
const galleryPrev = document.querySelector(".gallery-prev");
const galleryNext = document.querySelector(".gallery-next");
const galleryDots = document.querySelector(".gallery-dots");
const faqBoxes = document.querySelectorAll(".faq-box");
const scrollUp = document.querySelector(".scroll-up");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const trackCards = document.querySelectorAll(".track-card");
const pageSections = document.querySelectorAll("main > section");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menu.classList.toggle("open", !expanded);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (pageSections.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  pageSections.forEach((section, index) => {
    const sectionNumber = index + 1;
    if (sectionNumber === 1) return;
    if (sectionNumber % 2 === 0) {
      section.classList.add("scroll-reveal");
      revealObserver.observe(section);
    } else {
      section.classList.add("scroll-reveal-alt");
      revealObserver.observe(section);
    }
  });
}

if (heroCarousel) {
  const slides = [
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
  ];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % slides.length;
    heroCarousel.src = slides[index];
  }, 3600);
}

const planCopy = {
  central: {
    title: "Central Expo",
    summary: "Prime showcase floor for anchor exhibitors, product launches, and the highest attendee traffic.",
    image: "https://images.unsplash.com/photo-1515162305280-8b211f9f5c6b?auto=format&fit=crop&w=700&q=80",
  },
  north: {
    title: "North Wing",
    summary: "A quieter business zone for consultations, buyer matching, supplier meetings, and partner briefings.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=700&q=80",
  },
  south: {
    title: "South Wing",
    summary: "Activation area for live demos, retail campaigns, launch offers, and interactive brand experiences.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=700&q=80",
  },
};

planZones.forEach((zone) => {
  const key = zone.dataset.zone;
  const setTooltipAtZone = () => {
    const zoneBox = zone.getBoundingClientRect();
    const planBox = floorPlan?.getBoundingClientRect();
    if (!planBox || !planTooltip) return;
    const x = zoneBox.left + zoneBox.width / 2 - planBox.left;
    const y = zoneBox.top + zoneBox.height / 2 - planBox.top;
    planTooltip.style.setProperty("--tooltip-x", `${x}px`);
    planTooltip.style.setProperty("--tooltip-y", `${y}px`);
  };
  const showTooltip = () => {
    const info = planCopy[key];
    if (!info || !planTooltip) return;
    setTooltipAtZone();
    if (planTooltipImage) {
      planTooltipImage.src = info.image;
      planTooltipImage.alt = `${info.title} preview`;
    }
    if (planTooltipTitle) planTooltipTitle.textContent = info.title;
    if (planTooltipCopy) planTooltipCopy.textContent = info.summary;
    if (planDetails) planDetails.textContent = `${info.title}: ${info.summary}`;
    planTooltip.classList.add("active");
  };
  const hideTooltip = () => {
    planTooltip?.classList.remove("active");
    if (planDetails && !document.querySelector(".plan-zone.active")) {
      planDetails.textContent = "Hover a zone to preview the area, or click to keep it selected.";
    }
  };
  const activateZone = () => {
    planZones.forEach((item) => item.classList.remove("active"));
    zone.classList.add("active");
    if (planDetails && planCopy[key]) {
      planDetails.textContent = `${planCopy[key].title}: ${planCopy[key].summary}`;
    }
  };

  zone.addEventListener("mouseenter", showTooltip);
  zone.addEventListener("mouseleave", hideTooltip);
  zone.addEventListener("focus", showTooltip);
  zone.addEventListener("blur", hideTooltip);
  zone.addEventListener("click", activateZone);
  zone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateZone();
      showTooltip();
    }
  });
});

if (pricingToggle) {
  pricingToggle.addEventListener("change", () => {
    const partner = pricingToggle.checked;
    priceAmounts.forEach((amount) => {
      amount.textContent = partner ? amount.dataset.partner : amount.dataset.booth;
    });
    boothLabel?.classList.toggle("muted", partner);
    partnerLabel?.classList.toggle("muted", !partner);
  });
}

if (galleryTrack && galleryDots) {
  const slides = Array.from(galleryTrack.children);
  let current = 0;

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to gallery item ${index + 1}`);
    dot.addEventListener("click", () => {
      current = index;
      updateGallery();
    });
    galleryDots.appendChild(dot);
  });

  const updateGallery = () => {
    const slide = slides[0];
    const gap = 24;
    const width = slide ? slide.getBoundingClientRect().width + gap : 0;
    const visible = window.matchMedia("(max-width: 980px)").matches ? 1 : 2;
    const maxIndex = Math.max(slides.length - visible, 0);
    current = Math.min(current, maxIndex);
    galleryTrack.style.transform = `translateX(-${current * width}px)`;
    galleryDots.querySelectorAll("button").forEach((dot, index) => {
      dot.classList.toggle("active", index === current);
      dot.hidden = index > maxIndex;
    });
  };

  galleryPrev?.addEventListener("click", () => {
    const visible = window.matchMedia("(max-width: 980px)").matches ? 1 : 2;
    const maxIndex = Math.max(slides.length - visible, 0);
    current = current <= 0 ? maxIndex : current - 1;
    updateGallery();
  });

  galleryNext?.addEventListener("click", () => {
    const visible = window.matchMedia("(max-width: 980px)").matches ? 1 : 2;
    const maxIndex = Math.max(slides.length - visible, 0);
    current = current >= maxIndex ? 0 : current + 1;
    updateGallery();
  });

  window.addEventListener("resize", updateGallery);
  updateGallery();
}

if (trackCards.length === 4) {
  let trackItems = [
    {
      number: "01",
      date: "May 28, 2026",
      title: "Opening day showcase and chamber welcome",
      description: "Launch offers, introduce your booth team, and meet early buyer traffic.",
      label: "Show opening day showcase track",
    },
    {
      number: "02",
      date: "May 29, 2026",
      title: "MSME growth and supplier matching",
      description: "Connect with buyers, vendors, and chamber partners supporting local enterprise growth.",
      label: "Show MSME growth track",
    },
    {
      number: "03",
      date: "May 29, 2026",
      title: "Investment, logistics, and regional partnerships",
      description: "Explore financing, distribution, and regional collaboration opportunities for expanding teams.",
      label: "Show investment and logistics track",
    },
    {
      number: "04",
      date: "May 30, 2026",
      title: "Closing deals and post-expo follow-through",
      description: "Turn expo conversations into scheduled meetings, proposals, and next-step commitments.",
      label: "Show closing deals track",
    },
  ];

  const renderTrackCards = () => {
    trackCards.forEach((card, index) => {
      const item = trackItems[index];
      card.classList.remove("track-swapping");
      void card.offsetWidth;
      card.setAttribute("aria-label", item.label);
      if (index === 0) {
        card.innerHTML = `
          <div class="blog-icon">${item.number}</div>
          <p>${item.date}</p>
          <h3>${item.title}</h3>
          <span>${item.description}</span>
        `;
      } else {
        card.innerHTML = `
          <div class="blog-icon small">${item.number}</div>
          <div>
            <p>${item.date}</p>
            <h3>${item.title}</h3>
            <span>${item.description}</span>
          </div>
        `;
      }
      card.classList.add("track-swapping");
    });
  };

  const rotateTrackCards = (index) => {
    if (index === 0) return;
    trackItems = [...trackItems.slice(index), ...trackItems.slice(0, index)];
    renderTrackCards();
    if (window.matchMedia("(max-width: 980px)").matches) {
      trackCards[0].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  trackCards.forEach((card, index) => {
    card.addEventListener("click", () => rotateTrackCards(index));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        rotateTrackCards(index);
      }
    });
  });
}

faqBoxes.forEach((box) => {
  const button = box.querySelector("button");
  const answer = box.querySelector(".faq-answer");

  button?.addEventListener("click", () => {
    const open = box.getAttribute("data-open") === "true";
    box.setAttribute("data-open", String(!open));
    button.setAttribute("aria-expanded", String(!open));
    answer?.classList.toggle("open", !open);
  });
});

if (scrollUp) {
  window.addEventListener("scroll", () => {
    scrollUp.classList.toggle("visible", window.scrollY > 500);
  });

  scrollUp.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (parallaxItems.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let ticking = false;

  const updateParallax = () => {
    const viewportMiddle = window.innerHeight / 2;

    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const depth = Number(item.dataset.parallax || 12);
      const itemMiddle = rect.top + rect.height / 2;
      const distance = (itemMiddle - viewportMiddle) / window.innerHeight;
      const y = Math.max(Math.min(distance * depth, depth), -depth);
      item.style.setProperty("--parallax-y", `${y.toFixed(2)}px`);
    });

    ticking = false;
  };

  const requestParallax = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };

  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);
  updateParallax();
}
