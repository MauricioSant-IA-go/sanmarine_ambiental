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
  // ---------- Animações de rolagem ----------
  var semMov = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  // Revelar elementos ao entrar na tela
  var alvos = document.querySelectorAll(".secao__topo, .cartao, .servicos > div, .parceiro, .info, .caixa, .passos > li, .texto > h2, .texto > table, .regua, .cta-servico, .glossario li, .pagina__topo, .artigo__topo");
  if ("IntersectionObserver" in window && !semMov) {
    var vistos = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visivel"); vistos.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    alvos.forEach(function (el) {
      el.classList.add("revela");
      if (el.classList.contains("cartao") || el.parentElement.classList.contains("glossario") || el.parentElement.classList.contains("passos") || el.parentElement.classList.contains("servicos") || el.classList.contains("parceiro")) {
        var irmaos = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.setProperty("--atraso", (irmaos % 6) * 0.09 + "s");
      }
      vistos.observe(el);
    });
  }

  // Parallax do desenho do topo e barra de leitura dos artigos
  var camadas = document.querySelectorAll(".hero .px"), heroTxt = document.querySelector(".hero__txt");
  var barra = null;
  if (document.querySelector(".artigo")) { barra = document.createElement("div"); barra.className = "barra-leitura"; document.body.appendChild(barra); }
  var viagem = document.querySelector(".viagem");
  var caminho = document.getElementById("vg-caminho"), rastro = document.getElementById("vg-rastro"), gota = document.getElementById("vg-gota");
  var passos = viagem ? viagem.querySelectorAll("li[data-passo]") : [];
  var total = caminho ? caminho.getTotalLength() : 0;
  if (rastro) { rastro.style.strokeDasharray = total; rastro.style.strokeDashoffset = total; }
  var ANCORAS = [0, 0.1, 0.17, 0.3, 0.41, 0.53, 1];
  var pedido = false;
  function quadro() {
    pedido = false;
    var y = window.scrollY, h = window.innerHeight;
    if (!semMov) {
      camadas.forEach(function (c) { c.style.transform = "translateY(" + (y * parseFloat(c.getAttribute("data-px"))) + "px)"; });
      if (heroTxt && y < h) { heroTxt.style.opacity = Math.max(0, 1 - y / (h * 0.7)); heroTxt.style.transform = "translateY(" + y * 0.25 + "px)"; }
    }
    if (barra) {
      var art = document.querySelector(".artigo"), r = art.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, -r.top / (r.height - h)));
      barra.style.transform = "scaleX(" + p + ")";
    }
    if (viagem && caminho) {
      var lista = viagem.querySelector("ol").getBoundingClientRect();
      var prog = Math.min(1, Math.max(0, (h * 0.55 - lista.top) / lista.height));
      var k = Math.min(5, Math.floor(prog * 6)), frac = prog * 6 - k;
      var t = ANCORAS[k] + (ANCORAS[k + 1] - ANCORAS[k]) * frac;
      var pt = caminho.getPointAtLength(t * total);
      gota.setAttribute("transform", "translate(" + pt.x + " " + pt.y + ")");
      rastro.style.strokeDashoffset = total * (1 - t);
      passos.forEach(function (li, i) { li.classList.toggle("ativo", i === k); });
    }
  }
  function agenda() { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }
  window.addEventListener("scroll", agenda, { passive: true });
  window.addEventListener("resize", agenda);
  quadro();
})();
