const nav = document.querySelector(".site-nav");
const paintNav = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", paintNav, { passive: true });
paintNav();

// Call setCartCount(n) whenever the cart changes
function setCartCount(n) {
  document.getElementById("cartCount").textContent = n;
}
