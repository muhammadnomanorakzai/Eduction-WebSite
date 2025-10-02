// Courses.js - JavaScript for Courses Page
// Animation on scroll
document.addEventListener("DOMContentLoaded", function () {
  // Animated counter for stats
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

  // Course category filter
  const filterLinks = document.querySelectorAll(".category-filter .nav-link");
  const courseItems = document.querySelectorAll("[data-category]");

  filterLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      // Update active state
      filterLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      const filter = link.getAttribute("data-filter");

      // Filter courses
      courseItems.forEach((item) => {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
});
