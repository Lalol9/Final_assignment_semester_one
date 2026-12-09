// Variables

// Linking page elements

const accordions = document.querySelectorAll(".main-content__accordion");
const storeItemGrid = document.querySelector(".main__card-grid");

// Opening and closing accordion elements

accordions.forEach((accordion) => {
  accordion.addEventListener("click", () => {
    accordion.classList.toggle("accordion-active");
  });
});

// Rendering item cards on the store page

if (storeItems) {
  // Hide everything currently displayed before rendering cards again
  storeItemGrid.innerHTML = "";
  // Rendering cards
  storeItems.forEach((item) => {
    console.log(item);
    // creating elements
    const itemCard = document.createElement("div");
    const itemImage = document.createElement("img");
    const itemContentContainer = document.createElement("div");
    const itemTitle = document.createElement("h3");
    const itemDescription = document.createElement("p");
    const itemPriceAndButtonContainer = document.createElement("div");
    const itemPrice = document.createElement("p");
    const itemButton = document.createElement("button");
    // Adding content
    itemImage.setAttribute("src", item.imageLocation);
    itemTitle.textContent = item.name;
    itemDescription.textContent = item.description;
    itemPrice.textContent = `${item.price}$`;
    itemButton.textContent = "Add to cart";
    // Adding classes
    itemCard.classList.add("card");
    itemImage.classList.add("card__image");
    itemContentContainer.classList.add("card__content");
    itemTitle.classList.add("card__title");
    itemDescription.classList.add("card__description");
    itemPriceAndButtonContainer.classList.add(
      "card__price-and-button-container",
    );
    itemPrice.classList.add("card__price");
    itemButton.classList.add("card__button");
    itemButton.classList.add("button");
    // Appending elements
    storeItemGrid.append(itemCard);
    itemCard.append(itemImage, itemContentContainer);
    itemContentContainer.append(
      itemTitle,
      itemDescription,
      itemPriceAndButtonContainer,
    );
    itemPriceAndButtonContainer.append(itemPrice, itemButton);
  });
}

// TODO
// Rename card__content class to card__text or card__text_content
