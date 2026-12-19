/* =========================================================
   MAÇ İÇİ BLOK TALİMAT KURUCU (Scratch Tarzı Görsel Bloklar)
   - Büyük, okunaklı, dokunmatik dostu blok butonları
   - 1) NE ZAMAN? (Dakika / Skor / Enerji durumu)
   - 2) HEDEF KİM? (Kendisi / Takım Arkadaşı / Rakip Oyuncu)
   - 3) NE YAPSIN? (Hedefe göre dinamik değişen eylemler + maliyet/uyum uyarısı)
   - Emojisiz, tamamen SVG + net Türkçe etiketler
   ========================================================= */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }

  var WHEN_BLOCKS = [
    { key: "always",  label: "Hemen (Tüm Maç)" },
    { key: "min15",   label: "Dakika 15'ten Sonra" },
    { key: "min30",   label: "Dakika 30'dan Sonra" },
    { key: "min45",   label: "2. Yarı (45+)" },
    { key: "min60",   label: "Dakika 60'tan Sonra" },
    { key: "min75",   label: "Dakika 75'ten Sonra" },
    { key: "behind",  label: "Gerideysek" },
    { key: "ahead",   label: "Öndeysek" },
    { key: "draw",    label: "Berabereysek" },
    { key: "tired",   label: "Yorulunca (<%55)" }
  ];

  var ACTIONS_BY_SCOPE = {
    self: [
      { key: "shoot_long",      label: "Uzaktan Şut Çek",     desc: "Kaleyi görünce dener · İsabet düşebilir" },
      { key: "attack_box",      label: "Ceza Sahasına Gir",   desc: "Hücumda ileri çıkar · Arkada boşluk bırakır" },
      { key: "dribble_more",    label: "Çalım / Adam Eksilt", desc: "Topu sürer · Top kaybı & yorgunluk artar" },
      { key: "stay_back",       label: "Geride Kal / Savun",  desc: "Pozisyonu korur · Hücum desteği azalır" },
      { key: "one_touch",       label: "Tek Pas Oyna",        desc: "Topu hızla çıkarır · Baskıda pas hatası riski" },
      { key: "hug_wing",        label: "Kanada Açıl",         desc: "Çizgiye genişler · Orta sahadan uzaklaşır" },
      { key: "save_energy",     label: "Enerji Koru",         desc: "Daha az yorulur · Pres gücü düşer" },
      { key: "attack_setpiece", label: "Duran Topa Çık",      desc: "Ceza sahasına ekstra koşu yapar" }
    ],
    teammate: [
      { key: "through_pass",    label: "Ara Pası At",         desc: "Savunma arkasına dener · Top kaybı riski" },
      { key: "pass_often",      label: "Sürekli Paslaş",      desc: "Öncelikle bu oyuncuyu arar" },
      { key: "run_pass",        label: "Koşu Yoluna At",      desc: "Boş alana hızlı pas gönderir" },
      { key: "cross_to",        label: "Orta Aç",             desc: "Kanattan bu oyuncuya orta keser" },
      { key: "wall_pass",       label: "Duvar Pası / Verkaç", desc: "Kısa verkaçla savunmayı deler" },
      { key: "feed_playmaker",  label: "Oyun Kurucu Besle",   desc: "Oyun kurulumunu bu isme devreder" }
    ],
    opponent: [
      { key: "tight_mark",      label: "Sert Markaj Yap",     desc: "Dibinden ayrılmaz · Faul & yorgunluk artar" },
      { key: "press_hard",      label: "Üstüne Pres Bas",     desc: "Anında baskı · Kart ve enerji maliyeti" },
      { key: "cut_lane",        label: "Pas Yolunu Kapat",    desc: "Pas kanallarını keser" },
      { key: "block_shot",      label: "Şutunu Blokla",       desc: "Şut açısını daraltır" },
      { key: "shadow_offball",  label: "Topsuz Takip Et",     desc: "Koşularını gölge gibi izler" },
      { key: "force_weak_foot", label: "Zayıf Ayağına Zorla", desc: "Zayıf tarafa yönlendirir" }
    ]
  };

  var state = {
    player: null,
    myTeam: null,
    oppTeam: null,
    whenKey: "always",
    targetScope: "self",
    targetId: null,
    targetName: "Kendisi",
    actionKey: "shoot_long",
    rules: [],
    onApply: null,
    scroll: null
  };

  function whenLabel(key) {
    for (var i = 0; i < WHEN_BLOCKS.length; i++) if (WHEN_BLOCKS[i].key === key) return WHEN_BLOCKS[i].label;
    return "Hemen";
  }

  function actionLabel(scope, key) {
    var list = ACTIONS_BY_SCOPE[scope] || ACTIONS_BY_SCOPE.self;
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i].label;
    return key;
  }

  function validActionForScope(scope, curKey) {
    var list = ACTIONS_BY_SCOPE[scope] || ACTIONS_BY_SCOPE.self;
    for (var i = 0; i < list.length; i++) if (list[i].key === curKey) return curKey;
    return list[0].key;
  }

  function complianceSummary(p) {
    if (!p) return "";
    var authLv = (window.OTORITE && window.OTORITE.ensureAuthority) ? window.OTORITE.ensureAuthority().level : 4;
    var pers = (p.personality || "bilge");
    var hard = (pers === "kibirli" || pers === "atesli" || pers === "kayitsiz");
    if (authLv <= 3 && hard) {
      return "Uyarı: Düşük otorite (Lv " + authLv + "/8) ve oyuncu kişiliği nedeniyle bazı talimatlar dinlenmeyebilir.";
    }
    if (authLv <= 4) {
      return "Not: Otorite Lv " + authLv + "/8 — yorgunluk veya konsantrasyon düşerse uyum azalabilir; her talimatın enerji/faul maliyeti vardır.";
    }
    return "Otorite Lv " + authLv + "/8: Oyuncu talimatlara yüksek uyum gösterir; ancak fazla talimat enerji tüketimini artırır.";
  }

  function open(opts) {
    opts = opts || {};
    state.player = opts.player || null;
    state.myTeam = opts.myTeam || null;
    state.oppTeam = opts.oppTeam || null;
    state.onApply = typeof opts.onApply === "function" ? opts.onApply : null;
    state.whenKey = "always";
    state.targetScope = "self";
    state.targetId = null;
    state.targetName = "Kendisi";
    state.actionKey = "shoot_long";
    state.rules = Array.isArray(state.player && state.player._blockRules)
      ? state.player._blockRules.slice()
      : [];

    var m = $("macBlokModal");
    if (m) {
      m.classList.add("open");
      m.setAttribute("aria-hidden", "false");
    }
    render();
    ensureScroll(true);
  }

  function close() {
    var m = $("macBlokModal");
    if (m) {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    }
  }

  function render() {
    if ($("mbPlayerTitle")) {
      $("mbPlayerTitle").textContent = state.player
        ? (state.player.name + " · Maç İçi Blok Talimatları")
        : "Maç İçi Blok Talimatları";
    }
    if ($("mbComplianceNote")) {
      $("mbComplianceNote").textContent = complianceSummary(state.player);
    }

    var whenHost = $("mbWhenBlocks");
    if (whenHost) {
      whenHost.innerHTML = "";
      WHEN_BLOCKS.forEach(function (w) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mb-blk mb-blk-when" + (state.whenKey === w.key ? " on" : "");
        b.textContent = w.label;
        b.addEventListener("click", function () { state.whenKey = w.key; render(); });
        whenHost.appendChild(b);
      });
    }

    var scopeHost = $("mbScopeTabs");
    if (scopeHost) {
      scopeHost.innerHTML = "";
      [
        { key: "self", label: "KENDİSİ" },
        { key: "teammate", label: "TAKIM ARKADAŞI" },
        { key: "opponent", label: "RAKİP OYUNCU" }
      ].forEach(function (sc) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mb-scope-btn" + (state.targetScope === sc.key ? " on" : "");
        b.textContent = sc.label;
        b.addEventListener("click", function () {
          state.targetScope = sc.key;
          if (sc.key === "self") {
            state.targetId = null;
            state.targetName = "Kendisi";
          } else {
            var pool = sc.key === "teammate"
              ? ((state.myTeam && state.myTeam.players) || []).filter(function (q) { return q && (!state.player || String(q.id) !== String(state.player.id)); })
              : ((state.oppTeam && state.oppTeam.players) || []);
            var first = pool[0] || null;
            state.targetId = first ? first.id : null;
            state.targetName = first ? first.name : (sc.key === "teammate" ? "Takım Arkadaşı" : "Rakip");
          }
          state.actionKey = validActionForScope(state.targetScope, state.actionKey);
          render();
        });
        scopeHost.appendChild(b);
      });
    }

    var targetHost = $("mbTargetBlocks");
    if (targetHost) {
      targetHost.innerHTML = "";
      if (state.targetScope === "self") {
        var selfBtn = document.createElement("button");
        selfBtn.type = "button";
        selfBtn.className = "mb-blk mb-blk-target on";
        selfBtn.textContent = (state.player ? state.player.name : "Oyuncu") + " (Kendi Oyunu)";
        targetHost.appendChild(selfBtn);
      } else {
        var list = state.targetScope === "teammate"
          ? ((state.myTeam && state.myTeam.players) || []).filter(function (q) { return q && (!state.player || String(q.id) !== String(state.player.id)); })
          : ((state.oppTeam && state.oppTeam.players) || []);
        list.slice(0, 11).forEach(function (q) {
          var b = document.createElement("button");
          b.type = "button";
          var isOn = String(state.targetId) === String(q.id);
          b.className = "mb-blk mb-blk-target" + (isOn ? " on" : "");
          b.textContent = (q.number ? "#" + q.number + " " : "") + q.name + (q.role ? " (" + q.role + ")" : "");
          b.addEventListener("click", function () {
            state.targetId = q.id;
            state.targetName = q.name;
            render();
          });
          targetHost.appendChild(b);
        });
      }
    }

    state.actionKey = validActionForScope(state.targetScope, state.actionKey);
    var actHost = $("mbActionBlocks");
    if (actHost) {
      actHost.innerHTML = "";
      var acts = ACTIONS_BY_SCOPE[state.targetScope] || ACTIONS_BY_SCOPE.self;
      acts.forEach(function (a) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mb-blk mb-blk-act" + (state.actionKey === a.key ? " on" : "");
        b.innerHTML = '<b>' + a.label + '</b><small>' + a.desc + '</small>';
        b.addEventListener("click", function () { state.actionKey = a.key; render(); });
        actHost.appendChild(b);
      });
    }

    var prevHost = $("mbPreviewChain");
    if (prevHost) {
      prevHost.innerHTML =
        '<span class="mb-pill when">' + whenLabel(state.whenKey) + '</span>' +
        '<span class="mb-arrow">&#10132;</span>' +
        '<span class="mb-pill target">' + state.targetName + '</span>' +
        '<span class="mb-arrow">&#10132;</span>' +
        '<span class="mb-pill act">' + actionLabel(state.targetScope, state.actionKey) + '</span>';
    }

    var rulesHost = $("mbRulesList");
    if (rulesHost) {
      if (!state.rules.length) {
        rulesHost.innerHTML = '<div class="mb-empty">Henüz blok talimat eklenmedi. Yukarıdan 3 bloğu seçip "TALİMATI EKLE"ye bas.</div>';
      } else {
        rulesHost.innerHTML = "";
        state.rules.forEach(function (r, idx) {
          var row = document.createElement("div");
          row.className = "mb-rule-row";
          row.innerHTML =
            '<div class="mb-rule-chain">' +
              '<span class="mb-pill when">' + whenLabel(r.when) + '</span>' +
              '<span class="mb-arrow">&#10132;</span>' +
              '<span class="mb-pill target">' + (r.targetName || "Kendisi") + '</span>' +
              '<span class="mb-arrow">&#10132;</span>' +
              '<span class="mb-pill act">' + actionLabel(r.scope, r.action) + '</span>' +
            '</div>' +
            '<button type="button" class="mb-del-btn">SİL</button>';
          row.querySelector(".mb-del-btn").addEventListener("click", function () {
            state.rules.splice(idx, 1);
            render();
          });
          rulesHost.appendChild(row);
        });
      }
    }
    if (state.scroll && state.scroll.refresh) {
      requestAnimationFrame(function () { if (state.scroll) state.scroll.refresh(); });
    }
  }

  function addCurrentRule() {
    if (state.rules.length >= 6) {
      if (window.__GAME_BRIDGE && window.__GAME_BRIDGE.showToast) {
        window.__GAME_BRIDGE.showToast("Bir oyuncuya en fazla 6 blok talimat eklenebilir.");
      }
      return;
    }
    state.rules.push({
      when: state.whenKey,
      scope: state.targetScope,
      targetId: state.targetId,
      targetName: state.targetName,
      action: state.actionKey
    });
    render();
  }

  function applyAndClose() {
    if (state.player) {
      state.player._blockRules = state.rules.slice();
    }
    if (state.onApply) state.onApply(state.player, state.rules.slice());
    close();
  }

  function bindUI() {
    if ($("mbAddBtn") && !$("mbAddBtn").__mbBound) {
      $("mbAddBtn").__mbBound = true;
      $("mbAddBtn").addEventListener("click", addCurrentRule);
    }
    if ($("mbApplyBtn") && !$("mbApplyBtn").__mbBound) {
      $("mbApplyBtn").__mbBound = true;
      $("mbApplyBtn").addEventListener("click", applyAndClose);
    }
    var modal = $("macBlokModal");
    if (modal && !modal.__mbBackdropBound) {
      modal.__mbBackdropBound = true;
      var bd = modal.querySelector(".release-backdrop");
      if (bd) bd.addEventListener("click", applyAndClose);
    }
  }

  function ensureScroll(resetTop) {
    if (typeof window.CustomScroll !== "function") return;
    var vp = $("mbScrollView"), ct = $("mbScrollContent"), th = $("mbScrollThumb");
    if (!vp || !ct || !th) return;
    if (!state.scroll) {
      state.scroll = new window.CustomScroll(vp, ct, th);
    }
    if (resetTop && state.scroll.scrollToTop) state.scroll.scrollToTop();
    if (state.scroll.refresh) state.scroll.refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindUI);
  } else {
    bindUI();
  }

  window.MAC_BLOK_TALIMAT = {
    open: open,
    close: close,
    bindUI: bindUI,
    WHEN_BLOCKS: WHEN_BLOCKS,
    ACTIONS_BY_SCOPE: ACTIONS_BY_SCOPE
  };
})();
