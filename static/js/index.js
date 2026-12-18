document.addEventListener('DOMContentLoaded', function () {
  // Toggle the navbar menu on small screens
  var burger = document.querySelector('.navbar-burger');
  var menu = document.querySelector('.navbar-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var active = burger.classList.toggle('is-active');
      menu.classList.toggle('is-active');
      burger.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
  }
});
