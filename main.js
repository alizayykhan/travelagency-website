const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class",isOpen? "ri-close-line" : "ri-close-line" );
});

navLinks.addEventListener("click", (e)=> {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
})

const sr = ScrollReveal({
  distance: "50px",
  origin: "bottom",
  duration: 1000,
});

sr.reveal(".header__container h1");
sr.reveal(".header__container p", { delay: 500 });
sr.reveal(".header__container form", { delay: 1000 });

sr.reveal(".feature__card", { interval: 500 });
sr.reveal(".destination__card", { interval: 500 });
sr.reveal(".package__card", { interval: 500 });


const swiper = new Swiper(".swiper", {
  slidesPerView: 1,        // show 1 review at a time (mobile-friendly)
  spaceBetween: 20,
  loop: true,              // infinite scroll
  grabCursor: true,        // changes cursor to grab
  autoplay: {
    delay: 3000,           // auto-slide every 3s
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,    // 2 reviews on tablets
    },
    1024: {
      slidesPerView: 3,    // 3 reviews on desktop
    }
  }
});
