// REPLACE THIS URL with the one you copied from the Deploy step above
const scriptUrl = "https://script.google.com/macros/s/AKfycbwD6Pwntm5EWfjORbW2nnPr_0FXb6xncaBTh6Kt7O96bsrv1e2o5QRLiP2dH8ZZi-Um8Q/exec"; 

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

// Fetch from your new Google Script API
fetch(scriptUrl)
  .then(res => res.json()) // We can now use .json() directly!
  .then(products => {
    
    // Select all gallery containers
    const galleries = document.querySelectorAll(".gallery");

    // Clear existing content
    galleries.forEach(g => g.innerHTML = "");

    // Loop through the clean data
    products.forEach(product => {
      galleries.forEach(gallery => {
        // Check if the product category matches the gallery's data-category
        if (gallery.dataset.category === product.category) {
          
          const card = document.createElement("div");
          card.className = "product-card";
          
          card.innerHTML = `
            <img src="${product.image}" 
                 onerror="this.src='https://placehold.co/600x400?text=Image+Error'">
            <h3>${product.name}</h3>
            <p>${product.price} جنيه</p>
            <button class="buy-btn">اشترى الآن</button>
          `;
          
          // Add click event
          card.querySelector("button").onclick = () => addToCart(product);
          
          gallery.appendChild(card);
        }
      });
    });
  })
  .catch(err => console.error("Error loading products:", err));


// --- Cart Functions (Unchanged) ---

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countElement = document.getElementById("cart-count");
  if(countElement) countElement.innerText = cart.length;
}

function goToCart() {
  window.location.href = "Book now.html";
}



function filterProducts(category) {
  const galleries = document.querySelectorAll(".gallery");
  const titles = document.querySelectorAll(".section-title");
  const buttons = document.querySelectorAll(".category-filter button");

  // زرار active
  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  galleries.forEach((gallery, index) => {
    const title = titles[index]; // كل جاليري ليه عنوانه

    if (category === "all") {
      gallery.style.display = "grid";
      title.style.display = "block";
    } else {
      if (gallery.dataset.category === category) {
        gallery.style.display = "grid";
        title.style.display = "block"; // يظهر العنوان بتاعه بس
      } else {
        gallery.style.display = "none";
        title.style.display = "none"; // يخفي باقي العناوين
      }
    }
  });
}