// Variables

const shoppingCart = [];
let itemsToRender;

// Linking page elements

const accordions = document.querySelectorAll(".main-content__accordion");
const storeItemGrid = document.querySelector(".main__card-grid");
const cartItemCounter = document.querySelector(".header__cart__item_counter");
const checkoutItemList = document.querySelector(".main__checkout_list");

// Opening and closing accordion elements

accordions.forEach((accordion) => {
  accordion.addEventListener("click", () => {
    accordion.classList.toggle("accordion-active");
  });
});

// Loading shoppingCart array from local storage if it exists

if (localStorage.getItem("shoppingCart")) {
  const localCart = JSON.parse(localStorage.getItem("shoppingCart"));
  localCart.forEach((object) => {
    shoppingCart.push(object);
  });
}

// Setting the number displayed on the cart button

const renderCartItemCounter = () => {
  cartItemCounter.textContent = shoppingCart.length;
};

if (shoppingCart.length > 0) {
  renderCartItemCounter();
}

// Function for rendering item cards on the store page and checkout page

const renderCards = () => {
  // Removing cards currently displayed before rendering new cards
  if (storeItemGrid) {
    storeItemGrid.innerHTML = "";
  }
  // Rendering cards
  itemsToRender.forEach((item) => {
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
    if (storeItemGrid) {
      storeItemGrid.append(itemCard);
      itemCard.append(itemImage, itemContentContainer);
      itemContentContainer.append(
        itemTitle,
        itemDescription,
        itemPriceAndButtonContainer,
      );
      itemPriceAndButtonContainer.append(itemPrice, itemButton);
    } else {
      checkoutItemList.append(itemCard);
      itemCard.append(itemImage, itemTitle, itemPrice);
    }

    // Adding items to cart
    const itemID = item.id;
    itemButton.addEventListener("click", () => {
      // Finding the item in the storeItems array
      const currentObject = storeItems.find((object) => object.id === itemID);
      // Checking if the current object is already in the cart
      let inCart = shoppingCart.includes(currentObject);
      // Adding currentObject to cart if it isn't already in the shopping cart
      if (inCart === false) {
        shoppingCart.push(currentObject);
        console.log(shoppingCart);
      } else {
        console.log("Item already in cart");
        console.log(shoppingCart);
      }
      // render new number to display on the header cart button
      renderCartItemCounter();
      // Save shoppingCart array locally
      localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    });
  });
};

// Check if we are on the store page or the checkout page and render the corresponding array

if (storeItemGrid) {
  console.log("rendering store items");
  itemsToRender = storeItems;
  renderCards();
} else {
  itemsToRender = shoppingCart;
  console.log("rendering shopping cart");
  renderCards();
}

// TODO

// Rename card__content class to card__text or card__text_content

// There should be a way to add several instances of the same object in the shopping cart array.
// Think about how to achieve this!!
