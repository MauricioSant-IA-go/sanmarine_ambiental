/* SanMarine Ambiental: menu, consentimento de cookies (LGPD), AdSense e ilustrações interativas */
(function () {
  "use strict";
  var CHAVE = "sm-consentimento-v1";

  // Menu no celular
  var btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if (btn && menu) btn.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto);
  });

  // ---------- Consentimento ----------
  function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { return null; } }
  function aplicar(c) {
    if (typeof gtag === "function") gtag("consent", "update", {
      ad_storage: c.anuncios ? "granted" : "denied",
      ad_user_data: c.anuncios ? "granted" : "denied",
      ad_personalization: c.anuncios ? "granted" : "denied",
      analytics_storage: c.medicao ? "granted" : "denied"
    });
    carregarAnuncios(c);
  }
  function salvar(c) {
    c.data = new Date().toISOString();
    try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) {}
    fechar(); aplicar(c);
  }
  var ban = document.querySelector(".cookies");
  function abrir() {
    if (!ban) return;
    var c = ler() || {};
    var a = document.getElementById("ck-anuncios"), m = document.getElementById("ck-medicao");
    if (a) a.checked = !!c.anuncios; if (m) m.checked = !!c.medicao;
    ban.hidden = false;
  }
  function fechar() { if (ban) ban.hidden = true; }
  if (ban) {
    ban.addEventListener("click", function (ev) {
      var acao = ev.target.getAttribute && ev.target.getAttribute("data-ck");
      if (!acao) return;
      if (acao === "aceitar") salvar({ anuncios: true, medicao: true });
      if (acao === "recusar") salvar({ anuncios: false, medicao: false });
      if (acao === "escolher") {
        ban.querySelector(".cookies__opcoes").hidden = false;
        ban.querySelector('[data-ck="salvar"]').hidden = false;
        ev.target.hidden = true;
      }
      if (acao === "salvar") salvar({
        anuncios: document.getElementById("ck-anuncios").checked,
        medicao: document.getElementById("ck-medicao").checked
      });
    });
  }
  document.querySelectorAll("[data-abrir-cookies]").forEach(function (b) { b.addEventListener("click", abrir); });

  // ---------- AdSense: só carrega depois da escolha e se houver ID configurado ----------
  var carregado = false;
  function carregarAnuncios(c) {
    var id = window.SM_ADSENSE;
    if (!id || carregado) return;
    carregado = true;
    window.adsbygoogle = window.adsbygoogle || [];
    // Sem consentimento: anúncios não personalizados.
    if (!c.anuncios) window.adsbygoogle.requestNonPersonalizedAds = 1;
    var s = document.createElement("script");
    s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(id);
    document.head.appendChild(s);
    document.querySelectorAll("ins.adsbygoogle").forEach(function () { window.adsbygoogle.push({}); });
  }
  var atual = ler();
  if (atual) aplicar(atual); else abrir();

  // ---------- Régua de APP (artigo sobre APPs) ----------
  var regua = document.getElementById("largura-rio");
  if (regua) {
    var saida = document.getElementById("saida-app");
    var rio = document.getElementById("rio-agua"), m1 = document.getElementById("mata-1"), m2 = document.getElementById("mata-2");
    var cota1 = document.getElementById("cota-1");
    function faixa(l) { return l < 10 ? 30 : l <= 50 ? 50 : l <= 200 ? 100 : l <= 600 ? 200 : 500; }
    function atualiza() {
      var l = +regua.value, f = faixa(l);
      saida.textContent = "Rio com " + l + " m de largura: APP de " + f + " m em cada margem.";
      // escala visual (não proporcional para caber no desenho)
      var wr = 20 + Math.sqrt(l) * 6, wf = 18 + Math.sqrt(f) * 5.2, cx = 360;
      rio.setAttribute("x", cx - wr / 2); rio.setAttribute("width", wr);
      m1.setAttribute("x", cx - wr / 2 - wf); m1.setAttribute("width", wf);
      m2.setAttribute("x", cx + wr / 2); m2.setAttribute("width", wf);
      cota1.textContent = f + " m";
      cota1.setAttribute("x", cx + wr / 2 + wf / 2);
    }
    regua.addEventListener("input", atualiza); atualiza();
  }

  // ---------- Mapa de paisagens: pontos clicáveis ligados ao glossário ----------
  document.querySelectorAll("[data-termo]").forEach(function (h) {
    function ativa() {
      var id = h.getAttribute("data-termo");
      document.querySelectorAll(".hot.ativo, .glossario li.ativo").forEach(function (x) { x.classList.remove("ativo"); });
      h.classList.add("ativo");
      var li = document.getElementById("g-" + id);
      if (li) { li.classList.add("ativo"); li.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    }
    h.addEventListener("click", ativa);
    h.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ativa(); } });
  });
})();
