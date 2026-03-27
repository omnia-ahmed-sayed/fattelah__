const productsDiv = document.getElementById("order-products");

cart.forEach((item, index) => {
  const div = document.createElement("div");
  div.innerHTML = `
    <select>
      <option>${item.name}</option>
    </select>

    <input type="number" value="1" min="1">

    <span onclick="removeItem(${index})">❌</span>
  `;
  productsDiv.appendChild(div);
});

function removeItem(index) {
  cart.splice(index, 1);
  location.reload();
}




document.getElementById("order-form").onsubmit = function(e){
  e.preventDefault();

  let message = "طلب جديد:\n";
  cart.forEach(p => {
    message += `${p.name} - ${p.price} جنيه\n`;
  });

  const phone = "201095014891"; // رقم التاجر
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
};



document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const notes = document.getElementById("notes").value;

  let message = `طلب جديد 🛒\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالمنتجات:\n`;

  cart.forEach((item, index) => {
    const quantity = productsDiv.children[index].querySelector("input").value;
    message += `${item.name} - ${item.price} جنيه - عدد: ${quantity}\n`;
  });

  message += `ملاحظات: ${notes}`;

  const whatsappNumber = "201095014891";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  
  window.open(whatsappLink, "_blank");

  // ✅ هنا بقى السر
  localStorage.removeItem("cart");   // يمسح السلة من التخزين
  cart = [];                        // يفضيها من الذاكرة
  renderCart();                     // يعيد رسمها فاضية
  document.getElementById("orderForm").reset(); // يفضي الفورم
});

