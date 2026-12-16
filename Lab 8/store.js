let count = 0;
let total = 0;

const badge = document.getElementById("cartCount");
const list = document.getElementById("cartList");
const totalSpan = document.getElementById("cartTotal");
const toast = new bootstrap.Toast(document.getElementById("toastMsg"));
const toastText = document.getElementById("toastText");

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const itemName = btn.dataset.name;
    const itemPrice = Number(btn.dataset.price);

    count++;
    total += itemPrice;

    badge.textContent = count;
    totalSpan.textContent = total.toFixed(2);
    list.innerHTML += `<li class="list-group-item">${itemName} - RM ${itemPrice.toFixed(2)}</li>`;

    toastText.textContent = `${itemName} added to cart!`;
    toast.show();
  });
});