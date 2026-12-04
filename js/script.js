"use strict";
// slider
const imgEls = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".right");
const prevBtn = document.querySelector(".left");
let activeIndex = 0;
nextBtn.addEventListener("click", () => {
  imgEls[activeIndex].classList.remove("show");
  activeIndex++;
  if (activeIndex == imgEls.length) {
    activeIndex = 0;
  }
  imgEls[activeIndex].classList.add("show");
});

prevBtn.addEventListener("click", () => {
  imgEls[activeIndex].classList.remove("show");
  activeIndex--;
  if (activeIndex < 0) {
    activeIndex = imgEls.length - 1;
  }
  imgEls[activeIndex].classList.add("show");
});
setInterval(() => {
  imgEls[activeIndex].classList.remove("show");
  activeIndex++;
  if (activeIndex == imgEls.length) {
    activeIndex = 0;
  }
  imgEls[activeIndex].classList.add("show");
}, 5000);
// search
const searchIcon = document.getElementById("searchTrigger");
const searchOverlay = document.getElementById("searchOverlay");
const closeSearchBtn = document.getElementById("closeSearchBtn");

searchIcon.addEventListener("click", (e) => {
  e.stopPropagation();
  searchOverlay.classList.toggle("hidden");
});

closeSearchBtn.addEventListener("click", () => {
  searchOverlay.classList.add("hidden");
});

document.addEventListener("click", (e) => {
  if (!searchOverlay.contains(e.target) && e.target !== searchIcon) {
    searchOverlay.classList.add("hidden");
  }
});
// burger menu
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
}
