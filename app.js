const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const cartEmpty = document.getElementById("cart-empty");
const subtotalElement = document.getElementById("subtotal");
const discountInput = document.getElementById("discount");
const discountTypeInputs = document.querySelectorAll(
  'input[name="discount-type"]',
);
const totalElement = document.getElementById("total");
const checkoutForm = document.getElementById("checkout-form");
const cartDataInput = document.getElementById("cart-data");
const checkoutMessage = document.getElementById("checkout-message");

let cart = [];
// console.log(cart);

const renderCart = () => {
  cartList.innerHTML = "";

  const subtotal = calculateSubtotal();

  const discount = Math.max(0, Number(discountInput.value) || 0);
  const discountType = getDiscountType();

  const discountAmount =
    discountType === "percentage" ? (subtotal * discount) / 100 : discount;

  const finalDiscount = Math.min(subtotal, discountAmount);
  const total = subtotal - finalDiscount;

  subtotalElement.textContent = "৳" + subtotal;
  totalElement.textContent = "৳" + total;

  if (cart.length === 0) {
    cartList.appendChild(cartEmpty);
    return;
  }

  cart.forEach((item) => {
    const cartItem = document.createElement("div");

    cartItem.className =
      "bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm";

    const topRow = document.createElement("div");
    topRow.className = "flex justify-between items-center";

    const productName = document.createElement("h3");
    productName.className = "font-semibold text-slate-800";
    productName.textContent = item.name;

    const lineTotal = document.createElement("p");
    lineTotal.className = "font-bold text-indigo-600";
    lineTotal.textContent = "৳" + item.price * item.quantity;

    topRow.append(productName, lineTotal);

    const bottomRow = document.createElement("div");
    bottomRow.className = "flex justify-between items-center mt-3";

    const quantityControls = document.createElement("div");
    quantityControls.className = "flex items-center gap-3";

    const minusButton = document.createElement("button");
    minusButton.textContent = "−";
    minusButton.className =
      "bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1";

    const quantity = document.createElement("input");

    quantity.type = "number";
    quantity.min = "1";
    quantity.step = "1";
    quantity.value = item.quantity;

    quantity.className = "w-14 text-center border rounded-md py-1";

    quantity.addEventListener("change", () => {
      const newQuantity = Number(quantity.value);

      if (Number.isInteger(newQuantity) && newQuantity >= 1) {
        item.quantity = newQuantity;
      }

      renderCart();
    });

    const updateButton = document.createElement("button");
    updateButton.textContent = "✓";
    updateButton.className =
      "bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700";

    updateButton.addEventListener("click", () => {
      const newQuantity = Number(quantity.value);

      if (Number.isInteger(newQuantity) && newQuantity >= 1) {
        item.quantity = newQuantity;
        renderCart();
      } else {
        quantity.value = item.quantity;
      }
    });

    const plusButton = document.createElement("button");
    plusButton.textContent = "+";
    plusButton.className =
      "bg-slate-100 hover:bg-slate-200 rounded-md px-3 py-1";

    minusButton.addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      }

      renderCart();
    });

    plusButton.addEventListener("click", () => {
      item.quantity++;
      renderCart();
    });

    quantityControls.append(minusButton, quantity, plusButton, updateButton);

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className =
      "text-xs font-semibold text-red-500 hover:text-red-700";

    removeButton.addEventListener("click", () => {
      cart = cart.filter((cartItem) => cartItem.id !== item.id);
      renderCart();
    });

    bottomRow.append(quantityControls, removeButton);

    cartItem.append(topRow, bottomRow);
    cartList.appendChild(cartItem);
  });
};

const calculateSubtotal = () => {
  let subTotal = 0;

  cart.forEach((item) => {
    console.log(item.price, item.quantity);
    const total = item.price * item.quantity;
    subTotal += total;
  });

  return subTotal;
};

const getDiscountType = () => {
  const selectedType = document.querySelector(
    'input[name="discount-type"]:checked',
  );

  return selectedType.value;
};

fetch("./process.php")
  .then((response) => response.json())
  .then((data) => {
    data.forEach((item) => {
      const product = document.createElement("div");

      product.className =
        "bg-white border border-slate-200 rounded-xl p-3 sm:p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition";

      const productName = document.createElement("h3");

      productName.className =
        "text-sm sm:text-base font-semibold text-slate-800";

      productName.textContent = item.name;

      const priceLabel = document.createElement("p");

      priceLabel.className = "text-xs text-slate-600 mt-3";

      priceLabel.textContent = "Unit Price";

      const price = document.createElement("p");

      price.className = "text-base sm:text-xl font-bold text-indigo-600 mt-1";

      price.textContent = "৳" + item.price;

      const addButton = document.createElement("button");

      addButton.textContent = "Add to Cart";

      addButton.dataset.productId = item.id;

      addButton.addEventListener("click", () => {
        const cartProduct = data.find((product) => product.id === item.id);
        // console.log(cartProduct);
        const cartItem = {
          id: cartProduct.id,
          name: cartProduct.name,
          price: cartProduct.price,
          quantity: 1,
        };

        const cartData = cart.find((c) => c.id === cartProduct.id);

        if (cartData) {
          cartData.quantity++;
        } else {
          cart.push(cartItem);
        }

        console.log("Cart:", cart);
        console.log("Subtotal:", calculateSubtotal());
        renderCart();
        // console.log(cart);
      });

      addButton.className =
        "w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-medium rounded-lg py-2.5 mt-4 transition";

      product.appendChild(productName);
      product.appendChild(priceLabel);
      product.appendChild(price);
      product.appendChild(addButton);

      productList.appendChild(product);
    });
  });

discountInput.addEventListener("input", renderCart);

discountTypeInputs.forEach((input) => {
  input.addEventListener("change", renderCart);
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (cart.length === 0) {
    checkoutMessage.textContent = "Your cart is empty!";
    checkoutMessage.className = "text-sm text-center text-red-500";
    return;
  }

  cartDataInput.value = JSON.stringify(cart);

  fetch("./process.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      cart: cart,
      discount: Number(discountInput.value),
      discountType: getDiscountType(),
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("PHP Subtotal:", data.subtotal);
      console.log("PHP Total:", data.total);
      if (!data.success) {
        checkoutMessage.textContent = data.message;
        checkoutMessage.className = "text-sm text-center text-red-500";
        return;
      }

      subtotalElement.textContent = "৳" + data.subtotal;
      totalElement.textContent = "৳" + data.total;

      checkoutMessage.textContent = data.message;
      checkoutMessage.className = "text-sm text-center text-green-600";

      cart = [];
      discountInput.value = 0;

      renderCart();
    })
    .catch((error) => {
      console.log("Error:", error);
    });
});
