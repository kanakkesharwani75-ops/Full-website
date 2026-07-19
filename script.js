// ===== SLIDER =====
const slides = document.querySelectorAll(".slide");
let current = 0;

function changeSlide() {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}

// Change slide every 6 seconds
setInterval(changeSlide, 6000);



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


// Counter animation script
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".count");
  const speed = 200; // smaller = faster

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = Math.ceil(target / speed);

        if (count < target) {
          counter.innerText = count + increment;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Trigger animation when the section is visible
  const statsSection = document.querySelector(".stats-section");
  let started = false;

  window.addEventListener("scroll", () => {
    const sectionTop = statsSection.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;

    if (sectionTop < triggerPoint && !started) {
      started = true;
      animateCounters();
    }
  });
});


const slider = document.querySelector('.service-cards');
const cards = slider.innerHTML;
slider.innerHTML += cards; // duplicate for seamless loop

// 🔹 News Auto Slider (Renamed from slides → newsItems)
let newsIndex = 0;
const newsItems = document.querySelectorAll('.news-item');
const newsDots = document.querySelectorAll('.news-dot');

function showNews(index) {
  newsItems.forEach((item, i) => {
    item.classList.toggle('active', i === index);
    newsDots[i].classList.toggle('active', i === index);
  });
}

function nextNews() {
  newsIndex = (newsIndex + 1) % newsItems.length;
  showNews(newsIndex);
}

newsDots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    newsIndex = i;
    showNews(i);
  });
});

setInterval(nextNews, 4000); // Auto switch every 4 seconds

// 🔹 Facilities Dropdown
const facilityHeaders = document.querySelectorAll('.facility-header');

facilityHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const parent = header.parentElement;
    parent.classList.toggle('active');
  });
});