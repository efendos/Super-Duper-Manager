/* ============================================================
   FORMA NUMARASI SEÇİCİ VE ÇAKIŞMA KONTROLÜ — js/forma-numarasi.js
   · 1-99 forma numarası seçim modalını CustomScroll (scroll.js) ile açar.
   · Başka oyuncunun kullandığı numaraları ve çakışan numaraları kırmızı işaretler.
   ============================================================ */
(function () {
  "use strict";

  var jerseyScroll = null;

  function $(id) { return document.getElementById(id); }

  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function numberCounts(team) {
    var counts = {};
    if (!team) return counts;
    var list = (team.players || []).concat(team.youthPlayers || []);
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      if (q && q.jersey_number >= 1 && q.jersey_number <= 99) {
        counts[q.jersey_number] = (counts[q.jersey_number] || 0) + 1;
      }
    }
    return counts;
  }

  function isConflict(team, num) {
    if (!team || !(num >= 1 && num <= 99)) return false;
    var counts = numberCounts(team);
    return (counts[num] || 0) > 1;
  }

  function openModal(opts) {
    opts = opts || {};
    var player = opts.player;
    var club = opts.club;
    if (!player || !club) return;

    var modal = $("jerseyModal");
    var grid = $("jerseyGrid");
    var nm = $("jerseyPlayerName");
    if (!modal || !grid) return;

    var taken = {};
    var counts = numberCounts(club);
    var list = (club.players || []).concat(club.youthPlayers || []);
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      if (q && q !== player && q.jersey_number >= 1 && q.jersey_number <= 99) {
        taken[q.jersey_number] = taken[q.jersey_number]
          ? (taken[q.jersey_number] + ", " + q.name)
          : q.name;
      }
    }

    var curConflict = (player.jersey_number >= 1 && counts[player.jersey_number] > 1);
    if (nm) {
      nm.textContent = player.name + " (Mevcut: " + (player.jersey_number || "Yok") + (curConflict ? " - Çakışma" : "") + ")";
    }

    var html = "";
    for (var n = 1; n <= 99; n++) {
      var owner = taken[n];
      var isCur = player.jersey_number === n;
      var isConf = (counts[n] || 0) > 1;
      var cls = "jersey-num-btn" + (isCur ? " current" : "") + (isConf ? " conflict" : (owner ? " taken" : ""));
      html += '<button type="button" class="' + cls + '" data-jnum="' + n + '"' +
        (owner ? ' disabled title="' + escHtml(owner) + ' kullanıyor"' : '') + '>' + n + '</button>';
    }
    grid.innerHTML = html;

    grid.onclick = function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-jnum]") : null;
      if (!b || b.disabled) return;
      var chosen = parseInt(b.getAttribute("data-jnum"), 10);
      if (!chosen || taken[chosen]) return;
      player.jersey_number = chosen;
      closeModal();
      if (typeof opts.onSave === "function") opts.onSave(player, chosen);
    };

    var cancel = $("jerseyCancelBtn");
    if (cancel) cancel.onclick = closeModal;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    if (!jerseyScroll && window.CustomScroll && $("jerseyScroll") && $("jerseyScrollContent") && $("jerseyScrollThumb")) {
      try {
        jerseyScroll = new window.CustomScroll($("jerseyScroll"), $("jerseyScrollContent"), $("jerseyScrollThumb"));
      } catch (eJs) {}
    }
    if (jerseyScroll && jerseyScroll.reset) jerseyScroll.reset();
    setTimeout(function () { if (jerseyScroll && jerseyScroll.refresh) jerseyScroll.refresh(); }, 60);
    setTimeout(function () { if (jerseyScroll && jerseyScroll.refresh) jerseyScroll.refresh(); }, 260);
  }

  function closeModal() {
    var modal = $("jerseyModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  window.FORMA_NUMARASI = {
    numberCounts: numberCounts,
    isConflict: isConflict,
    openModal: openModal,
    closeModal: closeModal
  };
})();
