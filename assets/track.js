/* Taisun Optical - lightweight tracking helper.
   Replace GA_MEASUREMENT_ID with the real GA4 ID (G-XXXXXXXXXX).
   Leave it empty to disable GA4 without breaking the form. */
var GA_MEASUREMENT_ID = '';

(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  if (GA_MEASUREMENT_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('qtsaForm');
    if (form) {
      form.addEventListener('submit', function () {
        window.dataLayer.push({ event: 'qtsa_rfq_submit' });
        window.gtag('event', 'generate_lead', {
          event_category: 'rfq',
          event_label: 'qtsa_adapter'
        });
        var btn = document.getElementById('qtsaSubmit');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Sending...';
        }
      });
    }

    var dsLinks = document.querySelectorAll('a[href*="qtsa-datasheet.pdf"]');
    Array.prototype.forEach.call(dsLinks, function (a) {
      a.addEventListener('click', function () {
        window.dataLayer.push({ event: 'qtsa_datasheet_click' });
      });
    });
  });
})();
