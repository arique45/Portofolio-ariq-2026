// <!-- === SCROLLSPY SCRIPT === -->

document.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll(".nav-link");
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  links.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});



// Typing effect

  const el = document.getElementById("typing-text");
  const words = JSON.parse(el.dataset.words);

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        setTimeout(() => isDeleting = true, 1200); // pause setelah selesai ketik
      }
    } else {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    const speed = isDeleting ? 40 : 80;
    setTimeout(typeLoop, speed);
  }

  typeLoop();

// GSAP Animations
gsap.from(".fade", {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.2
  });

// GSAP ScrollTrigger Animations
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".fade-scroll").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 75%",   // animasi baru mulai saat elemen sudah cukup masuk layar
      toggleActions: "play none none none",
      once: true          // pastikan hanya diputar sekali
    },
    opacity: 0,
    y: 40,
    duration: 1.5,
    ease: "power2.out"
  });
});


gsap.registerPlugin(ScrollTrigger);

/* =========================
   HERO TEXT REVEAL
========================= */
gsap.utils.toArray(".reveal-text").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 75%",
      once: true
    },
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  });
});
/* =========================
   HERO TEXT REVEAL-welcome to my personal web
========================= */
gsap.utils.toArray(".reveal-web").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 100%",
      once: true
    },
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  });
});
/* =========================
FADE IN FROM LEFT
========================= */
gsap.utils.toArray(".reveal-left").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
      once: true
    },
    x: -200,          // dari kiri
    opacity: 0,
    duration: 2,
    ease: "power3.out"
  });
});
/* =========================
FADE IN up scale
========================= */
gsap.utils.toArray(".reveal-ups").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 70%",
      once: true
    },
    y: 60,          // bawah ke atas
    opacity: 0,
    scale: 0.75,
    duration: 1.1,
    ease: "power4.out"
  });
});

/* =========================
   CARD SCALE-IN
========================= */
gsap.utils.toArray(".reveal-card").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      once: true
    },
    scale: 0.75,
    opacity: 0,
    duration: 1.1,
    ease: "power3.out"
  });
});

//responsive animasi 
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add("(min-width: 1024px)", () => {
  gsap.utils.toArray(".reveal-responsive").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true
      },
      x: -100,
      opacity: 0,
      duration: 1.3,
      ease: "power3.out"
    });
  });
});

mm.add("(max-width: 1023px)", () => {
  gsap.utils.toArray(".reveal-responsive").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true
      },
      y: 60,
      opacity: 0,
      duration: 0.9,
      ease: "power2.out"
    });
  });
});
