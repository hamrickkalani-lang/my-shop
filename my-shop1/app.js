const nameEl = document.getElementById("productName");
const priceEl = document.getElementById("productPrice");
const descEl = document.getElementById("productDesc");
const buyBtn = document.getElementById("buyBtn");

nameEl.textContent = PRODUCT.name;
priceEl.textContent = `$${PRODUCT.priceUSD.toFixed(2)}`;
descEl.textContent = PRODUCT.description;

buyBtn.addEventListener("click", () => {
  if (!PRODUCT.stripePaymentLink || PRODUCT.stripePaymentLink.includes("PASTE_")) {
    alert("Add your Stripe Payment Link in products.js first.");
    return;
  }
  window.location.href = PRODUCT.stripePaymentLink;
});

