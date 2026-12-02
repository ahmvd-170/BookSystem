// بيانات الكتب (ثابتة)
const books = [
  { id: 1, title: "ثلاثية القاهرة", author: "نجيب محفوظ", category: "رواية", price: 220, rating: 5, stock: 24, color: "#1E3A5F", desc: "ملحمة اجتماعية تتابع ثلاثة أجيال من أسرة قاهرية." },
  { id: 2, title: "عمارة يعقوبيان", author: "علاء الأسواني", category: "رواية", price: 180, rating: 4, stock: 3, color: "#B45309", desc: "رواية عن حياة سكان عمارة وسط القاهرة." },
  { id: 3, title: "الأيام", author: "طه حسين", category: "سيرة ذاتية", price: 120, rating: 5, stock: 15, color: "#166534", desc: "سيرة ذاتية عن الطفولة والتعليم في مصر." },
  { id: 4, title: "أحدب نوتردام", author: "فيكتور هوجو", category: "أدب عالمي", price: 210, rating: 4, stock: 0, color: "#7F1D1D", desc: "رواية كلاسيكية عن الحب والظلم في باريس القديمة." },
  { id: 5, title: "العادات الذرية", author: "جيمس كلير", category: "تطوير الذات", price: 260, rating: 5, stock: 42, color: "#0F766E", desc: "دليل عملي لبناء عادات صغيرة تصنع فرقًا كبيرًا." },
  { id: 6, title: "مقدمة ابن خلدون", author: "ابن خلدون", category: "تاريخ", price: 300, rating: 4, stock: 5, color: "#4C1D95", desc: "عمل تأسيسي في فلسفة التاريخ والاجتماع." },
  { id: 7, title: "البؤساء", author: "فيكتور هوجو", category: "أدب عالمي", price: 340, rating: 5, stock: 12, color: "#334155", desc: "رواية ملحمية عن العدالة والرحمة والفقر." },
  { id: 8, title: "الخيميائي", author: "باولو كويلو", category: "رواية", price: 130, rating: 4, stock: 30, color: "#92400E", desc: "رحلة راعٍ شاب بحثًا عن كنزه وأحلامه." }
];

function getBook(id) {
  return books.find(function (b) { return b.id == id; });
}

// العربة (بتتخزن في المتصفح عشان تفضل بين الصفحات)
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCartCount();
}

function showCartCount() {
  let total = 0;
  getCart().forEach(function (item) { total += item.qty; });
  document.getElementById("cartCount").innerText = total;
}

// حساب المجموع والشحن والضريبة
function calcTotals() {
  let subtotal = 0;
  getCart().forEach(function (item) { subtotal += getBook(item.id).price * item.qty; });
  const discount = Math.round(subtotal * (Number(localStorage.getItem("promo")) || 0));
  const shipping = subtotal > 0 && subtotal < 500 ? 50 : 0;
  const tax = Math.round((subtotal - discount) * 0.14);
  return { subtotal: subtotal, discount: discount, shipping: shipping, tax: tax, total: subtotal - discount + shipping + tax };
}

showCartCount();

// ===== كود الصفحة =====
function showCart() {
  const cart = getCart();
  document.getElementById("cartContent").style.display = cart.length > 0 ? "grid" : "none";
  document.getElementById("emptyCart").style.display = cart.length > 0 ? "none" : "block";

  let html = "";
  cart.forEach(function (item) {
    const b = getBook(item.id);
    html += "<tr>" +
      "<td>" + b.title + "</td>" +
      "<td>" + b.price + " ج.م</td>" +
      '<td><button class="btn light" onclick="changeQty(' + b.id + ', -1)">-</button> ' + item.qty +
      ' <button class="btn light" onclick="changeQty(' + b.id + ', 1)">+</button></td>' +
      "<td>" + b.price * item.qty + " ج.م</td>" +
      '<td><button class="btn red" onclick="removeItem(' + b.id + ')">حذف</button></td>' +
      "</tr>";
  });
  document.getElementById("cartItems").innerHTML = html;

  const t = calcTotals();
  document.getElementById("subtotal").innerText = t.subtotal;
  document.getElementById("discount").innerText = t.discount;
  document.getElementById("shipping").innerText = t.shipping;
  document.getElementById("tax").innerText = t.tax;
  document.getElementById("total").innerText = t.total;
}

function changeQty(id, n) {
  const cart = getCart();
  cart.forEach(function (item) {
    if (item.id == id) {
      item.qty += n;
      if (item.qty < 1) item.qty = 1;
    }
  });
  saveCart(cart);
  showCart();
}

function removeItem(id) {
  saveCart(getCart().filter(function (item) { return item.id != id; }));
  showCart();
}

function clearCart() {
  saveCart([]);
  showCart();
}

showCart();