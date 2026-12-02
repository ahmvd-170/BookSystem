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

// الطلبات (بتتخزن في المتصفح)
// status: 0 تم الاستلام، 1 جاري التجهيز، 2 خرج للشحن، 3 تم التوصيل، 4 ملغي
const sampleOrders = [
  { id: "ORD-2043", date: "2026-11-24", status: 0, total: 438, items: ["البؤساء × 1"] },
  { id: "ORD-2041", date: "2026-11-22", status: 2, total: 483, items: ["العادات الذرية × 1", "الأيام × 1"] },
  { id: "ORD-2037", date: "2026-11-15", status: 3, total: 301, items: ["ثلاثية القاهرة × 1"] },
  { id: "ORD-2030", date: "2026-11-08", status: 4, total: 392, items: ["مقدمة ابن خلدون × 1"] }
];

function getOrders() {
  return JSON.parse(localStorage.getItem("myOrders")) || sampleOrders;
}

function saveOrders(orders) {
  localStorage.setItem("myOrders", JSON.stringify(orders));
}

showCartCount();

// ===== كود الصفحة =====
const cart = getCart();
if (cart.length == 0) {
  location.href = "cart.html";
}

// مراجعة الطلب
let list = "";
cart.forEach(function (item) {
  const b = getBook(item.id);
  list += "<p>" + b.title + " × " + item.qty + " — " + b.price * item.qty + " ج.م</p>";
});
document.getElementById("orderList").innerHTML = list;
const totals = calcTotals();
document.getElementById("total").innerText = totals.total;

// إظهار بيانات البطاقة أو إخفائها
function togglePay() {
  const isCard = document.querySelector("input[name=pay]:checked").value == "card";
  document.getElementById("cardFields").style.display = isCard ? "block" : "none";
  document.querySelectorAll(".cardInput").forEach(function (input) {
    input.required = isCard;
  });
}

function placeOrder(e) {
  e.preventDefault();
  const number = "ORD-" + Math.floor(1000 + Math.random() * 9000);

  const titles = [];
  cart.forEach(function (item) {
    titles.push(getBook(item.id).title + " × " + item.qty);
  });

  const orders = getOrders();
  orders.unshift({ id: number, date: new Date().toISOString().slice(0, 10), status: 0, total: totals.total, items: titles });
  saveOrders(orders);

  saveCart([]);
  localStorage.setItem("promo", 0);
  document.getElementById("orderNumber").innerText = number;
  document.getElementById("successModal").style.display = "flex";
}