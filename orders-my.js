// العربة (بتتخزن في المتصفح عشان تفضل بين الصفحات)
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function showCartCount() {
  let total = 0;
  getCart().forEach(function (item) { total += item.qty; });
  document.getElementById("cartCount").innerText = total;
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
const stepNames = ["تم استلام الطلب", "جاري التجهيز", "خرج للشحن", "تم التوصيل"];
const orders = getOrders();
let currentFilter = "all";

function showOrders() {
  let html = "";

  orders.forEach(function (o, index) {
    // نحدد الطلب تابع لأي تبويب
    let group = "current";
    if (o.status == 3) group = "done";
    if (o.status == 4) group = "cancelled";
    if (currentFilter != "all" && currentFilter != group) return;

    // شريط التتبع
    let steps = '<p class="cancelled-text">ملغي</p>';
    if (o.status != 4) {
      steps = "";
      for (let i = 0; i < 4; i++) {
        const cls = i <= o.status ? "step done" : "step";
        steps += '<div class="' + cls + '"><span>' + (i + 1) + "</span><p>" + stepNames[i] + "</p></div>";
      }
      steps = '<div class="steps">' + steps + "</div>";
    }

    html += '<div class="box">' +
      '<div class="order-top"><b>' + o.id + "</b><span>" + o.date + "</span><b>" + o.total + " ج.م</b></div>" +
      steps +
      "<details><summary>عرض الكتب</summary><p>" + o.items.join("<br>") + "</p></details>" +
      '<button class="btn light" onclick="window.print()">عرض الفاتورة للطباعة</button> ';

    // الإلغاء متاح في المرحلة الأولى فقط
    if (o.status == 0) {
      html += '<button class="btn red" onclick="cancelOrder(' + index + ')">إلغاء الطلب</button>';
    }
    html += "</div>";
  });

  document.getElementById("ordersList").innerHTML = html || "<p>لا توجد طلبات في هذا القسم</p>";
}

function filterOrders(type, button) {
  currentFilter = type;
  document.querySelectorAll(".tabs button").forEach(function (b) { b.classList.remove("active"); });
  button.classList.add("active");
  showOrders();
}

function cancelOrder(index) {
  if (confirm("هل تريد إلغاء هذا الطلب؟")) {
    orders[index].status = 4;
    saveOrders(orders);
    showOrders();
  }
}

showOrders();