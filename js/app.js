// Variables

// Linking page elements

const accordions = document.querySelectorAll(".main-content__accordion");

// Opening and closing accordion elements

accordions.forEach((accordion) => {
  accordion.addEventListener("click", () => {
    accordion.classList.toggle("accordion-active");
  });
});
