/* TEK TASARIM TUVALİ ÖLÇEKLEYİCİSİ
   Tasarım tuvali: 1366×768. Pencere ne olursa olsun yerleşim, tipografi ve
   oranlar birebir aynı kalır; yalnızca fiziksel büyüklük değişir.
   Kök eleman (html) zoom ile ölçeklenir; böylece position:fixed katmanlar da
   aynı ölçeğe girer. --k yalnızca burada yazılır. */
(function () {
  "use strict";
  var root = document.documentElement;
  var CANVAS_W = 1366;
  var CANVAS_H = 768;
  /* Pencere Ne olursa olsun TUVAL TAM SIĞSIN: alt sınır yalnız sıfıra
     bölünmeyi engeller; üst sınır 4K/5K ekranlarda da tam ekran kalsın.
     Eski 0.55 alt sınırı 751px'den dar pencerede oyunu kırpıyordu
     (canvas 751px, pencere 700px → sol kenar -43px). */
  var MIN_K = 0.1;
  var MAX_K = 4;
  var state = { k: 1, vw: CANVAS_W, vh: CANVAS_H, dpr: 1 };
  var listeners = [];
  var probe = null;
  var ratioCache = 0;

  function canvasEl() {
    return document.getElementById("game") || document.body;
  }

  /* rect.width / offsetWidth: zoom + olası transform farkını dairesel
     varsayıma girmeden ölçer. */
  function measureRatio() {
    if (!probe) {
      probe = document.createElement("div");
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:100px;height:100px;pointer-events:none;visibility:hidden";
      canvasEl().appendChild(probe);
    }
    var ow = probe.offsetWidth || 100;
    var rw = probe.getBoundingClientRect().width;
    ratioCache = rw > 0 ? rw / ow : state.k;
    if (!(ratioCache > 0)) ratioCache = state.k || 1;
    return ratioCache;
  }

  /* Her standart çözünürlükte tasarım tabanı = ekranın kendisi.
     Böylece arayüz 1.0× kalır (1080p'de 1.4× büyümez), yazı/butonlar
     her yerde aynı fiziksel boyutta olur ve tuval tam ekranı kaplar.
     Daha küçük pencerelerde 1366 tabanından aşağı ölçeklenir. */
  function baseSize(vw, vh) {
    if (vw < 1000 || vh < 840) return [1366, 768];
    if (vh < 1000) return [1536, 864];
    if (vh < 1300) return [1920, 1080];
    if (vh < 2000) return [2560, 1440];
    return [3840, 2160];
  }
  function calc() {
    var vw = window.innerWidth || CANVAS_W;
    var vh = window.innerHeight || CANVAS_H;
    var bs = baseSize(vw, vh);
    var bw = bs[0], bh = bs[1];
    var k = Math.min(vw / bw, vh / bh);
    k = Math.max(MIN_K, Math.min(MAX_K, k));
    /* TUVAL PENCEREYİ DOLDURUR: 16:9 olmayan pencerede kenarda siyah bant
       kalmasın. Eksik kalan boyut uzatılır (grid hücreleri esner, yazı/buton
       ölçeği k'de kalır). Aşırı oranlarda tuval şişmesin diye genişlikte ±%35,
       yükseklikte 2× sınırı var. */
    var cw = Math.min(bw * 1.35, Math.max(bw, vw / k));
    var ch = Math.min(bh * 2, Math.max(bh, vh / k));
    state = { k: k, vw: vw, vh: vh, dpr: window.devicePixelRatio || 1, cw: cw, ch: ch, bw: bw, bh: bh };
    root.style.setProperty("--k", k.toFixed(5));
    root.style.setProperty("--canvas-w", cw.toFixed(2) + "px");
    root.style.setProperty("--canvas-h", ch.toFixed(2) + "px");
    ratioCache = 0;
    return state;
  }

  function update() {
    /* Pencere yeniden boyutlanırken bir sonraki kareyi bekleme: eski ölçekle
       yeni düzen arasında butonların üst üste binmesini önlemek için anında uygula. */
    var s = calc();
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](s); } catch (e) { /* dinleyici hatası ölçeği bozmasın */ }
    }
  }

  /* KRİTİK: #game transform'lu olduğu için içindeki position:fixed katmanlar
     viewport'a değil 1366×768 tuvale bağlanıyordu. Harfiyen "fixed" olması
     gereken katmanları body'ye taşı: artık gerçek viewport'u kaplar, tuvale
     göre kaymaz. (Ekranlar/#game içinde kalır; onlar absolute olmalı.) */
  function hoistViewportLayers() {
    var ids = [
      "toast", "exitMenuOverlay", "advanceOverlay", "aboutOverlay",
      "careerBuildOverlay", "contractModal", "transferModal", "loanOutModal",
      "releaseModal", "scoutDealModal", "scoutProfileModal", "tlWarnModal",
      "basinModal"
    ];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.parentElement && el.parentElement !== document.body) {
        document.body.appendChild(el);
      }
    }
  }
  hoistViewportLayers();

  window.addEventListener("resize", update, { passive: true });
  window.addEventListener("orientationchange", update, { passive: true });
  calc();
  /* İlk yerleşimden sonra ölçüm oranını tazele (font yüklemesi/genişlik değişimi). */
  if (window.requestAnimationFrame) requestAnimationFrame(function () { ratioCache = 0; });

  window.UI = {
    k: function () { return state.k; },
    canvas: function () { return canvasEl(); },
    /* Cihaz px cinsinden farkı tuval px'ine çevirir. */
    toLayout: function (dx, dy) {
      var r = ratioCache || measureRatio();
      return { x: (Number(dx) || 0) / r, y: (Number(dy) || 0) / r };
    },
    /* İşaretçi olayını tuval koordinatına çevirir (fixed/zoom katmanları dahil). */
    at: function (evt) {
      var el = canvasEl();
      var rect = el.getBoundingClientRect();
      var r = ratioCache || measureRatio();
      return {
        x: (((evt && evt.clientX) || 0) - rect.left) / r,
        y: (((evt && evt.clientY) || 0) - rect.top) / r
      };
    },
    onChange: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
    },
    measure: function () { return measureRatio(); }
  };

  window.__uiScale = function () {
    var c = calc();
    return { k: c.k, scale: c.k, fontScale: c.k, vw: c.vw, vh: c.vh, dpr: c.dpr, canvasW: c.cw || CANVAS_W, canvasH: c.ch || CANVAS_H, baseW: c.bw || CANVAS_W, baseH: c.bh || CANVAS_H };
  };

  /* Görünür ekran/modal içindeki taşma, üst üste binme ve aşırı küçük yazıları
     raporlar. Eşikler TUVAL px'indedir (çift ölçek yok); dpr ve k ayrı raporlanır. */
  window.__uiAudit = function () {
    var canvas = canvasEl();
    var cr = canvas.getBoundingClientRect();
    var result = {
      size: { w: window.innerWidth, h: window.innerHeight },
      scale: window.__uiScale(),
      canvas: { w: Math.round(cr.width), h: Math.round(cr.height), left: Math.round(cr.left), top: Math.round(cr.top) },
      overflow: [], tinyText: [], horizontalScroll: false
    };
    var scopes = [];
    var active = document.querySelector(".screen.active");
    if (active) scopes.push(active);
    Array.prototype.forEach.call(document.querySelectorAll(".release-modal.open,.ps-overlay.open,.career-overlay.open,.overlay.open,.about-overlay.open,.confirm-overlay.open,.advance-overlay.open,.mr-sim-menu.open"), function (m) {
      if (m && scopes.indexOf(m) < 0) scopes.push(m);
    });
    if (!scopes.length) return result;
    var seen = [];
    for (var s = 0; s < scopes.length; s++) {
      var nodes = scopes[s].querySelectorAll("*");
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (seen.indexOf(el) >= 0) continue;
        seen.push(el);
        var cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
        var r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        if (r.right > cr.right + 2 || r.left < cr.left - 2) {
          result.overflow.push({ id: el.id || "", cls: String(el.className || "").slice(0, 40), tag: el.tagName, left: Math.round(r.left - cr.left), right: Math.round(r.right - cr.left), width: Math.round(r.width) });
        }
        var txt = (el.children.length === 0 ? (el.textContent || "") : "").trim();
        if (txt && parseFloat(cs.fontSize) < 9) {
          result.tinyText.push({ id: el.id || "", cls: String(el.className || "").slice(0, 30), size: cs.fontSize, text: txt.slice(0, 30) });
        }
      }
    }
    result.overflow = result.overflow.slice(0, 40);
    result.tinyText = result.tinyText.slice(0, 40);
    result.horizontalScroll = document.documentElement.scrollWidth > window.innerWidth + 2;
    return result;
  };
})();
