/* =====================================================
   LINK DE CHECKOUT ÚNICO — R$ 37,90 (oferta única)
   ⚠️ AGUARDANDO o novo checkout da Mivvo de R$ 37,90.
   NÃO usar aqui os checkouts antigos:
     - 01a291ca-c55a-77eb-91f9-24f269032b7d = R$ 10,00
     - 01a291cb-61ed-7947-8272-73166a94086d = R$ 27,90
   Enquanto o link novo não chegar, fica "#oferta" (o botão não leva a lugar errado).
   ===================================================== */
var CHECKOUT = {
  UNICO: "#oferta"   // trocar pelo link https://app.mivvo.com.br/checkout/... de R$ 37,90
};

/* E-mail de suporte do rodapé — troque só esta constante. */
var SUPORTE_EMAIL = "SUPORTE_EMAIL";   // ⚠️ trocar pelo e-mail REAL de suporte antes de subir tráfego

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
    UNICO: { value: 37.90, content_name: "Figurinha de Bolso - Estética" }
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
