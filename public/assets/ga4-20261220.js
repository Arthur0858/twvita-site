window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
window.gtag = gtag;
gtag("js", new Date());
gtag("config", "G-GXN0Q2J6X6");

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const telLink = target.closest('a[href^="tel:"]');
  if (telLink) {
    gtag("event", "phone_click", {
      link_url: telLink.getAttribute("href") || "",
      page_path: window.location.pathname,
    });
    return;
  }

  const emailAction = target.closest('a[href^="mailto:"], [data-copy-inquiry="inquiry-email"]');
  if (emailAction) {
    gtag("event", "email_click", {
      method: emailAction.matches("[data-copy-inquiry]") ? "copy_email" : "mailto",
      page_path: window.location.pathname,
    });
    return;
  }

  const quoteCopy = target.closest('[data-copy-inquiry="inquiry-template"]');
  if (quoteCopy) {
    gtag("event", "quote_template_copy", {
      page_path: window.location.pathname,
    });
  }
});
