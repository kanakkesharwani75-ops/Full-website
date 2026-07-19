
// ===== TOP BAR DROPDOWN (CLICK TO OPEN) =====
document.querySelectorAll('.top-bar .dropbtn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const content = this.nextElementSibling;

    // Close all other dropdowns first
    document.querySelectorAll('.top-bar .dropdown-content').forEach(dc => {
      if (dc !== content) dc.style.display = 'none';
    });

    // Toggle this dropdown
    content.style.display = (content.style.display === 'block') ? 'none' : 'block';
  });
});

// Close top-bar dropdowns when clicking outside
window.addEventListener('click', function () {
  document.querySelectorAll('.top-bar .dropdown-content').forEach(dc => {
    dc.style.display = 'none';
  });
});



// ===== NAVBAR DROPDOWN (HOVER + CLICK TO STAY OPEN) =====
document.addEventListener("DOMContentLoaded", function () {
  const navDropdowns = document.querySelectorAll('.nav-links .dropdown');

  navDropdowns.forEach(drop => {
    const btn = drop.querySelector('.dropbtn');
    const content = drop.querySelector('.dropdown-content');
    if (!btn || !content) return;

    // Toggle on click
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      // If already active, close it
      if (drop.classList.contains('active')) {
        drop.classList.remove('active');
      } else {
        // Close others
        navDropdowns.forEach(d => d.classList.remove('active'));
        // Keep this one open
        drop.classList.add('active');
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', function () {
    navDropdowns.forEach(d => d.classList.remove('active'));
  });
});

// ===== Style for click-based open =====
document.addEventListener("DOMContentLoaded", function () {
  const style = document.createElement('style');
  style.innerHTML = `
    .nav-links .dropdown.active .dropdown-content {
      display: block !important;
    }
  `;
  document.head.appendChild(style);
});

const scriptURL = 'https://script.google.com/macros/s/AKfycbyuT37K9KJmhGTsovkH9YoGcad_tfQFC9ugZoEqnOPmJJhAjcvQ0-8JS3WW668_WZafKg/exec';


// ====== SELECT ELEMENTS ======
const modal = document.querySelector("#myModal");
const openBtn = document.querySelector("#openModalBtn");
const closeBtn = document.querySelector("#closeModal");
const form = document.querySelector("#contactForm");

// ====== OPEN MODAL ======
openBtn.addEventListener("click", () => {
  modal.style.display = "block";
});

// ====== CLOSE MODAL ======
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// If user clicks outside modal, close it
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});



// ===== Style for click-based open =====
document.addEventListener("DOMContentLoaded", function () {
  const style = document.createElement('style');
  style.innerHTML = `
    .nav-links .dropdown.active .dropdown-content {
      display: block !important;
    }
  `;
  document.head.appendChild(style);
}); 


// ====== FORM SUBMIT FUNCTION ======
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stops page refresh

  // Collect form data
  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const phone = document.querySelector("#phone").value;
  const message = document.querySelector("#message").value;

  // Show collected data in console (just for testing)
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Phone:", phone);
  console.log("Message:", message);

  // You can add your API / Google Sheet / Backend code here

  // Close modal after submit
  modal.style.display = "none";

  // Reset the form
  form.reset();
});

