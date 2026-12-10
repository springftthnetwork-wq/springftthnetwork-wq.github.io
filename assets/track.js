/* Taisun Optical - site-wide analytics helper.
   ------------------------------------------------------------------
   ONE PLACE TO CONFIGURE: paste your GA4 measurement ID (G-XXXXXXXXXX)
   into GA_MEASUREMENT_ID below. Leave it empty to keep the site working
   with tracking disabled (events still queue in dataLayer for GTM).
   ------------------------------------------------------------------ */
var GA_MEASUREMENT_ID = 'G-960H6R384M';

(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  if (GA_MEASUREMENT_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  }

  function trackEvent(name, params) {
    var payload = Object.assign({}, params || {});
    window.dataLayer.push({ event: name, params: payload });
    window.gtag('event', name, payload);
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* 1. RFQ form submissions (QSA quote form and any future forms) */
    Array.prototype.forEach.call(document.querySelectorAll('form'), function (form) {
      form.addEventListener('submit', function () {
        var id = form.id || 'unnamed_form';
        trackEvent('rfq_submit', {
          event_category: 'rfq',
          event_label: id
        });
        /* Visual feedback only - native form POST still handles delivery */
        var btn = form.querySelector('button[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Sending...';
        }
      });
    });

    /* 2. WhatsApp clicks - the primary conversion path on this site */
    Array.prototype.forEach.call(
      document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp"], a[href*="whatsapp.com"]'),
      function (a) {
        a.addEventListener('click', function () {
          trackEvent('contact_whatsapp', {
            event_category: 'contact',
            event_label: a.getAttribute('href')
          });
        });
      }
    );

    /* 3. Email and phone clicks */
    Array.prototype.forEach.call(document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]'), function (a) {
      a.addEventListener('click', function () {
        var href = a.getAttribute('href') || '';
        trackEvent('contact_click', {
          event_category: 'contact',
          event_label: href.split(':')[0]
        });
      });
    });

    /* 4. Datasheet / asset downloads */
    Array.prototype.forEach.call(document.querySelectorAll('a[href$=".pdf"], a[href*="datasheet"]'), function (a) {
      a.addEventListener('click', function () {
        trackEvent('datasheet_download', {
          event_category: 'engagement',
          event_label: a.getAttribute('href')
        });
      });
    });
    /* 5. Thank-you page = a completed RFQ submission (counted once, not on button click) */
    if ((location.pathname || '').replace(/\/+$/, '') === '/thanks.html') {
      trackEvent('generate_lead', {
        event_category: 'rfq',
        event_label: 'form_submit_thanks'
      });
    }
  });
})();
