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
// نجيب رقم الكتاب من الرابط (details-book.html?id=3)
const params = new URLSearchParams(location.search);
const book = getBook(params.get("id") || 1);
let qty = 1;

document.title = book.title;
document.getElementById("cover").innerText = book.title;
document.getElementById("cover").style.background = book.color;
document.getElementById("title").innerText = book.title;
document.getElementById("author").innerText = book.author + " — " + book.category;
document.getElementById("stars").innerText = stars(book.rating);
document.getElementById("price").innerText = book.price + " ج.م";
document.getElementById("desc").innerText = book.desc;
document.getElementById("specs").innerHTML =
  "<tr><th>عدد الصفحات</th><td>" + (150 + book.id * 30) + "</td></tr>" +
  "<tr><th>دار النشر</th><td>دار النشر العربية</td></tr>" +
  "<tr><th>سنة النشر</th><td>" + (2010 + book.id) + "</td></tr>" +
  "<tr><th>ISBN</th><td>978-977-000-" + book.id + "</td></tr>";

if (book.stock > 0) {
  document.getElementById("stock").innerHTML = '<span class="badge green">متوفر</span>';
} else {
  document.getElementById("stock").innerHTML = '<span class="badge red">نفد</span>';
  document.getElementById("addBtn").disabled = true;
}

function changeQty(n) {
  qty = qty + n;
  if (qty < 1) qty = 1;
  if (qty > 10) qty = 10;
  document.getElementById("qty").innerText = qty;
}

function addThis() {
  addToCart(book.id, qty);
}

// كتب مشابهة: أول 4 كتب غير الكتاب الحالي
let similar = "";
let count = 0;
books.forEach(function (b) {
  if (b.id != book.id && count < 4) {
    similar += bookCard(b);
    count++;
  }
});
document.getElementById("similar").innerHTML = similar;