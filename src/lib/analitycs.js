
const GA_ID = "G-PB71F9FK4D";

export function initializeAnalytics() {
  if (typeof window === "undefined") return;

  // Evitar inicializarlo más de una vez
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  window.gtag = gtag;

  gtag("js", new Date());
  gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

  document.head.appendChild(script);
}