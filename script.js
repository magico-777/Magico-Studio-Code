/* ===========================
   script.js — Ahmed Al-Magico Portfolio
   Modular, clean, production-ready
   =========================== */

(function () {
  "use strict";

  /* ===========================
     1. GSAP + ScrollTrigger Init
     =========================== */
  gsap.registerPlugin(ScrollTrigger);

  /* ===========================
     2. Custom Cursor (GSAP)
     =========================== */
  const cursor = document.getElementById("cursor");
  const cursorDot = document.getElementById("cursorDot");

  if (cursor && cursorDot) {
    let mouseX = 0, mouseY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.05,
        ease: "none",
      });

      // Outer ring trails with ease
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    // Scale on hover
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursor, { scale: 1.5, duration: 0.25 });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(cursor, { scale: 1, duration: 0.25 });
      });
    });
  }

  /* ===========================
     3. Three.js Starfield
     =========================== */
  function initThreeBackground() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas || typeof THREE === "undefined") return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 300;

    // Stars geometry
    const starCount = 2500;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      positions[i3]     = (Math.random() - 0.5) * 1000;
      positions[i3 + 1] = (Math.random() - 0.5) * 1000;
      positions[i3 + 2] = (Math.random() - 0.5) * 1000;

      // Mix white and gold stars
      const isGold = Math.random() < 0.12;
      if (isGold) {
        colors[i3]     = 212 / 255;
        colors[i3 + 1] = 175 / 255;
        colors[i3 + 2] = 55  / 255;
      } else {
        const brightness = 0.5 + Math.random() * 0.5;
        colors[i3]     = brightness;
        colors[i3 + 1] = brightness;
        colors[i3 + 2] = brightness;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color",    new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 1.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    // Mouse parallax
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    window.addEventListener("mousemove", (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    });

    // Animate
    function animate() {
      requestAnimationFrame(animate);

      // Gentle rotation
      stars.rotation.y += 0.0003;
      stars.rotation.x += 0.0001;

      // Mouse parallax with lerp
      currentX += (targetX - currentX) * 0.03;
      currentY += (targetY - currentY) * 0.03;
      camera.position.x = currentX * 30;
      camera.position.y = -currentY * 20;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    window.addEventListener("resize", onResize);
  }

  initThreeBackground();

  /* ===========================
     4. Navbar
     =========================== */
  const navbar  = document.querySelector(".navbar");
  const toggle  = document.getElementById("navToggle");
  const navMenu = document.getElementById("navLinks");

  // Scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  // Mobile toggle
  if (toggle && navMenu) {
    toggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close on link click
    navMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks  = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });

  /* ===========================
     5. GSAP ScrollTrigger Reveals
     =========================== */
  function initRevealAnimations() {
    const elements = document.querySelectorAll(".reveal-up");

    elements.forEach((el, i) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        delay: (i % 3) * 0.1, // slight stagger in groups
      });
    });
  }

  // Hero entrance animation
  function initHeroAnimation() {
    const heroElements = document.querySelectorAll(
      ".hero .reveal-up"
    );
    gsap.to(heroElements, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.15,
      delay: 0.3,
    });
  }

  initRevealAnimations();
  initHeroAnimation();

  /* ===========================
     6. Portfolio card tilt effect
     =========================== */
  document.querySelectorAll(".portfolio-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotX   = ((y - cy) / cy) * -4;
      const rotY   = ((x - cx) / cx) *  4;

      gsap.to(card, {
        rotateX: rotX,
        rotateY: rotY,
        transformPerspective: 800,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "power3.out",
      });
    });
  });

  /* ===========================
     7. Pricing card hover glow
     =========================== */
  document.querySelectorAll(".pricing-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x    = ((e.clientX - rect.left) / rect.width)  * 100;
      const y    = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty("--glow-x", `${x}%`);
      card.style.setProperty("--glow-y", `${y}%`);
    });
  });

  /* ===========================
     8. Smooth scroll polyfill
        (for browsers without native support)
     =========================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ===========================
     9. Counter animation for Hero stats
     =========================== */
  function animateCounters() {
    document.querySelectorAll(".stat-num").forEach((el) => {
      const target = parseInt(el.textContent);
      if (isNaN(target)) return;

      const suffix = el.textContent.replace(/[0-9]/g, "");
      let start = 0;
      const duration = 1500;
      const startTime = performance.now();

      function update(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        start = Math.floor(eased * target);
        el.textContent = start + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      // Trigger when visible
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(update);
          obs.disconnect();
        }
      }, { threshold: 0.5 });

      obs.observe(el);
    });
  }

  animateCounters();

  /* ===========================
     10. Scroll progress indicator
     =========================== */
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    right: 0;
    width: 3px;
    height: 0%;
    background: linear-gradient(to bottom, #D4AF37, rgba(212,175,55,0.3));
    z-index: 9998;
    transition: height 0.1s;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.height = scrollPercent + "%";
  }, { passive: true });

})();
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
});