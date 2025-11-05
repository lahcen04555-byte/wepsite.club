

(function () {
  "use strict";

  // ===== Ripple effect =====
  function createRipple(target, clientX, clientY) {
    const rect = target.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const span = document.createElement("span");
    span.className = "ripple";
    span.style.left = x + "px";
    span.style.top = y + "px";
    target.appendChild(span);

    setTimeout(() => {
      if (span.parentNode) span.remove();
    }, 900);
  }

  document.addEventListener("pointerdown", function (e) {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    createRipple(btn, e.clientX, e.clientY);
  }, { passive: true });

  // ===== Button click handlers =====
  function handleAction(name) {
    console.log("Action:", name);
    if (name === "Home" || name === "home") {
      document.querySelectorAll(".btn").forEach(b => b.removeAttribute("aria-current"));
      const home = document.getElementById("homeBtn");
      if (home) home.setAttribute("aria-current", "page");
    }
  }

  const btnMap = [
    { id: "homebtn", name: "Home" },
    { id: "joinbtn", name: "Join" },
    { id: "aboutbtn", name: "Aboutus" },
    { id: "contacbtn", name: "Contact" }
  ];

  btnMap.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;
    el.addEventListener("click", ev => {
      if (el.tagName.toLowerCase() === "a") ev.preventDefault();
      handleAction(item.name);
    });
  });

  // ===== Cards Slider (Events) =====
  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
    const dots = document.querySelectorAll(".card-dots .dot");
    let currentIndex = 0;

    function showCard(index) {
      cards.forEach((card, i) => card.classList.toggle("active", i === index));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    }

    if (cards.length > 0) cards[0].classList.add("active");
    if (dots.length > 0) dots[0].classList.add("active");

    const nextBtn = document.querySelector(".card-controls .next");
    const prevBtn = document.querySelector(".card-controls .prev");

    nextBtn?.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % cards.length;
      showCard(currentIndex);
    });

    prevBtn?.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      showCard(currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        currentIndex = i;
        showCard(currentIndex);
      });
    });

    showCard(currentIndex);
  });
document.querySelectorAll('.flip-btn').forEach(button => {
  button.addEventListener('click', e => {
    const card = e.target.closest('.card');
    card.classList.toggle('flipped');
  });
});

  // ===== Image Carousel =====
  document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.querySelector(".carousel");
    const items = document.querySelectorAll(".carousel-item");
    const dots = document.querySelectorAll(".carousel-dots .dot");
    const prev = document.querySelector(".carousel-controls .prev");
    const next = document.querySelector(".carousel-controls .next");

    let current = 0;

    function updateCarousel(index) {
      carousel.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    }

    next?.addEventListener("click", () => {
      current = (current + 1) % items.length;
      updateCarousel(current);
    });

    prev?.addEventListener("click", () => {
      current = (current - 1 + items.length) % items.length;
      updateCarousel(current);
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        current = i;
        updateCarousel(current);
      });
    });

    setInterval(() => {
      current = (current + 1) % items.length;
      updateCarousel(current);
    }, 10000);

    updateCarousel(current);
  });

})();
 

(function(){
  const body = document.body;
  const bg = document.createElement('div');
  bg.classList.add('quantum-bg');
  body.appendChild(bg);

  const dotsCount = window.innerWidth < 600 ? 12 : 25;
 // عدد النقاط
  for(let i=0;i<dotsCount;i++){
    const dot = document.createElement('div');
    dot.classList.add('quantum-dot');
    dot.style.left = Math.random()*100 + '%';
    dot.style.top = Math.random()*100 + '%';
    dot.style.setProperty('--x', (Math.random()*200-100)+'px');
    dot.style.setProperty('--y', (Math.random()*200-100)+'px');
    dot.style.animationDuration = (Math.random()*5+3)+'s';
    dot.style.animationDelay = (Math.random()*5)+'s';
    bg.appendChild(dot);
  }
})();
