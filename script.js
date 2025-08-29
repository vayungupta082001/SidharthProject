// Sign In
const signinForm = document.getElementById('signin-form');
const signinPage = document.getElementById('signin-page');
const mainPage = document.getElementById('main-page');

signinForm.addEventListener('submit', function(event) {
  event.preventDefault();
  signinPage.style.display = 'none';
  mainPage.classList.remove('hidden');
});




// Carousel
let carouselIndex = 0;
const items = document.querySelectorAll('.carousel-item');

function showCarousel() {
  items.forEach(item => item.classList.remove('active'));
  items[carouselIndex].classList.add('active');
  carouselIndex = (carouselIndex + 1) % items.length;
}

setInterval(showCarousel, 3000);
