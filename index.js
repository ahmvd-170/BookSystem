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

function stars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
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

function addToCart(id, qty) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.id == id; });
  if (item) {
    item.qty += qty;
  } else {
    cart.push({ id: id, qty: qty });
  }
  saveCart(cart);
  alert("تمت إضافة الكتاب إلى العربة");
}

// بطاقة الكتاب (بتتستخدم في الرئيسية والكتالوج والتفاصيل)
function bookCard(b) {
  const badge = b.stock > 0 ? '<span class="badge green">متوفر</span>' : '<span class="badge red">نفد</span>';
  const disabled = b.stock > 0 ? "" : "disabled";
  return '<div class="card">' +
    '<a href="details-book.html?id=' + b.id + '"><div class="cover" style="background:' + b.color + '">' + b.title + '</div></a>' +
    '<div class="card-info">' +
    '<h3>' + b.title + '</h3>' +
    '<p class="author">' + b.author + '</p>' +
    '<p class="stars">' + stars(b.rating) + '</p>' +
    '<p class="price">' + b.price + ' ج.م ' + badge + '</p>' +
    '<div class="card-btns">' +
    '<button class="btn gold" ' + disabled + ' onclick="addToCart(' + b.id + ', 1)">أضف للعربة</button>' +
    '</div></div></div>';
}

showCartCount();

// ===== كود الصفحة =====
// الأكثر مبيعًا: أول 4 كتب
let html = "";
for (let i = 0; i < 4; i++) {
  html += bookCard(books[i]);
}
document.getElementById("bestSellers").innerHTML = html;

// وصل حديثًا: آخر 4 كتب
html = "";
for (let i = books.length - 4; i < books.length; i++) {
  html += bookCard(books[i]);
}
document.getElementById("newBooks").innerHTML = html;