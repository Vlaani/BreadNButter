/* Вставьте Measurement ID GA4 (формат G-XXXXXXXXXX) перед публикацией.
   Пока ID не задан, события доступны в консоли и dataLayer для проверки. */
window.GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // Замените на свой ID или оставьте заглушку.
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
window.gtag = gtag;
const gaReady = /^G-[A-Z0-9]+$/.test(window.GA_MEASUREMENT_ID) && window.GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";
if (gaReady) {
  const s = document.createElement("script"); s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + window.GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  gtag("js", new Date()); gtag("config", window.GA_MEASUREMENT_ID);
}
window.trackEvent = function(name, params={}) {
  const payload = { ...params };
  window.dataLayer.push({event:name, ...payload});
  if (gaReady) gtag("event", name, payload);
  console.info("[analytics]", name, payload);
};
window.trackPage = function() { trackEvent("page_view", {page_location:location.href, page_title:document.title}); };
document.addEventListener("DOMContentLoaded", () => {
  trackPage();
  document.querySelectorAll("[data-not-ready]").forEach(el => el.addEventListener("click", e => {
    e.preventDefault(); window.showToast("Пока не реализовано");
  }));
});