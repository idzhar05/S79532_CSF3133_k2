// Run scripts once the page has finished loading
document.addEventListener("DOMContentLoaded", function () {
  // 1. Keep the copyright year in the footer up to date
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 2. Booking enquiry form validation and success alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      // Let Bootstrap show invalid feedback messages if fields are incomplete
      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        return;
      }

      const guestName = document.getElementById("fullName").value.trim();
      const selectedRoom = document.getElementById("roomType").value;
      const nights = document.getElementById("numNights").value;

      successAlert.textContent =
        "Thank you, " + guestName + "! Your enquiry for the " + selectedRoom +
        " (" + nights + " night(s)) has been received. Our team will email you soon.";
      successAlert.classList.remove("d-none");

      // Clear the form after successful submission
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    });
  }

  // 3. Close mobile navbar automatically after tapping a nav link
  const navCollapse = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // 4. Highlight the nav link matching the section currently on screen
  const sections = document.querySelectorAll("header[id], section[id]");

  function updateActiveLink() {
    let currentSectionId = "home";
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      const target = link.getAttribute("href").replace("#", "");
      if (target === currentSectionId) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);

  // 5. Clicking a room card's "Book" button selects that room in the form
  const roomSelect = document.getElementById("roomType");
  const bookButtons = document.querySelectorAll(".book-room-btn");

  bookButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const roomName = btn.getAttribute("data-room");
      if (roomSelect && roomName) {
        roomSelect.value = roomName;
      }
    });
  });

  // 6. Claim button inside Today Offer modal pre-fills room & promo code
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const specialRequest = document.getElementById("specialRequest");
  const offerModalEl = document.getElementById("offerModal");

  if (claimOfferBtn) {
    claimOfferBtn.addEventListener("click", function () {
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
      }
      if (specialRequest && !specialRequest.value.includes("SUNRISE15")) {
        specialRequest.value = "Promo code: SUNRISE15";
      }

      const modal = bootstrap.Modal.getInstance(offerModalEl);
      if (modal) {
        modal.hide();
      }

      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  }
});