/* ============================================================
   MAÇ İÇİ TAKTİK KÖPRÜSÜ — kaynaklar/mac-taktik/mac-taktik.js  (v3)
   (Kullanıcı: "maçtayken açılan taktik tahtasında kaynaklar kısmındaki
   taktik tahtası klasöründen kopyala verileri … farklı bir şey olmasın
   … sonra değişiklik için modifiye et")

   ARTIK AYRI TAHTA YOK:
   - Tahta: kaynaklar/taktik-tahtasi/ — AYNI ekran, AYNI dizilişler,
     AYNI 11+11 talimat, AYNI sürükle-bırak, AYNI kadro.
   - Bu dosya yalnız KÖPRÜ: ana tahtayı takımın kopyasıyla açar.
   - Maç içi değişiklikler SADECE maç oturumu boyunca bellekte tutulur;
     localStorage'a yazılmaz, maç bitince mac-motoru tarafından silinir.
   - Ana takımın team.tactics'i ASLA değişmez.
   ============================================================ */
(function () {
  "use strict";

  var B = window.__macBridge;
  if (!B) {
    if (window.console) console.warn("[mac-taktik] __macBridge yok — main.js önce yüklenmeli");
    return;
  }

  function cloneTeamWithTactics(team, tactics) {
    var clone = {};
    for (var k in team) if (Object.prototype.hasOwnProperty.call(team, k)) clone[k] = team[k];
    clone.players = (team.players || []).slice();
    clone.tactics = tactics;
    /* XI kopyalarını GERÇEK oyuncu nesnelerine bağla — profil/önizleme
       aynı oyuncuyu görsün, kulüp bilgisi "Serbest"e düşmesin. */
    ["bizde", "rakipte"].forEach(function (ph) {
      var st = tactics && tactics.states && tactics.states[ph];
      if (!st) return;
      st.xi = (st.xi || []).map(function (x) {
        if (!x) return null;
        for (var i = 0; i < clone.players.length; i++) {
          var q = clone.players[i];
          if ((x.id != null && String(q.id) === String(x.id)) || (x.name && q.name === x.name)) return q;
        }
        return null;
      });
    });
    return clone;
  }

  /* Yeni maç: ana tahtanın derin kopyası. Kalıcı plan okuma/yazma YOK. */
  function planForNewMatch(team) {
    if (!team) return null;
    var tac = JSON.parse(JSON.stringify(team.tactics || {}));
    return cloneTeamWithTactics(team, tac);
  }

  function open(opts) {
    opts = opts || {};
    var team = opts.team;
    if (!team) { B.showToast("Maç takımı verisi yok."); return; }
    var T = window.TAKTIK_TAHTASI;
    if (!T || !T.openForMatch) { B.showToast("Taktik tahtası yüklenmedi."); return; }
    T.openForMatch({
      team: team,
      live: !!opts.live,
      liveXI: opts.liveXI || null,
      lockedIds: opts.lockedIds || [],
      unavailableIds: opts.unavailableIds || [],
      injuredIds: opts.injuredIds || [],
      squadIds: opts.squadIds || null,
      maxSub: opts.maxSub || 10,
      override: opts.override || null,
      onClose: opts.onClose
    });
  }

  /* Maç sonunda çağrılır — kalıcı depo yok; eski sürümden kalan
     anahtarlar da burada temizlenir. */
  function clearMatchState() {
    resetForNewCareer();
  }

  function resetForNewCareer() {
    try {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("sdpMacTaktik_v2_") === 0) keys.push(k);
      }
      keys.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* depolama kapalıysa sorun değil */ }
  }

  window.MACTAKTIK = {
    planForNewMatch: planForNewMatch,
    open: open,
    clearMatchState: clearMatchState,
    resetForNewCareer: resetForNewCareer,
    /* eski çağrılar için güvenli boş API */
    loadState: function () { return null; },
    saveState: function () { return false; }
  };
})();
