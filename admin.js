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

function showCartCount() {
  let total = 0;
  getCart().forEach(function (item) { total += item.qty; });
  document.getElementById("cartCount").innerText = total;
}

showCartCount();

// ===== كود الصفحة =====
let editingId = null;

// طلبات العملاء (بيانات ثابتة)
const customerOrders = [
  { id: "ORD-1001", customer: "أحمد محمود", date: "2026-11-20", total: 400, status: "pending" },
  { id: "ORD-1002", customer: "منى السيد", date: "2026-11-21", total: 180, status: "processing" },
  { id: "ORD-1003", customer: "كريم عادل", date: "2026-11-22", total: 520, status: "shipped" },
  { id: "ORD-1004", customer: "سارة إبراهيم", date: "2026-11-23", total: 260, status: "delivered" }
];
const statusNames = { pending: "قيد المراجعة", processing: "جاري التجهيز", shipped: "تم الشحن", delivered: "تم التسليم" };

function showKpis() {
  let low = 0;
  books.forEach(function (b) { if (b.stock <= 5) low++; });
  let sales = 0;
  customerOrders.forEach(function (o) { sales += o.total; });

  document.getElementById("kpiBooks").innerText = books.length;
  document.getElementById("kpiOrders").innerText = customerOrders.length;
  document.getElementById("kpiLow").innerText = low;
  document.getElementById("kpiSales").innerText = sales + " ج.م";
}

function showBooksTable() {
  let html = "";
  books.forEach(function (b) {
    let badge = '<span class="badge green">متوفر</span>';
    if (b.stock == 0) badge = '<span class="badge red">نفد</span>';
    else if (b.stock <= 5) badge = '<span class="badge gold">على وشك النفاد</span>';

    html += "<tr>" +
      '<td><span class="mini-cover" style="background:' + b.color + '"></span>' + b.title + "</td>" +
      "<td>" + b.price + " ج.م</td>" +
      "<td>" + b.stock + "</td>" +
      "<td>" + badge + "</td>" +
      '<td><button class="btn light" onclick="openModal(' + b.id + ')">تعديل</button> ' +
      '<button class="btn red" onclick="deleteBook(' + b.id + ')">حذف</button></td>' +
      "</tr>";
  });
  document.getElementById("booksTable").innerHTML = html;
}

function showOrdersTable() {
  let html = "";
  customerOrders.forEach(function (o, index) {
    let options = "";
    for (const key in statusNames) {
      const selected = key == o.status ? " selected" : "";
      options += '<option value="' + key + '"' + selected + ">" + statusNames[key] + "</option>";
    }
    html += "<tr>" +
      "<td>" + o.id + "</td><td>" + o.customer + "</td><td>" + o.date + "</td><td>" + o.total + " ج.م</td>" +
      '<td><select onchange="changeStatus(' + index + ', this.value)">' + options + "</select></td>" +
      "</tr>";
  });
  document.getElementById("ordersTable").innerHTML = html;
}

function showAll() {
  showKpis();
  showBooksTable();
  showOrdersTable();
}

function changeStatus(index, status) {
  customerOrders[index].status = status;
  alert("تم تحديث حالة الطلب");
}

// نافذة إضافة / تعديل كتاب
function openModal(id) {
  editingId = id || null;
  document.getElementById("bookForm").reset();
  document.getElementById("modalTitle").innerText = "إضافة كتاب جديد";

  if (id) {
    const b = getBook(id);
    document.getElementById("modalTitle").innerText = "تعديل بيانات الكتاب";
    document.getElementById("bTitle").value = b.title;
    document.getElementById("bAuthor").value = b.author;
    document.getElementById("bCategory").value = b.category;
    document.getElementById("bPrice").value = b.price;
    document.getElementById("bStock").value = b.stock;
  }
  document.getElementById("bookModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("bookModal").style.display = "none";
}

function saveBook(e) {
  e.preventDefault();
  const data = {
    title: document.getElementById("bTitle").value,
    author: document.getElementById("bAuthor").value,
    category: document.getElementById("bCategory").value,
    price: Number(document.getElementById("bPrice").value),
    stock: Number(document.getElementById("bStock").value)
  };

  if (editingId) {
    Object.assign(getBook(editingId), data);
  } else {
    data.id = Date.now();
    data.rating = 4;
    data.color = "#1E3A5F";
    data.desc = "كتاب جديد";
    books.push(data);
  }
  closeModal();
  showAll();
}

function deleteBook(id) {
  if (confirm("هل تريد حذف هذا الكتاب من الكتالوج؟")) {
    books.splice(books.indexOf(getBook(id)), 1);
    showAll();
  }
}

showAll();