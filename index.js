const hamburger = document.getElementById("hamburger");
const navBar = document.getElementById("nav-bar");

hamburger.addEventListener("click", () => {
  navBar.classList.toggle("active");
});

const backToTop = document.getElementById("back-to-top");
const triggerSection = document.querySelector(".welcome-card");

window.addEventListener("scroll", () => {
  const sectionPosition = triggerSection.getBoundingClientRect().top;

  if (sectionPosition < 0) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});
