
// MASKO MARKETPLACE

// Smooth scrolling
function scrollToSection(id) {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth"
    });
  }
}

// Homepage buttons
document.getElementById("exploreButton").addEventListener("click", () => {
  scrollToSection("services");
});

document.getElementById("findJobsButton").addEventListener("click", () => {
  scrollToSection("jobs");
});

// Search services
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("serviceSearch");
const serviceCards = document.querySelectorAll(".service-card");
const emptyMessage = document.getElementById("emptyMessage");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchTerm = searchInput.value.trim().toLowerCase();

  if (!searchTerm) {
    alert("Please enter a service to search.");
    return;
  }

  let matches = 0;

  serviceCards.forEach((card) => {
    const serviceName = card.dataset.service;
    const serviceText = card.innerText.toLowerCase();

    const found =
      serviceName.includes(searchTerm) ||
      serviceText.includes(searchTerm);

    card.style.display = found ? "block" : "none";

    if (found) matches++;
  });

  emptyMessage.hidden = matches !== 0;

  scrollToSection("services");
});

// Clear search and show all services when input is cleared
searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    serviceCards.forEach((card) => {
      card.style.display = "block";
    });

    emptyMessage.hidden = true;
  }
});

// Login and registration placeholders
document.getElementById("loginButton").addEventListener("click", () => {
  alert("MASKO login system is coming soon.");
});

function openRegistration() {
  alert("MASKO registration system is coming soon.");
}

document.getElementById("joinButton").addEventListener("click", openRegistration);
document.getElementById("ctaButton").addEventListener("click", openRegistration);

// Job buttons
document.querySelectorAll(".job-button").forEach((button) => {
  button.addEventListener("click", () => {
    alert("Job details and applications are coming soon.");
  });
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

console.log("MASKO marketplace loaded successfully!");
