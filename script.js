// Small interactive features for Shruti's portfolio.
document.addEventListener("DOMContentLoaded", function () {
  // Keep the footer year current automatically.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu: open it, then close it after a section is selected.
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Fade sections in as they appear on screen.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  // Copy the email address from the contact section.
  const copyButton = document.getElementById("copyEmail");
  const feedback = document.getElementById("copyFeedback");
  if (copyButton && feedback) {
    copyButton.addEventListener("click", async function () {
      const email = copyButton.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = "Email copied to clipboard!";
      } catch (error) {
        // If browser permissions block copying, show the address instead.
        feedback.textContent = "Your email is " + email;
      }
    });
  }

  // Remind you to set your GitHub URL before using that link.
  const github = document.querySelector(".github-link");
  if (github) {
    github.addEventListener("click", function (event) {
      if (github.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Open index.html and replace the GitHub link placeholder with your profile URL.");
      }
    });
  }
});
