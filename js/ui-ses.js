/* UI SES: buton tık sesi (global delegate, capture) — SES 2
   Kaynak: UI Sound Effects Library (CC-BY 3.0, OpenGameArt) */
(function () {
  var clickAudio = null;
  var lastT = 0;
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var el = t && t.closest ? t.closest("button, .btn, .adv-opt, [role=button], .basin-ans, .league-expand-team, .league-expand-head, .league-card-head, .ps-modal button") : null;
    if (!el || el.disabled) return;
    var now = Date.now();
    if (now - lastT < 45) return; /* çift tetik koruması */
    lastT = now;
    try {
      if (!clickAudio) {
        clickAudio = new Audio("kaynaklar/ses/click-ui.mp3?v=1");
        clickAudio.volume = 0.32;
      }
      clickAudio.currentTime = 0;
      var p = clickAudio.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }, true);
})();
