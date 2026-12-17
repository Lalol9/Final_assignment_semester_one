// Variables

const shoppingCart = [];
let filteredStoreItems;

// Linking page elements

const accordions = document.querySelectorAll(".accordion");
const storeItemGrid = document.querySelector(".main__card-grid");
const cartItemCounter = document.querySelector(".cart__item-counter");
const checkoutItemList = document.querySelector(
  ".main-checkout-page__checkout_list",
);
const sidebarSearchInput = document.querySelector(".sidebar__search-input");
const sidebarFilterSelect = document.querySelector(".sidebar__filter-select");
const sidebarSortSelect = document.querySelector(".sidebar__sort-select");
const messageBox = document.querySelector(".main__message-box");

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

let lastTimeoutId;
const displayMessageBox = (messageText) => {
  // Clear last timer
  clearTimeout(lastTimeoutId);
  // Set messagebox text
  messageBox.textContent = messageText;
  // remove inactive tag from messagebox
  messageBox.classList.remove("message-box--inactive");
  // Function that hides the message box again after 3 seconds
  const hideMessageBox = () => {
    messageBox.classList.add("message-box--inactive");
  };
  const timeout = setTimeout(hideMessageBox, 3000);
  // Save timer id so it can be used to reset the timeout
  lastTimeoutId = timeout;
};

// Function for rendering item cards on the store page and checkout page
const renderCards = (itemsToRender) => {
  // Swapping between rendering the cards in the store card format or the checkout page card format.
  if (storeItemGrid) {
    // Removing cards currently displayed before rendering new cards
    storeItemGrid.innerHTML = "";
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
      itemImage.setAttribute("alt", "Image of store product");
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
      itemButton.classList.add("card__button", "button");
      // Appending elements
      storeItemGrid.append(itemCard);
      itemCard.append(itemImage, itemContentContainer);
      itemContentContainer.append(
        itemTitle,
        itemDescription,
        itemPriceAndButtonContainer,
      );
      itemPriceAndButtonContainer.append(itemPrice, itemButton);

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
          // Display "added to cart" message in message box
          const addToCartMessage = `${item.name} added to cart!`;
          displayMessageBox(addToCartMessage);
        } else {
          console.log("Item already in cart");
          console.log(shoppingCart);
          // Display "already in cart" message in message box
          const alreadyInCartMessage = `${item.name} is already in cart!`;
          displayMessageBox(alreadyInCartMessage);
        }
        // render new number to display on the header cart button
        renderCartItemCounter();
        // Save shoppingCart array locally
        localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
      });
    });
    // Display message on store page if no items match the search/filter settings
    if (itemsToRender.length <= 0) {
      // creating a div to contain the message
      const storeSearchNoMatchMessage = document.createElement("div");
      // adding class
      storeSearchNoMatchMessage.classList.add("card");
      // Adding the message text
      storeSearchNoMatchMessage.textContent = "No items match the search.";
      // Appending the message div
      storeItemGrid.append(storeSearchNoMatchMessage);
    }
    // Rendering cards on the checkout page if it is the current page.
  } else if (checkoutItemList) {
    // Removing cards currently displayed before rendering new cards
    checkoutItemList.innerHTML = "";
    // Setting what array to render
    itemsToRender = shoppingCart;
    // Rendering cards
    itemsToRender.forEach((item) => {
      // creating elements
      const itemCard = document.createElement("div");
      const itemImage = document.createElement("img");
      const itemTitle = document.createElement("h3");
      const itemPrice = document.createElement("p");
      const itemButton = document.createElement("button");
      const itemButtonIcon = document.createElement("img");
      const itemButtonMessage = document.createElement("p");
      // Adding content
      itemImage.setAttribute("src", item.imageLocation);
      itemImage.setAttribute("alt", "Image of store product");
      itemTitle.textContent = item.name;
      itemPrice.textContent = `${item.price}$`;
      itemButtonIcon.setAttribute("src", "./assets/icons/delete_240dp.svg");
      itemButtonMessage.textContent = "Remove from cart";
      // Adding classes
      itemCard.classList.add("card");
      itemImage.classList.add("card__image");
      itemTitle.classList.add("card__title");
      itemPrice.classList.add("card__price");
      itemButton.classList.add("button", "card__remove-item-button");
      itemButtonIcon.classList.add("card__remove-item-icon");
      itemButtonMessage.classList.add("card__remove-item-message");
      // Appending elements
      checkoutItemList.append(itemCard);
      itemCard.append(itemImage, itemTitle, itemPrice, itemButton);
      itemButton.append(itemButtonIcon, itemButtonMessage);

      // Removing items from cart
      const itemID = item.id;
      itemButton.addEventListener("click", () => {
        // Finding the item in the storeItems array
        const indexOfObjectToRemove = shoppingCart.indexOf(item);
        // Removing the item from the shopping cart
        shoppingCart.splice(indexOfObjectToRemove, 1);
        // Display "removed from cart" message in message box
        const removedFromCartMessage = `${item.name} removed from cart!`;
        displayMessageBox(removedFromCartMessage);
        // Update the number on the header cart button
        renderCartItemCounter();
        // Save shoppingCart array locally
        localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
        // Re-render the shopping cart
        renderCards();
      });
    });
    // Display message on checkout page if shoppingCart is empty
    if (shoppingCart.length <= 0) {
      const cartEmptyMessage = document.createElement("div");
      cartEmptyMessage.classList.add("card");
      cartEmptyMessage.textContent = "No items in cart :(";
      checkoutItemList.append(cartEmptyMessage);
    }
  }
};

