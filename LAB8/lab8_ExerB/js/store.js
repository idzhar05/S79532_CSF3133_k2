// Run everything once the HTML has finished loading
document.addEventListener("DOMContentLoaded", function () {
  // Keep track of items the user adds to the cart
  let cart = [];

  // Grab the HTML elements we need to update
  const cartCountBadge = document.getElementById("cart-count");
  const cartItemsBox = document.getElementById("cart-items");
  const cartTotalText = document.getElementById("cart-total");
  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const checkoutBtn = document.getElementById("checkout-btn");

  // Set up the Bootstrap popup
  const toastEl = document.getElementById("cartToast");
  const toastMessage = document.getElementById("toast-message");
  const cartToast = bootstrap.Toast.getOrCreateInstance(toastEl);

  function showToast(text) {
    toastMessage.textContent = text;
    cartToast.show();
  }

  // Redraw the navbar count, modal item list, and total price
  function updateCartUI() {
    let totalItems = 0;
    let totalPrice = 0;

    for (let i = 0; i < cart.length; i++) {
      totalItems += cart[i].qty;
      totalPrice += cart[i].price * cart[i].qty;
    }

    cartCountBadge.textContent = totalItems;
    cartTotalText.textContent = "RM " + totalPrice.toFixed(2);

    if (cart.length === 0) {
      cartItemsBox.innerHTML = '<p class="text-muted mb-0">Your cart is currently empty.</p>';
      return;
    }

    // Build each cart row inside the modal
    let html = '<ul class="list-group list-group-flush">';
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      const subtotal = (item.price * item.qty).toFixed(2);

      html +=
        '<li class="list-group-item d-flex justify-content-between align-items-center px-0">' +
          '<div>' +
            '<div class="fw-semibold">' + item.name + '</div>' +
            '<small class="text-muted">RM ' + item.price.toFixed(2) + ' x ' + item.qty + '</small>' +
          '</div>' +
          '<div class="d-flex align-items-center gap-2">' +
            '<span class="fw-semibold">RM ' + subtotal + '</span>' +
            '<button type="button" class="btn btn-sm btn-outline-danger remove-item-btn" data-index="' + i + '">&times;</button>' +
          '</div>' +
        '</li>';
    }
    html += "</ul>";

    cartItemsBox.innerHTML = html;

    // Allow removing individual items from the modal
    const removeButtons = cartItemsBox.querySelectorAll(".remove-item-btn");
    removeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const index = parseInt(btn.getAttribute("data-index"), 10);
        cart.splice(index, 1);
        updateCartUI();
      });
    });
  }

  // Listen for clicks on all "Add to Cart" buttons
  addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      // Increase quantity if already in cart, otherwise add new item
      const existingItem = cart.find(function (item) {
        return item.name === name;
      });

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name: name, price: price, qty: 1 });
      }

      updateCartUI();
      showToast(name + " added to cart!");
    });
  });

  // Clear Cart button inside the modal
  clearCartBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      return;
    }
    cart = [];
    updateCartUI();
    showToast("Cart cleared.");
  });

  // Checkout button inside the modal
  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      showToast("Add at least one item before checking out.");
      return;
    }

    cart = [];
    updateCartUI();

    const modalInstance = bootstrap.Modal.getInstance(document.getElementById("cartModal"));
    if (modalInstance) {
      modalInstance.hide();
    }
    showToast("Order placed! Thanks for shopping at TechZone.");
  });

  // Validate the contact form and show a confirmation alert
  const contactForm = document.getElementById("contact-form");
  const contactAlert = document.getElementById("contact-alert");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      return;
    }

    const senderName = document.getElementById("name").value.trim();
    contactAlert.textContent = "Thanks, " + senderName + "! Your message has been received.";
    contactAlert.classList.remove("d-none");

    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });

  // Highlight clicked nav link and auto-close the mobile menu
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navCollapse = document.getElementById("menu");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });

      link.classList.add("active");
      link.setAttribute("aria-current", "page");

      if (navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Keep footer copyright year current
  const yearSpan = document.getElementById("footer-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});