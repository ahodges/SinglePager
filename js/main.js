// Vanilla JS replacement for the theme's jQuery/Bootstrap/plugin scripts.
// Smooth scrolling itself is handled in CSS (scroll-behavior / scroll-padding-top).
(function () {
  'use strict';

  var navbar = document.querySelector('.navbar-fixed-top');
  var toggle = document.querySelector('.navbar-toggle');
  var menu = document.getElementById('navbar-collapse');

  // Shrink the fixed navbar after scrolling past the header (was cbpAnimatedHeader.js)
  function updateNavbarShrink() {
    navbar.classList.toggle('navbar-shrink', window.pageYOffset >= 300);
  }

  // Highlight the nav item for the section in view (was Bootstrap scrollspy)
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.navbar-nav li.page-scroll > a[href^="#"]')
  );
  function updateActiveNavLink() {
    var fromTop = window.pageYOffset + navbar.offsetHeight + 10;
    navLinks.forEach(function (link) {
      var section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      var inView = section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop;
      link.parentElement.classList.toggle('active', inView);
    });
  }

  window.addEventListener('scroll', function () {
    updateNavbarShrink();
    updateActiveNavLink();
  }, { passive: true });
  updateNavbarShrink();
  updateActiveNavLink();

  // Mobile menu: open/close on the hamburger, close after picking a link
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('in');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      menu.classList.remove('in');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
