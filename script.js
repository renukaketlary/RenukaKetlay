const navbarToggle = document.querySelector('.navbar-toggle');
const navlinks = document.querySelector('.navlinks');

navbarToggle.addEventListener(click , () => {
  navbarToggle.classList.toggle('active');
  navlinks.classList.toggle('active');
});