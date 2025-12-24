// Add to cart counter
let count = 0;
const cartCount = document.getElementById("cartCount");

document.querySelectorAll(".addCart").forEach(btn => {
  btn.addEventListener("click", () => {
    count++;
    cartCount.textContent = count;
  });
});

// Search filter
document.getElementById("searchBar")?.addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  document.querySelectorAll(".product").forEach(item => {
    let title = item.querySelector(".card-title").textContent.toLowerCase();
    item.style.display = title.includes(value) ? "block" : "none";
  });
});

//filter using button
function filterCategory(category) {

  // Highlight active category
  document.querySelectorAll(".category-btn").forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");

  // Filter products
  document.querySelectorAll(".product-card").forEach(card => {
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function logoutUser() {
            localStorage.removeItem("loggedIn");
            alert("Logged out!");
            window.location.href="index.html";
        }




