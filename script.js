// Sayfa içi kaydırma fonksiyonu
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
}

// Yıl bilgisini otomatik güncelle (footer)
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Mobil menü aç/kapa
const burgerBtn = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");

if (burgerBtn && mobileNav) {
  burgerBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
  });

  // Mobil menüde linke tıklayınca menüyü kapat
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
    });
  });
}

// SSS (FAQ) aç/kapa
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq__question");
  questionBtn.addEventListener("click", () => {
    // Açık olan varsa kapat
    if (!item.classList.contains("active")) {
      faqItems.forEach((i) => i.classList.remove("active"));
    }
    // Seçili olanı toggle et
    item.classList.toggle("active");
  });
});

// Başvuru formu basit kontrol
const applyForm = document.getElementById("applyForm");
const formMessage = document.getElementById("formMessage");

if (applyForm && formMessage) {
  applyForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const parentName = document.getElementById("parentName").value.trim();
    const parentPhone = document.getElementById("parentPhone").value.trim();

    if (!studentName || !parentName || !parentPhone) {
      formMessage.textContent =
        "Lütfen öğrenci adı, veli adı ve veli telefonunu doldur.";
      formMessage.style.color = "#f97316"; // turuncu
      return;
    }

    // Gerçek projede burada backend'e istek gönderilir.
    // Şimdilik sadece başarı mesajı gösteriyoruz.
    formMessage.textContent =
      "Başvurun alındı! En kısa sürede seninle iletişime geçeceğiz.";
    formMessage.style.color = "#22c55e";

    applyForm.reset();
  });
}
