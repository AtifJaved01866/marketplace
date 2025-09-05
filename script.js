// ================= Counters =================
const counters = document.querySelectorAll('.counter');
const speed = 200; // smaller = faster

const animateCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;

  const updateCount = () => {
    const increment = Math.ceil(target / speed);
    if (count < target) {
      count += increment;
      counter.innerText = count;
      setTimeout(updateCount, 40);
    } else {
      counter.innerText = target + "+"; // add + only at end
    }
  };
  updateCount();
};

// Run counters only when visible
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target); // only once
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => {
  observer.observe(counter);
});


// ================= Projects Section =================
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentPage = 1;
const itemsPerPage = 3; // ✅ 3 projects per page
let currentFilter = "all";

// Show Projects with animation
function showProjects() {
  let filteredProjects = Array.from(projectCards).filter(card =>
    currentFilter === "all" || card.classList.contains(currentFilter)
  );

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let projectsToShow = filteredProjects.slice(start, end);

  // Hide all projects first
  projectCards.forEach(card => {
    card.style.display = "none";
    card.classList.remove("show");
  });

  // Show filtered projects with animation
  projectsToShow.forEach((card, i) => {
    setTimeout(() => {
      card.style.display = "block";
      card.classList.add("show");
    }, i * 150);
  });

  // Pagination buttons state
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = end >= filteredProjects.length;
}

// Filter Buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.getAttribute("data-filter");
    currentPage = 1; // reset to first page
    showProjects();
  });
});

// Pagination
nextBtn.addEventListener("click", () => {
  currentPage++;
  showProjects();
});

prevBtn.addEventListener("click", () => {
  currentPage--;
  showProjects();
});

// Init
showProjects();


// Modal Elements
const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalTech = document.getElementById("modal-tech");
const modalLive = document.getElementById("modal-live");
const modalGithub = document.getElementById("modal-github");
const modalClose = document.querySelector(".modal .close");

// Open Modal
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = card.getAttribute("data-img");
    modalTitle.textContent = card.getAttribute("data-title");
    modalDesc.textContent = card.getAttribute("data-desc");

    // Tech stack
    modalTech.innerHTML = "";
    card.getAttribute("data-tech").split(",").forEach(t => {
      let span = document.createElement("span");
      span.textContent = t.trim();
      modalTech.appendChild(span);
    });

    modalLive.href = card.getAttribute("data-live");
    modalGithub.href = card.getAttribute("data-github");
  });
});

// Close Modal
modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});
