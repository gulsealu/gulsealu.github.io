/* ========== AYARLAR ==========
   WhatsApp numaranı ve Shopier linkini sadece buradan değiştir.
   Numara: başında + olmadan, ülke koduyla (örnek: 905551112233)
*/
const AYARLAR = {
  whatsappNumara: "905073160350",
  whatsappMesaj: "Merhaba Gülay, AI Power Academy hakkında bilgi almak istiyorum.",
  // AI Power Academy ürün sayfası (mağaza: https://www.shopier.com/gulayalu)
  // Boş bırakılırsa satın alma düğmeleri WhatsApp'a gider
  shopierLink: "https://www.shopier.com/gulayalu/50956937",
};

// WhatsApp düğmelerini bağla
const waLink = "https://wa.me/" + AYARLAR.whatsappNumara + "?text=" + encodeURIComponent(AYARLAR.whatsappMesaj);
document.querySelectorAll("[data-whatsapp]").forEach((a) => {
  a.href = waLink;
  a.target = "_blank";
  a.rel = "noopener";
});

// Shopier düğmelerini bağla
document.querySelectorAll("[data-shopier]").forEach((a) => {
  a.href = AYARLAR.shopierLink || waLink;
  a.target = "_blank";
  a.rel = "noopener";
});

// Telefonda menüyü aç / kapat
const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");
if (nav && menuBtn) {
  menuBtn.addEventListener("click", () => {
    const acik = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", acik);
  });
}
document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => nav && nav.classList.remove("open")));

// Öğrenci sonuçları: "Tüm Sonuçları Gör" düğmesi
const shots = document.getElementById("shots");
const shotsBtn = document.getElementById("shots-btn");
if (shots && shotsBtn) {
  shotsBtn.addEventListener("click", () => {
    const acik = shots.classList.toggle("open");
    shotsBtn.textContent = acik ? "Daha Az Göster" : "Tüm Sonuçları Gör";
    if (!acik) shots.scrollIntoView({ behavior: "smooth" });
  });
}

// Görsele dokununca büyüt
const lightbox = document.getElementById("lightbox");
if (lightbox && lightbox.showModal) {
  const lbImg = lightbox.querySelector("img");
  document.querySelectorAll(".shot img").forEach((img) => {
    img.addEventListener("click", () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.showModal();
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
}

// Alt bilgideki yıl
document.querySelectorAll(".yil").forEach((el) => (el.textContent = new Date().getFullYear()));
