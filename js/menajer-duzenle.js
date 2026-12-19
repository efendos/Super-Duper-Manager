/* =========================================================
   TEKNİK DİREKTÖR DÜZENLEME MODÜLÜ (js/menajer-duzenle.js)
   - İsim, uyruk, yaş, favori diziliş, oyun felsefesi, iletişim tarzı, avatar
   - Nitelik puanlarını dengeli yeniden dağıtma (toplam havuz korunur)
   ========================================================= */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function B() { return window.__GAME_BRIDGE || {}; }

  var FORMATIONS = ["4-2-3-1", "4-3-3", "4-4-2", "3-5-2", "5-3-2"];
  var PHILOSOPHIES = ["Dengeli", "Gegenpress", "Topa Sahip Olma", "Kontra Atak", "Savunma Güvenliği"];
  var COMM_STYLES = [
    { key: "otoriter",     label: "Otoriter",     desc: "Soyunma odasında sert ve net duruş (+Otorite)" },
    { key: "diplomatik",   label: "Diplomatik",   desc: "Gruplar arası denge ve uzlaşı (+Grup Desteği)" },
    { key: "oyuncuDostu",  label: "Oyuncu Dostu", desc: "Moral ve genç gelişimi odaklı (+Moral)" }
  ];
  var ATTR_KEYS = [
    { key: "tactics",    label: "Taktik" },
    { key: "training",   label: "Antrenman" },
    { key: "transfer",   label: "Transfer" },
    { key: "motivation", label: "Motivasyon" },
    { key: "youth",      label: "Gençlik" }
  ];

  var draft = null;

  function open() {
    var mgr = B().getManager ? B().getManager() : null;
    if (!mgr) return;
    var attrs = Object.assign({ tactics: 8, training: 8, transfer: 8, motivation: 8, youth: 8 }, mgr.attrs || {});
    var totalPool = 0;
    ATTR_KEYS.forEach(function (a) { totalPool += (Number(attrs[a.key]) || 8); });
    draft = {
      name: mgr.name || "Teknik Direktör",
      nationality: mgr.nationality || "Türkiye",
      age: Number(mgr.age) || 40,
      favFormation: mgr.favFormation || "4-2-3-1",
      philosophy: mgr.philosophy || "Dengeli",
      commStyle: mgr.commStyle || "diplomatik",
      avatarSeed: mgr.avatarSeed || mgr.name || "td-seed",
      attrs: attrs,
      totalPool: totalPool
    };
    var m = $("mgrEditModal");
    if (m) {
      m.classList.add("open");
      m.setAttribute("aria-hidden", "false");
    }
    render();
  }

  function close() {
    var m = $("mgrEditModal");
    if (m) {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    }
    draft = null;
  }

  function usedPool() {
    var s = 0;
    ATTR_KEYS.forEach(function (a) { s += (Number(draft.attrs[a.key]) || 1); });
    return s;
  }

  function render() {
    if (!draft) return;
    if ($("meNameInput")) $("meNameInput").value = draft.name;
    if ($("meNatInput")) $("meNatInput").value = draft.nationality;
    if ($("meAgeInput")) $("meAgeInput").value = String(draft.age);

    var fHost = $("meFormRow");
    if (fHost) {
      fHost.innerHTML = "";
      FORMATIONS.forEach(function (fm) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "me-pill" + (draft.favFormation === fm ? " on" : "");
        b.textContent = fm;
        b.addEventListener("click", function () { draft.favFormation = fm; render(); });
        fHost.appendChild(b);
      });
    }

    var pHost = $("mePhilRow");
    if (pHost) {
      pHost.innerHTML = "";
      PHILOSOPHIES.forEach(function (ph) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "me-pill" + (draft.philosophy === ph ? " on" : "");
        b.textContent = ph;
        b.addEventListener("click", function () { draft.philosophy = ph; render(); });
        pHost.appendChild(b);
      });
    }

    var cHost = $("meCommRow");
    if (cHost) {
      cHost.innerHTML = "";
      COMM_STYLES.forEach(function (cs) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "me-pill me-pill-col" + (draft.commStyle === cs.key ? " on" : "");
        b.innerHTML = "<b>" + cs.label + "</b><small>" + cs.desc + "</small>";
        b.addEventListener("click", function () { draft.commStyle = cs.key; render(); });
        cHost.appendChild(b);
      });
    }

    var rem = draft.totalPool - usedPool();
    if ($("mePoolLeft")) $("mePoolLeft").textContent = "Kalan Puan: " + rem;

    var aHost = $("meAttrsGrid");
    if (aHost) {
      aHost.innerHTML = "";
      ATTR_KEYS.forEach(function (ak) {
        var val = draft.attrs[ak.key];
        var row = document.createElement("div");
        row.className = "me-attr-row";
        row.innerHTML =
          '<span class="me-attr-lbl">' + ak.label + '</span>' +
          '<button type="button" class="me-step minus">-</button>' +
          '<b class="me-attr-val">' + val + '/20</b>' +
          '<button type="button" class="me-step plus">+</button>';
        row.querySelector(".minus").addEventListener("click", function () {
          if (draft.attrs[ak.key] > 1) { draft.attrs[ak.key]--; render(); }
        });
        row.querySelector(".plus").addEventListener("click", function () {
          if (draft.attrs[ak.key] < 20 && (draft.totalPool - usedPool()) > 0) { draft.attrs[ak.key]++; render(); }
        });
        aHost.appendChild(row);
      });
    }
  }

  function save() {
    var mgr = B().getManager ? B().getManager() : null;
    if (!mgr || !draft) return;
    mgr.name = ($("meNameInput") && $("meNameInput").value.trim()) || draft.name;
    mgr.nationality = ($("meNatInput") && $("meNatInput").value.trim()) || draft.nationality;
    var ageVal = $("meAgeInput") ? parseInt($("meAgeInput").value, 10) : draft.age;
    mgr.age = (isFinite(ageVal) && ageVal >= 24 && ageVal <= 80) ? ageVal : draft.age;
    mgr.favFormation = draft.favFormation;
    mgr.philosophy = draft.philosophy;
    mgr.commStyle = draft.commStyle;
    mgr.avatarSeed = draft.avatarSeed;
    mgr.attrs = Object.assign({}, mgr.attrs || {}, draft.attrs);

    if (B().refreshManagerProfileUI) B().refreshManagerProfileUI();
    if (B().showToast) B().showToast("Teknik direktör profili güncellendi: " + mgr.name);
    close();
  }

  function bindUI() {
    if ($("profileEditBtn") && !$("profileEditBtn").__meBound) {
      $("profileEditBtn").__meBound = true;
      $("profileEditBtn").addEventListener("click", open);
    }
    if ($("meCloseBtn") && !$("meCloseBtn").__meBound) {
      $("meCloseBtn").__meBound = true;
      $("meCloseBtn").addEventListener("click", close);
    }
    if ($("meSaveBtn") && !$("meSaveBtn").__meBound) {
      $("meSaveBtn").__meBound = true;
      $("meSaveBtn").addEventListener("click", save);
    }
    if ($("meRandSeedBtn") && !$("meRandSeedBtn").__meBound) {
      $("meRandSeedBtn").__meBound = true;
      $("meRandSeedBtn").addEventListener("click", function () {
        if (!draft) return;
        draft.avatarSeed = "td-" + Math.floor(Math.random() * 999999);
        if (B().showToast) B().showToast("Yeni görünüm tohumu seçildi — Kaydet'e basınca uygulanır.");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindUI);
  } else {
    bindUI();
  }

  window.MENAJER_DUZENLE = { open: open, close: close, bindUI: bindUI };
})();
