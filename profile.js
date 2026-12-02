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
// تبديل بين تسجيل الدخول وإنشاء حساب
function showForm(type, button) {
  document.getElementById("loginForm").style.display = type == "login" ? "block" : "none";
  document.getElementById("registerForm").style.display = type == "register" ? "block" : "none";
  document.querySelectorAll(".auth .tabs button").forEach(function (b) { b.classList.remove("active"); });
  button.classList.add("active");
}

function login(e) {
  e.preventDefault();
  alert("تم تسجيل الدخول بنجاح");
}

function register(e) {
  e.preventDefault();
  if (document.getElementById("pass1").value != document.getElementById("pass2").value) {
    document.getElementById("regError").innerText = "كلمتا المرور غير متطابقتين";
    return;
  }
  document.getElementById("regError").innerText = "";
  alert("تم إنشاء الحساب، يمكنك تسجيل الدخول الآن");
  showForm("login", document.querySelector(".auth .tabs button"));
}

function saveProfile(e) {
  e.preventDefault();
  alert("تم حفظ التعديلات");
}
