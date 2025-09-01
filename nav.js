// Toggle mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Toggle dropdowns on mobile
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(drop => {
  drop.addEventListener('click', function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      this.classList.toggle('open');
    }
  });
});