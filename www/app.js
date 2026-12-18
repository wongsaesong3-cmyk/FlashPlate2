const MENU = [
  { id: 1, name: "ข้าวกะเพราไก่ไข่ดาว", cat: "food", price: 65 },
  { id: 2, name: "ข้าวหน้าหมูกรอบ", cat: "food", price: 75 },
  { id: 3, name: "ผัดไทยกุ้งสด", cat: "food", price: 70 },
  { id: 4, name: "อเมริกาโน่เย็น", cat: "drink", price: 50 },
  { id: 5, name: "ชาไทยนมสด", cat: "drink", price: 55 },
  { id: 6, name: "น้ำผึ้งมะนาวโซดา", cat: "drink", price: 45 }
];

let currentCat = "all";
const cart = new Map();

const menuEl = document.getElementById("menu");
const cartEl = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

function renderMenu() {
  const items = currentCat === "all" ? MENU : MENU.filter((m) => m.cat === currentCat);
  menuEl.innerHTML = items
    .map(
      (item) => `
      <div class="card">
        <div>
          <strong>${item.name}</strong>
          <div class="price">${item.price} บาท</div>
        </div>
        <button onclick="addToCart(${item.id})">+ เพิ่มลงตะกร้า</button>
      </div>
    `
    )
    .join("");
}

window.addToCart = function (id) {
  const item = MENU.find((m) => m.id === id);
  if (!item) return;
  const existing = cart.get(id) || { ...item, qty: 0 };
  existing.qty += 1;
  cart.set(id, existing);
  renderCart();
};

function renderCart() {
  let sum = 0;
  cartEl.innerHTML = "";
  for (const item of cart.values()) {
    sum += item.price * item.qty;
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.qty} (${item.price * item.qty} บ.)`;
    cartEl.appendChild(li);
  }
  totalEl.textContent = String(sum);
}

document.querySelectorAll(".tabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.dataset.cat;
    renderMenu();
  });
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.size === 0) return alert("ยังไม่มีรายการในตะกร้าครับ");
  alert(`ส่งออเดอร์ FlashPlate2 สำเร็จ! ยอดรวม ${totalEl.textContent} บาท`);
  cart.clear();
  renderCart();
});

renderMenu();
renderCart();
