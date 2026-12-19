/* ============================================================
   İPUCU MODÜLÜ — kaynaklar/ipucu/ipucu.js  (v1, Task 41)

   kullanıcı: "biraz da oyuncu ne yapacağını öğrensin — örn kaydırınca
   açılır yazısı gibi" → EĞİTİCİ İPUCU SİSTEMİ.

   NASIL ÇALIŞIR:
   - Herhangi bir elemente data-tip="BAŞLIK\nAçıklama satırı" koy;
     bu modül gerisini halleder. Dinamik eklenen elementlerde de
     çalışır (delege dinleyici — bind çağrısı GEREKMEZ).
   - Masaüstü: üzerine gel → balon açılır, çekilince kapanır.
   - Dokunmatik: 500 ms UZUN BAS → balon 3 saniye görünür; uzun
     basışın ardından gelen tık YUTULUR (kart açılıp balon kalmasın).
     Task 43: eşik 320'den 500 ms'ye çıkarıldı — kullanıcı normal basışları
     (320 ms altı) tıklama sayar; 320 ms'te balon açılıp tık yutuluyordu,
     bu da "tıklanamayan bir sürü şey" şikâyeti getiriyordu. 500 ms Android
     uzun basma standardıdır; yutma penceresi 500→250 ms kısaldı.
   - İlk satır BAŞLIK (yeşil, kalın), sonraki satırlar gövde.
   - Konum: elementin üstünde; yer yoksa altında; kenarlarda sıkıştırılır.
   ============================================================ */
