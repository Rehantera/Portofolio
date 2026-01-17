document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  const cards = document.querySelectorAll(".reveal-card");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
      if (el.getBoundingClientRect().top < windowHeight - 100) {
        el.classList.add("active");
      }
    });

    cards.forEach((card, i) => {
      if (card.getBoundingClientRect().top < windowHeight - 120) {
        setTimeout(() => {
          card.classList.add("active");
        }, i * 120);
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});

// ===== PROJECT MODAL =====

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalContent = document.querySelector(".modal-content");

const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTech = document.getElementById("modalTech");
const modalGithub = document.getElementById("modalGithub");
const modalDemo = document.getElementById("modalDemo");

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalTech.textContent = card.dataset.tech;
    modalGithub.href = card.dataset.github;
    modalDemo.href = card.dataset.demo;

    modal.classList.add("active");
    modalContent.focus();
    document.body.style.overflow = "hidden";
  });
});

modalClose.addEventListener("click", (e) => {
  e.stopPropagation();
  modal.classList.remove("active");
  document.body.style.overflow = "";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});