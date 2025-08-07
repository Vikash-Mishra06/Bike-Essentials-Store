const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen?"ri-close-line":"ri-menu-line")
});

navLinks.addEventListener("click", (e) => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class","ri-menu-line")
});


const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

ScrollReveal().reveal(".header__container h1", {
    ...scrollRevealOption,
});

ScrollReveal().reveal(".header__container .section__description", {
    ...scrollRevealOption,
    delay:500,
});

ScrollReveal().reveal(".header__links", {
    ...scrollRevealOption,
    delay: 1000,
});

ScrollReveal().reveal(".shop__card", {
    ...scrollRevealOption,
    interval: 500,
});

ScrollReveal().reveal(".about__content .section__header", {
    ...scrollRevealOption,
});

ScrollReveal().reveal(".about__content .section__description", {
    ...scrollRevealOption,
    delay:500,
    interval: 500,
});

ScrollReveal().reveal(".about__stats", {
    ...scrollRevealOption,
    delay: 1500,
});



const swiper = new Swiper(".swiper", {
    loop:true,
    slidesPerView:"auto", 
    spaceBetween: 20,
    navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

ScrollReveal().reveal(".banner__container p", {
    duration:1000,
    interval: 500,
});
