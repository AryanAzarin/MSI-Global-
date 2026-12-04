"use strict";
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
// clear filter
document.addEventListener("DOMContentLoaded", () => {
  const clearBtn = document.getElementById("clear-btn");

  clearBtn.addEventListener("click", () => {
    const selects = document.querySelectorAll(".filter-dropdown");

    selects.forEach((select) => {
      select.value = "all";
    });
  });
});
// burger menu
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
}
