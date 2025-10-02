// Animation on scroll
document.addEventListener("DOMContentLoaded", function () {
  // Fade-in elements
  const fadeElements = document.querySelectorAll(".fade-in");

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  fadeElements.forEach((el) => {
    fadeObserver.observe(el);
  });

  // Timeline animation
  const timelineItems = document.querySelectorAll(".timeline-item");

  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.2}s`;
    timelineObserver.observe(item);
  });

  // Stats counter
  const statNumbers = document.querySelectorAll(".stat-number");
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute("data-count");
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;

          const counter = setInterval(() => {
            current += step;
            if (current >= target) {
              clearInterval(counter);
              entry.target.textContent = target;
            } else {
              entry.target.textContent = Math.floor(current);
            }
          }, 16);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((num) => {
    statsObserver.observe(num);
  });
});
