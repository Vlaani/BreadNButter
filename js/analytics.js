/* Вставьте Measurement ID GA4 (формат G-XXXXXXXXXX) перед публикацией.
   Пока ID не задан, события доступны в консоли и dataLayer для проверки. */
window.GA_MEASUREMENT_ID = "G-6C2H7C64EG";
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
window.gtag = gtag;

const gaReady = /^G-[A-Z0-9]+$/.test(window.GA_MEASUREMENT_ID) && window.GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

if (gaReady) {
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://googletagmanager.com/gtag/js?id=" + window.GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  
  gtag("js", new Date());
  // Отключаем автоматический page_view при инициализации, так как отправляем его вручную ниже
  gtag("config", window.GA_MEASUREMENT_ID, { send_page_view: false });
}

window.trackEvent = function(name, params = {}) {
  const payload = { ...params };
  window.dataLayer.push({ event: name, ...payload });
  if (gaReady) gtag("event", name, payload);
  console.info("[analytics]", name, payload);
};

window.trackPage = function() {
  trackEvent("page_view", {
    page_location: location.href,
    page_title: document.title
  });
};

function initAnalytics() {
  trackPage();
  document.querySelectorAll("[data-not-ready]").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      if (typeof window.showToast === "function") {
        window.showToast("Пока не реализовано");
      }
    });
  });
}

// Безопасный запуск независимо от того, в <head> или в <body> подключен скрипт
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAnalytics);
} else {
  initAnalytics();
}
