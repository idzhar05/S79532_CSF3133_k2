// 4. Automatic Slideshow
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// 6. Progress Bar Animation
function moveProgress() {
  let bar = document.getElementById("myBar");
  let width = 0;
  let id = setInterval(frame, 20);

  function frame() {
    if (width >= 85) {
      clearInterval(id);
    } else {
      width++;
      bar.style.width = width + "%";
      bar.innerHTML = width + "%";
    }
  }
}

// 7. Collapsible Section
let coll = document.getElementsByClassName("collapsible");

for (let i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function () {
    this.classList.toggle("active");
    let content = this.nextElementSibling;

    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
}

// 2. Simple Login Form Alert
function loginAlert() {
  let email = document.getElementById("email").value;
  alert("Login successful! Welcome, " + email);
  return false; // Prevents page from refreshing
}