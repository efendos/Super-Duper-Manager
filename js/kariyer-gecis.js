/* ============================================================
   KARİYER GEÇİŞ VE KULÜPSÜZ MOD YARDIMCILARI — js/kariyer-gecis.js
   · Kulüp değişikliği veya kovulma sonrası eski kulübün açık mesajlarını kapatır.
   · Yeni kulüp için karşılama mesajlarını üretir.
   · Üst bar kulüpsüz görünümünü günceller.
   ============================================================ */
(function () {
  "use strict";

  function closeActionableMessages(messages, noteText) {
    if (!Array.isArray(messages)) return;
    var note = noteText || "Kulüp değişikliği nedeniyle kapatıldı.";
    for (var i = 0; i < messages.length; i++) {
      var m = messages[i];
      if (!m) continue;
      if (m.offer && !m.offer.resolved) {
        m.offer.resolved = true;
        m.offer.state = "expired";
        m.offer.note = note;
        m.unread = false;
      }
      if (m.loanOffer && !m.loanOffer.resolved) {
        m.loanOffer.resolved = true;
        m.loanOffer.state = "expired";
        m.loanOffer.note = note;
        m.unread = false;
      }
      if (m.raise && m.raise.status !== "resolved") {
        m.raise.status = "resolved";
        m.unread = false;
      }
      if (m.action && m.action.type === "license") {
        m.action = null;
        m.unread = false;
      }
    }
  }

  function createWelcomeMessages(team, dayStr, nextIdFn, trDativeFn) {
    if (!team || typeof nextIdFn !== "function") return [];
    var target = typeof trDativeFn === "function" ? trDativeFn(team.name) : team.name;
    return [
      {
        id: nextIdFn(),
        sender: "Yönetim Kurulu",
        day: dayStr,
        unread: true,
        subject: target + " Hoş Geldiniz",
        body:
          "Sayın Teknik Direktör,\n\n" +
          team.name + " ailesine hoş geldiniz. Yönetim kurulu olarak sizinle anlaşmaktan memnuniyet duyuyoruz.\n\n" +
          "Lig: " + (team.league || "") + "\n" +
          "Kulübümüzün hedeflerine ulaşması için yönetim olarak yanınızdayız.\n\n" +
          "Başarılar dileriz.\n\n— " + team.name + " Yönetim Kurulu"
      },
      {
        id: nextIdFn(),
        sender: "Sportif Direktör",
        day: dayStr,
        unread: true,
        subject: "Görev Devri ve Kadro Özeti",
        body:
          "Merhaba hocam,\n\n" +
          team.name + " tesislerine hoş geldiniz. Antrenman programı, taktik tahtası ve kadro raporları hazırlandı.\n\n" +
          "Önümüzdeki maçlar ve transfer dönemi planlaması için mesaj kutunuzu düzenli takip edebilirsiniz.\n\n" +
          "Kolay gelsin.\n\n— Sportif Direktör"
      }
    ];
  }

  function applyUnemployedHeader(on) {
    var ds = document.getElementById("dashboardScreen");
    var hub = document.getElementById("dashUnemployedHub");
    if (ds) ds.classList.toggle("is-unemployed", !!on);
    if (hub) hub.setAttribute("aria-hidden", on ? "false" : "true");
    var nameEl = document.querySelector(".dash-team-name");
    var logoEl = document.querySelector(".dash-team-logo");
    if (on) {
      if (nameEl) nameEl.textContent = "Kulüpsüz";
      if (logoEl) logoEl.style.display = "none";
      if (window.YONETIM_MERKEZI && window.YONETIM_MERKEZI.renderUnemployedHub) {
        window.YONETIM_MERKEZI.renderUnemployedHub();
      }
    } else if (logoEl) {
      logoEl.style.display = "";
    }
  }

  window.KARIYER_GECIS = {
    closeActionableMessages: closeActionableMessages,
    createWelcomeMessages: createWelcomeMessages,
    applyUnemployedHeader: applyUnemployedHeader
  };
})();
