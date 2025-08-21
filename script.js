// Navbar
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("show"));

// Slider
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const showSlide = (index) => {
  slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
};
const nextSlide = () => { slideIndex = (slideIndex + 1) % slides.length; showSlide(slideIndex); };
const prevSlide = () => { slideIndex = (slideIndex - 1 + slides.length) % slides.length; showSlide(slideIndex); };
document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);
setInterval(nextSlide, 5000);

// Services
const services = [
  { name: "Plumber", price: 400, img: "https://www.bing.com/th/id/OIP.rrS1D2mztOgAeFiLX3n1LQHaE8?w=229&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2" },
  { name: "Electrician", price: 350, img: "https://www.bing.com/th/id/OIP.gmppo4iACeAegE62e9JHawHaEO?w=273&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2" },
  { name: "AC Repair", price: 600, img: "https://www.bing.com/th/id/OIP.53i9-vPwM8DeRtemyuvqeAHaEK?w=244&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2" },
  { name: "Washing Machine Repair", price: 500, img: "https://th.bing.com/th/id/OIP.-tU-WRTg1ZgtGqOlg7K5nQHaE8?w=300&h=200&c=7&r=0&o=5&pid=1.7" },
  { name: "House Cleaning", price: 700, img: "https://th.bing.com/th/id/OIP.UpIMAL_CZGyjkFSkot2kcgHaFD?w=236&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },
  { name: "Carpenter", price: 450, img: "https://www.bing.com/th/id/OIP.bv9ZH-aS5tc9t5QAkYaCHwHaEK?w=239&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2" },
  { name: "Gardening", price: 300, img: "https://www.bing.com/th/id/OIP.EwoNyRbPip-R3CAfYlBp4QHaE8?w=261&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2" },
  { name: "Painting", price: 1000, img: "https://th.bing.com/th/id/OIP.XhSColgrvq1tprHTar8wVQHaEH?w=285&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },
  { name: "TV Repair", price: 550, img: "https://th.bing.com/th/id/OIP.Fss0wPlwrVnxc7P2ZVQP6QHaE8?w=238&h=180&c=7&r=0&o=5&pid=1.7" },
  { name: "Computer Repair", price: 650, img: "https://th.bing.com/th/id/OIP.aRuWpnyha6OMf0pkclnHfwHaFj?w=282&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },
  { name: "Roof Repair", price: 1200, img: "https://th.bing.com/th/id/OIP.uhSJqAUGcCggrU2-6qbf3QHaEU?w=262&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },
  { name: "Pest Control", price: 800, img: "https://th.bing.com/th/id/OIP.AsYJYUdF3tkjH-5894fg9QHaE8?w=223&h=180&c=7&r=0&o=5&pid=1.7" },
  { name: "Laundry Service", price: 300, img: "https://th.bing.com/th/id/OIP.1f3UmQh6grbfTKJV9YeDyQHaFQ?w=244&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },
  { name: "Water Purifier Service", price: 400, img: "https://th.bing.com/th/id/OIP.6dn3Vq_N3VhA2nWSNfHdHQHaHa?w=151&h=180&c=7&r=0&o=5&pid=1.7" }
];

const servicesGrid = document.getElementById("services-grid");
services.forEach((s, i) => {
  const card = document.createElement("div");
  card.className = "service-card";
  card.innerHTML = `<img src="${s.img}" alt="${s.name}"><h3>${s.name}</h3><p>Price: ₹${s.price}</p>`;
  card.addEventListener("click", () => openServiceModal(s));
  servicesGrid.appendChild(card);
});

// Service Modal
const serviceModal = document.getElementById("service-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalAddCart = document.getElementById("modal-add-cart");
let currentService = null;
function openServiceModal(service) {
  currentService = service;
  modalImage.src = service.img;
  modalTitle.textContent = service.name;
  modalPrice.textContent = service.price;
  serviceModal.style.display = "flex";
}
document.getElementById("modalClose").onclick = () => serviceModal.style.display = "none";

// Cart
let cart = [];
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartTotalModal = document.getElementById("cart-total-modal");

modalAddCart.addEventListener("click", () => {
  cart.push(currentService);
  updateCart();
  serviceModal.style.display = "none";
});

cartBtn.addEventListener("click", () => cartModal.style.display = "flex");
cartClose.onclick = () => cartModal.style.display = "none";

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ₹${item.price} <button onclick="removeFromCart(${index})">X</button>`;
    cartItems.appendChild(li);
  });
  cartCount.textContent = cart.length;
  cartTotal.textContent = total;
  cartTotalModal.textContent = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}
window.removeFromCart = removeFromCart;

// Auth Modal
const authModal = document.getElementById("auth-modal");
const authBtn = document.getElementById("auth-btn");
const authClose = document.getElementById("authClose");
const signInForm = document.getElementById("sign-in-form");
const signUpForm = document.getElementById("sign-up-form");
document.getElementById("show-signup").onclick = () => { signInForm.classList.add("hidden"); signUpForm.classList.remove("hidden"); };
document.getElementById("show-signin").onclick = () => { signUpForm.classList.add("hidden"); signInForm.classList.remove("hidden"); };
authBtn.onclick = () => authModal.style.display = "flex";
authClose.onclick = () => authModal.style.display = "none";
