// const slides = document.querySelector(".slides");
// const images = document.querySelectorAll(".slides img");
// const prevBtn = document.querySelector(".prev");
// const nextBtn = document.querySelector(".next");
// const dots = document.querySelectorAll(".dot");
// const burger = document.getElementById("burger");
// const navMenu = document.querySelector(".nav-menu");
// const slider = document.querySelector('.slider');

// slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
// slider.addEventListener('mouseleave', startSlideShow);

// burger.addEventListener("click", function() {
//     this.classList.toggle("active");
//     navMenu.classList.toggle("active");

//     const overlay = document.querySelector(".nav-overlay") || document.createElement("div");
//     if (!overlay.classList.contains('nav-overlay')) {
//         overlay.className = 'nav-overlay';
//         document.body.appendChild(overlay);
//     }
//     overlay.classList.toggle('active');

//     overlay.onclick = function() {
//         burger.classList.remove('active');
//         navMenu.classList.remove('active');
//         overlay.classList.remove('active');
//     };
// });

// let index = 0;
// const total = images.length;
// let slideInterval;

// function showSlide(i) {
//     index = i;
//     if (index >= total) index = 0;
//     if (index < 0) index = total - 1;
    
//     slides.style.transform = `translateX(-${index * 100}%)`;
    
//     dots.forEach((dot, i) => {
//         dot.classList.toggle('active', i === index);
//     });
// }

// function nextSlide() {
//     showSlide(index + 1);
// }

// function startSlideShow() {
//     slideInterval = setInterval(nextSlide, 10000); 
// }


// nextBtn.addEventListener('click', () => {
//     clearInterval(slideInterval);
//     nextSlide();
//     startSlideShow();
// });

// prevBtn.addEventListener('click', () => {
//     clearInterval(slideInterval);
//     showSlide(index - 1);
//     startSlideShow();
// });

// dots.forEach((dot, i) => {
//     dot.addEventListener('click', () => {
//         clearInterval(slideInterval);
//         showSlide(i);
//         startSlideShow();
//     });
// });

// startSlideShow();

// 📦 UI Elements
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dots = document.querySelectorAll(".dot");
const burger = document.getElementById("burger");
const navMenu = document.querySelector(".nav-menu");
const slider = document.querySelector('.slider');

// 🎞️ Slider Logic
let index = 0;
const total = images.length;
let slideInterval;

function showSlide(i) {
    index = (i + total) % total;
    slides.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, j) => dot.classList.toggle('active', j === index));
}

function nextSlide() {
    showSlide(index + 1);
}

function startSlideShow() {
    slideInterval = setInterval(nextSlide, 10000);
}

function stopSlideShow() {
    clearInterval(slideInterval);
}

// 🖱️ Event Bindings
slider.addEventListener('mouseenter', stopSlideShow);
slider.addEventListener('mouseleave', startSlideShow);

nextBtn.addEventListener('click', () => {
    stopSlideShow();
    nextSlide();
    startSlideShow();
});

prevBtn.addEventListener('click', () => {
    stopSlideShow();
    showSlide(index - 1);
    startSlideShow();
});

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        stopSlideShow();
        showSlide(i);
        startSlideShow();
    });
});

// 🍔 Burger Menu
burger.addEventListener("click", function() {
    this.classList.toggle("active");
    navMenu.classList.toggle("active");

    let overlay = document.querySelector(".nav-overlay");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
    }
    overlay.classList.toggle('active');

    overlay.onclick = () => {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
    };
});

// 🚀 Start
startSlideShow();
