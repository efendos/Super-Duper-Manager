(function (global) {
  "use strict";

  function CustomScroll(viewport, content, thumb) {
    var offset = 0;
    var maxOffset = 0;
    var trackH = 0;
    var thumbH = 0;
    var thumbMaxTravel = 0;

    var dragging = false;
    var scrolled = false;   /* Task 43: içerik GERÇEKTEN kaydı mı? (tıklama yutma kararı bunu kullanır) */
    var pending = null;
    var startY = 0;
    var startOffset = 0;
    var lastY = 0;
    var velocity = 0;
    var raf = null;

    var thumbDragging = false;
    var thumbStartY = 0;
    var thumbStartOffset = 0;

    /* Kök zoom açıkken işaretçi farkları cihaz px'idir; kaydırma offset'i ise
       tuval px'idir. Farkları tek yerden tuval px'ine çevir. */
    function toLayoutDelta(v) {
      return window.UI && window.UI.toLayout ? window.UI.toLayout(0, v).y : v;
    }

    function measure() {
      var viewH = viewport.clientHeight;
      var contentH = content.offsetHeight;
      maxOffset = Math.max(0, contentH - viewH);
      trackH = thumb.parentElement.clientHeight;
      /* contentH = 0 (boş/içeriği henüz basılmamış ekran) → NaN; min 36 başlık
         track'ten büyükse thumb taşma yapardı. Kapasite track içine hapsedilir,
         thumbMaxTravel her zaman >= 0 kalır (bölmede NaN/Infinity olmaz). */
      var want = contentH > 0 && trackH > 0 ? (trackH * viewH) / contentH : trackH;
      if (isNaN(want)) want = trackH || 36;
      thumbH = trackH > 0 ? Math.min(trackH, Math.max(36, want)) : 36;
      thumbMaxTravel = Math.max(0, trackH - thumbH);
      clamp();
      apply();
      updateThumb();
    }

    function clamp() {
      offset = Math.max(0, Math.min(offset, maxOffset));
    }

    function apply() {
      content.style.transform = "translateY(" + -offset + "px)";
    }

    function updateThumb() {
      if (maxOffset <= 0) {
        thumb.style.display = "none";
        return;
      }
      thumb.style.display = "block";
      thumb.style.height = thumbH + "px";
      thumb.style.transform =
        "translateY(" + (thumbMaxTravel * (offset / maxOffset)) + "px)";
    }

    /* BAŞLIK SÜRÜKLEME → KAYDIRMA: thumbMaxTravel = 0 iken (kısa track) bölme
           yapılmaz; offset NaN/sonsuz olup kadranı bozamaz. */
    function thumbDragTo(clientY) {
      if (thumbMaxTravel <= 0 || maxOffset <= 0) return;
      var delta = toLayoutDelta(clientY - thumbStartY);
      offset = thumbStartOffset + (delta * maxOffset) / thumbMaxTravel;
      clamp();
      apply();
      updateThumb();
    }

    function isInteractive(target) {
      return !!target.closest(
        "button, input, select, textarea, a, label"
      );
    }

    viewport.addEventListener(
      "pointerdown",
      function (e) {
        /* İç içe scroll-view'lar: iç görünüm olayı dış görünüme sıçratmaz
           (örn. görüşme günlüğü, tam ekran görüşme paneliyle AYNI anda sürüklenmez) */
        e.stopPropagation();
        if (e.button !== 0 && e.button !== 1) return;
        pending = {
          y: e.clientY,
          offset: offset,
          target: e.target,
          pointerId: e.pointerId,
          interactive: isInteractive(e.target)
        };
        scrolled = false;    /* her yeni basışta sıfırla */
        lastY = e.clientY;
        velocity = 0;
        if (raf) {
          cancelAnimationFrame(raf);
          raf = null;
        }
      }
    );

    viewport.addEventListener(
      "pointermove",
      function (e) {
        if (thumbDragging) {
          thumbDragTo(e.clientY);
          return;
        }

        if (pending && !dragging) {
          var dy = Math.abs(e.clientY - pending.y);
          if (dy < 6) return;
          dragging = true;
          startY = pending.y;
          startOffset = pending.offset;
          pending = null;
          try {
            viewport.setPointerCapture(e.pointerId);
          } catch (err) {}
        }

        if (!dragging) return;
        velocity = toLayoutDelta(e.clientY - lastY);
        lastY = e.clientY;
        offset = startOffset + toLayoutDelta(startY - e.clientY);
        clamp();
        apply();
        updateThumb();
        /* Task 43 — TIKLAMA YUTMA BUG'I: parmak 6-10px titrediğinde dragging
           devreye giriyor ama içerik PİKSELCE kaymıyordu; yine de pointerup'ta
           click 350ms yutuluyordu → dokunmatikte oyuncu kartlarına tıklama ölü
           hissediliyordu (kullanıcı: "oyunculara tıklanamıyor"). Artık içerik
           en az 4px kaydıysa bu bir KAYDIRMA sayılır; titremeli dokunuş normal
           TIK olarak geçer. */
        if (Math.abs(offset - startOffset) >= 4) scrolled = true;
      }
    );

    function endDrag(e) {
      if (pending) {
        pending = null;
        return;
      }
      if (!dragging) return;
      dragging = false;
      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (err) {}
      var v = velocity;
      if (Math.abs(v) > 1 && offset > 0 && offset < maxOffset) {
        var step = function () {
          v *= 0.93;
          offset -= v;
          clamp();
          apply();
          updateThumb();
          if (Math.abs(v) > 0.5 && offset > 0 && offset < maxOffset) {
            raf = requestAnimationFrame(step);
          } else {
            raf = null;
          }
        };
        raf = requestAnimationFrame(step);
      }
    }

    var suppressClickUntil = 0;

    viewport.addEventListener(
      "click",
      function (e) {
        if (Date.now() < suppressClickUntil) {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );

    viewport.addEventListener("pointerup", function (e) {
      /* Task 43: yalnız GERÇEK kaydırmanın ardından gelen tık yutulur —
         titremeli dokunuş (kaydırma olmadan) artık tıklamayı öldürmez */
      if (dragging && scrolled) suppressClickUntil = Date.now() + 350;
      endDrag(e);
    });
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener("pointerleave", function (e) {
      if (dragging || pending) endDrag(e);
    });

    /* BIRAKMA ALAN DIŞINDA: pointerdown viewport'ta oldu ama sürükleme henüz
       başlamadıysa (pending) işaret yakalanmamıştır; fare alanın DIŞINDA bırakıldığında
       viewport hiç pointerup almaz ve "pending" canlı kalırdı → imleç geri girince
       düğmeye basmadan içerik kaymaya başlıyordu. Temizlik document üzerinden yapılır;
       bırakma alanın İÇİNDEyse viewport'un kendi handler'ı zaten işi bitirir. */
    function releaseOutside(e) {
      if (!pending && !dragging) return;
      if (viewport.contains(e.target)) return;
      pending = null;
      if (dragging) endDrag(e);
    }
    document.addEventListener("pointerup", releaseOutside);
    document.addEventListener("pointercancel", releaseOutside);

    // Thumb dragging
    thumb.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
      thumbDragging = true;
      thumbStartY = e.clientY;
      thumbStartOffset = offset;
      try {
        thumb.setPointerCapture(e.pointerId);
      } catch (err) {}
    });

    thumb.addEventListener("pointermove", function (e) {
      if (!thumbDragging) return;
      thumbDragTo(e.clientY);
    });

    thumb.addEventListener("pointerup", function (e) {
      thumbDragging = false;
      try {
        thumb.releasePointerCapture(e.pointerId);
      } catch (err) {}
    });
    thumb.addEventListener("pointercancel", function () {
      thumbDragging = false;
    });

    // Mouse wheel support
    viewport.addEventListener(
      "wheel",
      function (e) {
        if (maxOffset <= 0) return;
        offset += toLayoutDelta(e.deltaY);
        clamp();
        apply();
        updateThumb();
        e.preventDefault();
        e.stopPropagation(); /* iç görünüm kaydırırken dış görünüm kaymasın */
      },
      { passive: false }
    );

    function scrollToTop() {
    offset = 0;
    velocity = 0;
    clamp();
    apply();
    updateThumb();
  }

    /* Sürükle-bırak sırasında liste kenarına yaklaşınca otomatik kaydırma için
       programatik kaydırma. Delta tuval px'idir (zoom bölmesi çağıran tarafta). */
    function scrollBy(delta) {
      var d = Number(delta) || 0;
      if (!d || maxOffset <= 0) return;
      offset += d;
      clamp();
      apply();
      updateThumb();
    }

    function scrollTo(value) {
      offset = Number(value) || 0;
      clamp();
      apply();
      updateThumb();
    }

  window.addEventListener("resize", onResize);

  function onResize() { measure(); }

  function destroy() {
    window.removeEventListener("resize", onResize);
    /* document'e bağlanan bırakma temizleyicileri de düşürülür, yoksa her
       yeni instance bir tane daha bırakır */
    document.removeEventListener("pointerup", releaseOutside);
    document.removeEventListener("pointercancel", releaseOutside);
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    pending = null;
    dragging = false;
    thumbDragging = false;
  }

    measure();
    return { refresh: measure, scrollToTop: scrollToTop, scrollBy: scrollBy, scrollTo: scrollTo, destroy: destroy };
  }

  global.CustomScroll = CustomScroll;
})(window);
