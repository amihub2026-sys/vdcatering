document.addEventListener("DOMContentLoaded", function () {

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  const dropdown = document.getElementById("pagesDropdown");
  const dropdownToggle = document.getElementById("dropdownToggle");
  const navbar = document.querySelector(".navbar");

  // MOBILE MENU
  if (toggle && nav) {
    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      nav.classList.toggle("show");
    });
  }

  // MOBILE DROPDOWN
  if (dropdownToggle && dropdown) {
    dropdownToggle.addEventListener("click", function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();

        dropdown.classList.toggle("active");
      }
    });
  }

  // CLOSE WHEN CLICK OUTSIDE
  document.addEventListener("click", function (e) {

    if (!nav || !toggle) return;

    const insideNav = nav.contains(e.target);
    const insideToggle = toggle.contains(e.target);

    if (!insideNav && !insideToggle) {
      nav.classList.remove("show");

      if (dropdown) {
        dropdown.classList.remove("active");
      }
    }
  });

  // RESET ON RESIZE
  window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

      if (nav) {
        nav.classList.remove("show");
      }

      if (dropdown) {
        dropdown.classList.remove("active");
      }
    }
  });

  // ACTIVE MENU
  const links = document.querySelectorAll(".nav-links a");

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  links.forEach((link) => {

    const href = link.getAttribute("href");

    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // SCROLL EFFECT
  window.addEventListener("scroll", function () {

    if (!navbar) return;

    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

  const updateCounter = () => {

    const target = +counter.getAttribute('data-target');

    const current = +counter.innerText;

    const increment = target / 120;

    if(current < target){

      counter.innerText =
      `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter, 20);

    }else{

      counter.innerText = target + '+';

    }

  };

  updateCounter();

});



});