// Search, filter, sort
const filterStoreItems = () => {
  // Making a copy of the storeItems array.
  filteredStoreItems = [...storeItems];
  // Search
  // storing the formatted text from the sidebar search in a variable
  let searchTerm = sidebarSearchInput.value.trim();
  searchTerm = searchTerm.toLowerCase();
  // Checking if search input empty
  if (searchTerm !== "") {
    // Search
    filteredStoreItems = filteredStoreItems.filter(
      (item) =>
        // Searching for the search term in the title or description of the shop items.
        item.name.toLowerCase().includes(searchTerm) === true ||
        item.description.toLowerCase().includes(searchTerm) === true,
    );
  }

  // Filter
  if (
    sidebarFilterSelect.value === "galvanized" ||
    sidebarFilterSelect.value === "stainless"
  ) {
    filteredStoreItems = filteredStoreItems.filter((item) =>
      item.material.includes(sidebarFilterSelect.value),
    );
    console.log("Sorting by material");
  } else if (
    sidebarFilterSelect.value === "nut" ||
    sidebarFilterSelect.value === "bolt"
  ) {
    filteredStoreItems = filteredStoreItems.filter((item) =>
      item.type.includes(sidebarFilterSelect.value),
    );
    console.log("filtering based on type");
  }

  // Sort
  if (sidebarSortSelect.value !== "null") {
    console.log("bah");
    switch (sidebarSortSelect.value) {
      case "price-ascending":
        filteredStoreItems.sort((a, b) => a.price - b.price);
        break;
      case "price-descending":
        filteredStoreItems.sort((a, b) => b.price - a.price);
    }
  }
};

const updateItemCards = () => {
  // only apply filters if we are on the store page
  if (storeItemGrid) {
    filterStoreItems();
  }
  renderCards(filteredStoreItems);
};

// Check if we are on the store page or the checkout page, apply filters, and render cards

if (storeItemGrid || checkoutItemList) {
  updateItemCards();
}

// Update the page when the sidebar settings change
if (storeItemGrid) {
  sidebarSearchInput.addEventListener("keyup", updateItemCards);
  sidebarFilterSelect.addEventListener("change", updateItemCards);
  sidebarSortSelect.addEventListener("change", updateItemCards);
}

// TODO

// Rename card__content class to card__text or card__text_content

// There should be a way to add several instances of the same object in the shopping cart array.
// Think about how to achieve this!!
