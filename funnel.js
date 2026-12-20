/* =====================================================
   LINKS DE CHECKOUT — TROQUE SÓ AQUI (vale para toda a página)
   Enquanto os checkouts da plataforma de pagamento não chegam,
   os cartões apontam para as âncoras dos planos.
   Quando chegarem, troque pelos links https://... de cada plano.
   Os CTAs ao longo da página (data-scroll) só rolam até a seção de ofertas.
   ===================================================== */
var CHECKOUT = {
  SIMPLES: "https://app.mivvo.com.br/checkout/01a291ca-c55a-77eb-91f9-24f269032b7d",    // Plano Simples R$ 10,00
  COMPLETO: "https://app.mivvo.com.br/checkout/01a291cb-61ed-7947-8272-73166a94086d"   // Plano Completo R$ 27,90
};

/* E-mail de suporte do rodapé — troque só esta constante. */
var SUPORTE_EMAIL = "SUPORTE_EMAIL";

(function () {
  var UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "src",
    "sck"
  ];
  var CHECKOUT_EVENTS = {
    SIMPLES: { value: 10.00, content_name: "Plano Simples" },
    COMPLETO: { value: 27.90, content_name: "Plano Completo" }
  };

  function isHttpUrl(url) {
    return /^https?:\/\//i.test(url);
  }

  function withUtm(url) {
    if (!isHttpUrl(url)) return url;
    var incoming = new URLSearchParams(location.search);
    var extra = [];
    for (var i = 0; i < UTM_KEYS.length; i++) {
      var key = UTM_KEYS[i];
      var val = incoming.get(key);
      if (val) extra.push(encodeURIComponent(key) + "=" + encodeURIComponent(val));
    }
    if (!extra.length) return url;
    return url + (url.indexOf("?") > -1 ? "&" : "?") + extra.join("&");
  }

  function scrollToHash(hash, e) {
    if (!hash || hash.charAt(0) !== "#") return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", hash);
  }

  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    var key = a.getAttribute("data-checkout");
    var url = withUtm(CHECKOUT[key] || "#oferta");
    a.setAttribute("href", url);
    a.addEventListener("click", function (e) {
      scrollToHash(url, e);
      // InitiateCheckout só para checkout http(s), e só se o Pixel existir.
      // Pixel ainda não está na página.
      if (!isHttpUrl(url)) return;
      if (typeof fbq !== "function") return;
      var ev = CHECKOUT_EVENTS[key];
      if (!ev) return;
      fbq("track", "InitiateCheckout", {
        value: ev.value,
        currency: "BRL",
        content_name: ev.content_name
      });
    });
  });

  document.querySelectorAll("[data-scroll]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      scrollToHash(a.getAttribute("href"), e);
    });
  });

  document.querySelectorAll("[data-suporte-email]").forEach(function (el) {
    el.textContent = SUPORTE_EMAIL;
    if (el.tagName === "A" && SUPORTE_EMAIL.indexOf("@") > -1) {
      el.setAttribute("href", "mailto:" + SUPORTE_EMAIL);
    }
  });
})();
