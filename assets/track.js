/* Taisun Optical - site-wide analytics helper + floating WhatsApp CTA.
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

  /* ----------------------------------------------------------------
     Floating WhatsApp quick-quote button (site-wide).
     Injected here so it is present before the click-tracking pass below,
     which then picks it up automatically. No changes needed to any page.
     ---------------------------------------------------------------- */
  function injectFloatingWhatsApp() {
    if (document.getElementById('wa-float')) return;

    var style = document.createElement('style');
    style.textContent =
      '.wa-float{position:fixed;right:20px;bottom:20px;z-index:9999;' +
      'display:flex;align-items:center;gap:10px;padding:12px 18px 12px 14px;' +
      'background:#25D366;color:#fff;border-radius:999px;text-decoration:none;' +
      'font:600 15px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;' +
      'box-shadow:0 8px 24px rgba(11,42,74,.28);' +
      'transition:transform .18s ease,box-shadow .18s ease;}' +
      '.wa-float:hover{transform:translateY(-3px);box-shadow:0 12px 30px rgba(11,42,74,.34);}' +
      '.wa-float svg{width:26px;height:26px;flex:none;fill:#fff;}' +
      '.wa-float span{white-space:nowrap;}' +
      '@media(max-width:520px){' +
      '.wa-float{right:16px;bottom:16px;padding:13px;width:52px;height:52px;justify-content:center;}' +
      '.wa-float span{display:none;}' +
      '.wa-float svg{width:26px;height:26px;}}';
    document.head.appendChild(style);

    var a = document.createElement('a');
    a.id = 'wa-float';
    a.className = 'wa-float';
    a.href = 'https://wa.me/8613421318494?text=' +
      encodeURIComponent("Hi Chan, I'd like a quote on optical modules. Could you help with pricing?");
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Chat on WhatsApp for a quick quote');
    a.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.05a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.16 8.16 0 0 1-1.25-4.35c0-4.52 3.68-8.2 8.2-8.2a8.16 8.16 0 0 1 8.2 8.2c0 4.52-3.68 8.19-8.19 8.19zm4.5-6.13c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.98-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2.01-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.57c.13.16 1.75 2.67 4.25 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29z"/></svg>' +
      '<span>Quick quote</span>';
    document.body.appendChild(a);
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Inject first so the WhatsApp tracking pass below also covers the float. */
    injectFloatingWhatsApp();

    /* 1. RFQ form submissions (QSA quote form and any future forms) */
    Array.prototype.forEach.call(document.querySelectorAll('form'), function (form) {
      form.addEventListener('submit', function () {
        /* Sync the sender's email into _replyto so "Reply" goes to the customer,
           not to FormSubmit. Runs before the native POST is sent. */
        var replyTo = form.querySelector('[name="_replyto"]');
        var emailField = form.querySelector('input[type="email"]');
        if (replyTo && emailField) replyTo.value = emailField.value;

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