(function () {
  "use strict";
  if (window.IPUCU) return;

  var tipEl = null;
  var activeTarget = null;
  var suppressClickUntil = 0;
  var longHeld = false;   /* uzun basış tetiklendi mi — bırakışta tık yutulacak */
  var touchTimer = null;
  var autoHideTimer = null;

  function ensureEl() {
    if (tipEl) return tipEl;
    tipEl = document.createElement("div");
    tipEl.className = "ipucu";
    tipEl.setAttribute("role", "tooltip");
    tipEl.setAttribute("aria-hidden", "true");
    (window.UI && window.UI.canvas ? window.UI.canvas() : document.body).appendChild(tipEl);
    return tipEl;
  }

  function build(txt) {
    /* HTML attribute'unda "\n" GERÇEK satır sonu DEĞİL (literal \ + n olarak
       kalır); JS ile kurulan ipuçlarında ise gerçek \n olur — ikisini de böl */
    var lines = String(txt).split(/\n|\\n/);
    var h = "";
    for (var i = 0; i < lines.length; i++) {
      if (!lines[i]) continue;
      if (i === 0) h += '<span class="ipucu-title">' + esc(lines[i]) + '</span>';
      else h += '<span class="ipucu-line">' + esc(lines[i]) + '</span>';
    }
    return h;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function show(target) {
    var txt = target.getAttribute("data-tip");
    if (!txt) return;
    var el = ensureEl();
    el.innerHTML = build(txt);
    el.classList.remove("on", "below");
    el.setAttribute("aria-hidden", "false");
    /* ölçüm için görünür (opacity 0) konumda tut */
    el.style.left = "0px";
    el.style.top = "0px";
    /* İpucu #game içinde: hedefin cihaz px ölçüsünü tuval px'ine çevir. */
    var canvas = window.UI && window.UI.canvas ? window.UI.canvas() : document.body;
    var ratio = window.UI && window.UI.measure ? window.UI.measure() : 1;
    if (!(ratio > 0)) ratio = 1;
    var cr = canvas.getBoundingClientRect();
    var tr = target.getBoundingClientRect();
    var r = {
      left: (tr.left - cr.left) / ratio,
      top: (tr.top - cr.top) / ratio,
      width: tr.width / ratio,
      height: tr.height / ratio,
      bottom: (tr.bottom - cr.top) / ratio
    };
    var w = el.offsetWidth || 220;
    var h = el.offsetHeight || 60;
    var vw = cr.width / ratio || 1366;
    var vh = cr.height / ratio || 768;

    var cx = Math.max(12, Math.min(vw - 12, r.left + r.width / 2));
    var left = Math.max(8, Math.min(vw - w - 8, cx - w / 2));
    var top = r.top - h - 9;
    if (top < 8) {            /* üstte yer yok → altına */
      top = r.bottom + 9;
      el.classList.add("below");
    }
    if (top + h > vh - 8) top = Math.max(8, vh - h - 8);

    el.style.left = Math.round(left) + "px";
    el.style.top = Math.round(top) + "px";
    /* sonraki karede aç → transition çalışır */
    requestAnimationFrame(function () { el.classList.add("on"); });
  }

  function hide() {
    if (!tipEl) return;
    tipEl.classList.remove("on");
    tipEl.setAttribute("aria-hidden", "true");
  }

  function clearTimers() {
    if (touchTimer) { clearTimeout(touchTimer); touchTimer = null; }
    if (autoHideTimer) { clearTimeout(autoHideTimer); autoHideTimer = null; }
  }

  /* ---------- MASAÜSTÜ: delege mouseover/mouseout (bind gerekmez) ---------- */
  document.addEventListener("mouseover", function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.buttons) {   /* sürükleme sırasında balon çıkmaz */
      if (activeTarget) { activeTarget = null; hide(); }
      return;
    }
    var t = e.target.closest("[data-tip]");
    if (t === activeTarget) return;
    clearTimers();
    activeTarget = t;
    if (t) show(t);
    else hide();
  });

  document.addEventListener("mouseout", function (e) {
    if (!activeTarget) return;
    var from = e.target && e.target.closest ? e.target.closest("[data-tip]") : null;
    var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-tip]") : null;
    if (to !== activeTarget && (!from || from === activeTarget)) {
      activeTarget = null;
      hide();
    }
  });

  /* klavye ile odaklanınca da göster (erişilebilirlik) */
  document.addEventListener("focusin", function (e) {
    if (!e.target || !e.target.closest) return;
    var t = e.target.closest("[data-tip]");
    clearTimers();
    activeTarget = t;
    if (t) show(t); else hide();
  });
  document.addEventListener("focusout", function () {
    activeTarget = null;
    hide();
  });

  /* ---------- DOKUNMATİK: uzun basma → 3 sn göster ---------- */
  document.addEventListener("touchstart", function (e) {
    hide();
    activeTarget = null;
    longHeld = false;
    clearTimers();
    if (!e.target || !e.target.closest) return;
    var t = e.target.closest("[data-tip]");
    if (!t) return;
    touchTimer = setTimeout(function () {
      activeTarget = t;
      show(t);
      longHeld = true;
      autoHideTimer = setTimeout(hide, 3000);
    }, 500);
  }, { passive: true });

  document.addEventListener("touchmove", function () {
    clearTimers();
    hide();
  }, { passive: true });
  document.addEventListener("touchend", function () {
    if (touchTimer) { clearTimeout(touchTimer); touchTimer = null; }
    /* UZUN BASIŞ BIRAKILINCA: engel, balonun açıldığı anda değil PARMAK
       KALKTIĞINDA kurulur. Eski hâlde 250 ms basış sırasında doluyor, 1 sn ve
       üzeri basışlarda sonra gelen tıklama serbest kalıp kartı açıyordu. */
    if (longHeld) {
      longHeld = false;
      suppressClickUntil = Date.now() + 400;
    }
  }, { passive: true });

  /* uzun basıştan sonra gelen tık yutulur (balon açıkken kart açılmasın) */
  document.addEventListener("click", function (e) {
    if (Date.now() < suppressClickUntil) {
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    /* normal tıkta balon kapansın (ekran değişimi vb.) */
    hide();
  }, true);

  /* kaydırma/ekran değişiminde balon kapanır */
  window.addEventListener("scroll", hide, true);
  window.addEventListener("blur", hide);

  window.IPUCU = {
    version: "v1",
    show: show,
    hide: hide
  };
})();
