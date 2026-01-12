// Select All Links
let allLinks = document.querySelectorAll("header a:not(.other)");
let drop = document.querySelector(".nav");
let down = document.querySelector(".down");
let dropdown = document.querySelector(".dropdown-menu");
let icon = document.querySelector(".toggle");
let i = document.querySelector(".scroll-to-top i");
const year = document.querySelector(".year");
const currentYear = new Date().getFullYear();

function scrollToSomeWhere(element) {
  element.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}
scrollToSomeWhere(allLinks);

// Open Nav
icon.addEventListener("click", function (e) {
  e.stopPropagation();
  drop.classList.toggle("open");
});

// Close Nav
document.addEventListener("click", () => {
  drop.classList.remove("open");
});

// Open Nav
down.addEventListener("click", function (e) {
  e.stopPropagation();
  dropdown.classList.toggle("open");
});

// Close Nav
document.addEventListener("click", () => {
  dropdown.classList.remove("open");
});

// Scroll To Top Button
window.onscroll = function () {
  if (scrollY >= 600) {
    i.style.cssText = `
    right: 20px; opacity: 1;
    `;
  } else {
    i.style.cssText = `
    right: -40px;
    opacity: 0;
    `;
  }
};
i.onclick = function () {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};

// Set Current Year
year.textContent = currentYear;
