/* =========================================================
   OTORİTE MOTORU (8 SEVİYE) & SOYUNMA ODASI GRUPLAŞMALARI
   - 8 seviyeli menajer otoritesi (Lv 1..8)
   - Kadro içi 4 gruplaşma (Kıdemliler, Yıldızlar, Gençler, Yabancılar/Rotasyon)
   - Kaptan Arabuluculuğu (kriz söndürme)
   - Devre Arası & Maç Sonu Soyunma Odası Konuşmaları (434+ diyalog)
   - Yeni Transfer Entegrasyonu & Mentorluk
   - Yönetim Desteği & Baskısı
   - Lisans & Motivasyon Yetersizliğinde Taktik Dinlememe (Rastgele Taktik)
   - Ölçülü Grup İçi Ayrılık / Transfer Talebi (çoğu zaman 0, nadiren 1)
   ========================================================= */
(function () {
  "use strict";

  function B() { return window.__GAME_BRIDGE || {}; }
  function data() { return window.OTORITE_DATA || { LEVELS: [], DIALOGUES: [] }; }
  function $(id) { return document.getElementById(id); }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  var LICENSE_TIER = {
    "Ulusal 1": 1, "Ulusal 2": 2, "Ulusal 3": 3,
    "Kıtasal 1": 4, "Kıtasal 2": 5, "Kıtasal 3": 6,
    "Dünya Çapında 1": 7, "Dünya Çapında 2": 8, "Dünya Çapında 3": 9
  };

  function levelInfoOf(score) {
    var levels = data().LEVELS || [];
    var s = clamp(Math.round(score || 0), 0, 100);
    for (var i = levels.length - 1; i >= 0; i--) {
      if (s >= levels[i].min) return levels[i];
    }
    return levels[0] || { level: 1, min: 0, max: 12, name: "Çaylak Hoca", desc: "" };
  }

  function ensureAuthority() {
    var b = B();
    var mgr = b.getManager ? b.getManager() : null;
    if (!mgr) return { score: 35, level: 3, name: "Kırılgan Otorite", desc: "", boardSupport: 65, history: [] };
    if (!mgr.authority || typeof mgr.authority.score !== "number") {
      var licBonus = 0;
      var lic = String(mgr.license || "");
      if (lic.indexOf("Dünya") >= 0) licBonus = 30;
      else if (lic.indexOf("Kıtasal") >= 0) licBonus = 18;
      else licBonus = 6;
      var mot = (mgr.attrs && typeof mgr.attrs.motivation === "number") ? mgr.attrs.motivation : 8;
      var initScore = clamp(20 + licBonus + Math.round((mot - 8) * 1.4), 10, 78);
      var info = levelInfoOf(initScore);
      mgr.authority = {
        score: initScore,
        level: info.level,
        name: info.name,
        desc: info.desc,
        boardSupport: clamp(50 + info.level * 4, 35, 90),
        history: []
      };
    } else {
      var curInfo = levelInfoOf(mgr.authority.score);
      mgr.authority.level = curInfo.level;
      mgr.authority.name = curInfo.name;
      mgr.authority.desc = curInfo.desc;
      if (typeof mgr.authority.boardSupport !== "number") mgr.authority.boardSupport = clamp(50 + curInfo.level * 4, 35, 90);
      if (!Array.isArray(mgr.authority.history)) mgr.authority.history = [];
    }
    return mgr.authority;
  }

  function shiftAuthority(delta, reason) {
    var auth = ensureAuthority();
    var prevLv = auth.level;
    auth.score = clamp(Math.round(auth.score + delta), 0, 100);
    var info = levelInfoOf(auth.score);
    auth.level = info.level;
    auth.name = info.name;
    auth.desc = info.desc;
    if (reason) {
      auth.history.unshift({
        day: B().getDayOffset ? B().getDayOffset() : 0,
        delta: Math.round(delta),
        level: auth.level,
        reason: reason
      });
      if (auth.history.length > 25) auth.history.length = 25;
    }
    if (auth.level !== prevLv && B().showToast) {
      B().showToast(auth.level > prevLv
        ? "Otorite Seviyesi Yükseldi! Lv " + auth.level + "/8 — " + auth.name
        : "Otorite Seviyesi Düştü: Lv " + auth.level + "/8 — " + auth.name);
    }
    updateBoardSupport(B().getMyClub ? B().getMyClub() : null);
    refreshDashboardPill();
    return auth;
  }

  function persKeyOf(p) {
    var b = B();
    if (b.ctPersonalityOf && p) {
      try { return b.ctPersonalityOf(p).key || "bilge"; } catch (e) {}
    }
    return (p && p.personality) || "bilge";
  }

  function persNameOf(p) {
    var b = B();
    if (b.ctPersonalityOf && p) {
      try { return b.ctPersonalityOf(p).name || "Dengeli"; } catch (e) {}
    }
    return "Dengeli";
  }

  function ovrOf(p) {
    var b = B();
    if (b.calculateOVRL && p) return b.calculateOVRL(p);
    return (p && p.ovr) || 68;
  }

  function leadershipOf(p) {
    return (p && p.stats && p.stats.mental && typeof p.stats.mental.liderlik === "number")
      ? p.stats.mental.liderlik : 60;
  }

  /* ===== SOYUNMA ODASI GRUPLAŞMALARI (4 HİZİP) ===== */
  function computeCliques(team) {
    if (!team || !Array.isArray(team.players)) return [];
    var players = team.players.filter(Boolean);
    if (!players.length) return [];

    var auth = ensureAuthority();
    var baseSupport = clamp(42 + auth.level * 5, 35, 85);
    var prevMap = {};
    if (Array.isArray(team.cliques)) {
      team.cliques.forEach(function (c) { if (c && c.id) prevMap[c.id] = c; });
    }

    var sortedOvr = players.slice().sort(function (a, b) { return ovrOf(b) - ovrOf(a); });
    var starCutoff = sortedOvr[Math.min(5, Math.max(0, sortedOvr.length - 1))] ? ovrOf(sortedOvr[Math.min(5, Math.max(0, sortedOvr.length - 1))]) : 74;

    var kidemIds = [], yildizIds = [], gencIds = [], yabanciIds = [], rotIds = [];
    var byId = {};
    players.forEach(function (p) {
      byId[p.id] = p;
      var age = p.age || 25;
      var ldr = leadershipOf(p);
      var isCap = String(team.captainId) === String(p.id) || String(team.viceCaptainId) === String(p.id);
      if (isCap || age >= 28 || ldr >= 76) kidemIds.push(p.id);
      if (ovrOf(p) >= starCutoff) yildizIds.push(p.id);
      if (age <= 23) gencIds.push(p.id);
      if (B().isForeignPlayer && B().isForeignPlayer(p)) yabanciIds.push(p.id);
      if (ovrOf(p) < starCutoff && age > 23) rotIds.push(p.id);
    });

    if (!kidemIds.length && sortedOvr[0]) kidemIds.push(sortedOvr[0].id);
    if (!gencIds.length) {
      var youngest = players.slice().sort(function (a, b) { return (a.age || 25) - (b.age || 25); }).slice(0, 4);
      gencIds = youngest.map(function (p) { return p.id; });
    }

    var useForeign = yabanciIds.length >= 3;
    var fourthIds = useForeign ? yabanciIds : (rotIds.length ? rotIds : players.slice(-5).map(function (p) { return p.id; }));

    function pickLeader(ids) {
      var best = null, bs = -1;
      ids.forEach(function (id) {
        var p = byId[id];
        if (!p) return;
        var sc = leadershipOf(p) + ovrOf(p) * 0.4 + (String(team.captainId) === String(p.id) ? 25 : 0);
        if (sc > bs) { bs = sc; best = p.id; }
      });
      return best || (players[0] ? players[0].id : null);
    }

    var defs = [
      { id: "kidemliler", name: "Kıdemli Liderler", desc: "Kaptanlar, tecrübeliler ve soyunma odasının sözü geçen isimleri." },
      { id: "yildizlar", name: "Yıldız Çekirdek", desc: "Takımın en yüksek profilli ve maaş beklentisi güçlü oyuncuları." },
      { id: "gencler", name: "Genç ve Açlar", desc: "Forma şansı ve gelişim alanı arayan dinamik genç çekirdek." },
      useForeign
        ? { id: "yabancilar", name: "Yabancı Ekip", desc: "Yurt dışından gelen, saha içi uyum ve statüye duyarlı grup." }
        : { id: "rotasyon", name: "Rotasyon Ekibi", desc: "Süre bekleyen, kadro adaleti ve forma rekabetine hassas grup." }
    ];
    var idLists = [kidemIds, yildizIds, gencIds, fourthIds];

    team.cliques = defs.map(function (d, idx) {
      var old = prevMap[d.id];
      var mem = idLists[idx];
      return {
        id: d.id,
        name: d.name,
        desc: d.desc,
        members: mem,
        leaderId: pickLeader(mem),
        support: old ? clamp(old.support, 5, 100) : clamp(baseSupport + (idx === 2 ? 6 : 0), 20, 92),
        tension: old ? clamp(old.tension, 0, 100) : clamp(32 - auth.level * 2 + (idx === 1 ? 8 : 0), 6, 75)
      };
    });
    return team.cliques;
  }

  function playerCliqueOf(team, p) {
    var cliques = computeCliques(team);
    if (!p || !cliques.length) return cliques[0] || null;
    for (var i = 0; i < cliques.length; i++) {
      if (cliques[i].members.indexOf(p.id) >= 0) return cliques[i];
    }
    return cliques[0];
  }

  function shiftClique(team, cliqueId, dSupport, dTension) {
    var cliques = computeCliques(team);
    cliques.forEach(function (c) {
      if (!cliqueId || c.id === cliqueId) {
        c.support = clamp(Math.round(c.support + (dSupport || 0)), 5, 100);
        c.tension = clamp(Math.round(c.tension + (dTension || 0)), 0, 100);
      }
    });
    updateBoardSupport(team);
  }

  function playerById(team, id) {
    if (!team || !team.players) return null;
    for (var i = 0; i < team.players.length; i++) {
      if (String(team.players[i].id) === String(id)) return team.players[i];
    }
    return null;
  }

  /* ===== YÖNETİM DESTEĞİ & SIZINTI BASKISI ===== */
  function updateBoardSupport(team) {
    var auth = ensureAuthority();
    if (!team) return auth.boardSupport;
    var cliques = computeCliques(team);
    var avgSup = 60, minSup = 100;
    if (cliques.length) {
      var sum = 0;
      cliques.forEach(function (c) {
        sum += c.support;
        if (c.support < minSup) minSup = c.support;
      });
      avgSup = sum / cliques.length;
    }
    var target = clamp(Math.round(auth.score * 0.45 + avgSup * 0.55 - (minSup < 30 ? 12 : 0)), 10, 98);
    auth.boardSupport = Math.round(auth.boardSupport * 0.4 + target * 0.6);
    return auth.boardSupport;
  }

  /* ===== KAPTAN ARABULUCULUĞU ===== */
  function canMediate(team) {
    if (!team || !B().captainOf) return null;
    var cap = B().captainOf(team);
    if (!cap) return null;
    var ldr = leadershipOf(cap);
    var cl = playerCliqueOf(team, cap);
    if (ldr < 68 || (cl && cl.support < 42)) return null;
    return { captain: cap, clique: cl, leadership: ldr };
  }

  function applyMediation(team, targetPlayer, targetClique) {
    var med = canMediate(team);
    if (!med) return null;
    var auth = ensureAuthority();
    var cap = med.captain;
    shiftClique(team, targetClique ? targetClique.id : null, 8, -14);
    if (targetPlayer && typeof targetPlayer.morale === "number") {
      targetPlayer.morale = clamp(targetPlayer.morale + 5, 5, 100);
    }
    var aDelta = auth.level >= 5 ? 1 : 0;
    if (aDelta) shiftAuthority(aDelta, "Kaptan " + cap.name + " arabuluculuğu");
    return {
      replyText: "Kaptan " + cap.name + " araya girdi ve ortamı yatıştırdı: \"Hocamızın arkasındayız, bu meseleyi aramızda kapatalım.\"",
      authDelta: aDelta,
      supportDelta: 8,
      tensionDelta: -14,
      moraleDelta: 5,
      outcomeTag: "Kaptan Arabuluculuğu (" + cap.name + ")",
      persKey: persKeyOf(cap),
      persName: persNameOf(cap),
      cliqueName: targetClique ? targetClique.name : "Soyunma Odası"
    };
  }

  /* ===== YENİ TRANSFER ENTEGRASYONU & MENTORLUK ===== */
  function integrateNewSigning(team, player) {
    if (!team || !player) return null;
    var cliques = computeCliques(team);
    var kidem = cliques.find(function (c) { return c.id === "kidemliler"; });
    var mentor = (kidem && kidem.leaderId) ? playerById(team, kidem.leaderId) : (B().captainOf ? B().captainOf(team) : null);
    if (mentor && String(mentor.id) !== String(player.id)) {
      player._mentorId = mentor.id;
      player.morale = clamp((player.morale || 70) + 6, 5, 100);
      shiftClique(team, null, 3, -5);
      if (B().showToast) {
        B().showToast("Yeni transfer entegrasyonu: " + mentor.name + ", " + player.name + " için soyunma odası mentoru oldu.");
      }
      return { mentor: mentor, player: player };
    }
    return null;
  }

  /* ===== LİSANS & MOTİVASYON YETERSİZLİĞİNDE TAKTİK DİNLEMEME ===== */
  function checkLicenseMismatch(team) {
    var b = B();
    var mgr = b.getManager ? b.getManager() : null;
    if (!mgr || !team || !team.players || !team.players.length) return { mismatch: false, gap: 0 };
    var mgrTier = LICENSE_TIER[mgr.license] || 1;
    var sum = 0;
    team.players.forEach(function (p) { sum += ovrOf(p); });
    var avgOvr = sum / team.players.length;
    var reqTier = avgOvr >= 78 ? 7 : (avgOvr >= 74 ? 5 : (avgOvr >= 70 ? 3 : 1));
    var gap = reqTier - mgrTier;
    var mot = (mgr.attrs && typeof mgr.attrs.motivation === "number") ? mgr.attrs.motivation : 8;
    var auth = ensureAuthority();
    /* Çok çok alttaysak (gap >= 3) VE motivasyon yetersizse (< 11) */
    var mismatch = (gap >= 3 && mot < 11) || (gap >= 2 && mot < 7 && auth.level <= 3);
    return { mismatch: mismatch, gap: gap, mgrTier: mgrTier, reqTier: reqTier, mot: mot };
  }

  function maybeDisobeyTactics(sheet) {
    if (!sheet || !sheet.tactics) return { disobeyed: false };
    var team = B().getMyClub ? B().getMyClub() : null;
    var info = checkLicenseMismatch(team);
    if (!info.mismatch) return { disobeyed: false, info: info };
    var chance = clamp(0.38 + (info.gap - 3) * 0.12 + (11 - info.mot) * 0.03, 0.35, 0.72);
    if (Math.random() > chance) return { disobeyed: false, info: info };
    var keys = ["attack", "tempo", "pressing", "defLine", "width", "playmaking", "shootFromDist", "crossing", "aggression", "workRate", "offsideTrap", "timeWasting"];
    var copy = Object.assign({}, sheet.tactics);
    keys.forEach(function (k) {
      copy[k] = 15 + Math.floor(Math.random() * 76);
    });
    sheet.tactics = copy;
    return { disobeyed: true, info: info };
  }

  /* ===== ÖLÇÜLÜ GRUP İÇİ SATIŞ / AYRILIK TALEBİ ===== */
  /* Abartılmaz: çoğu zaman kimse ayrılmak istemez (%85+ sessiz); nadiren 1 oyuncu talep açar. */
  function maybeCliqueChainTransfer(team, departedPlayer) {
    if (!team || !departedPlayer || !Array.isArray(team.players)) return [];
    var auth = ensureAuthority();
    var cl = playerCliqueOf(team, departedPlayer);
    if (!cl) return [];
    var isLeader = String(cl.leaderId) === String(departedPlayer.id);
    var isCap = String(team.captainId) === String(departedPlayer.id);
    if (!isLeader && !isCap && auth.level >= 4) return [];
    var chance = (isLeader || isCap ? 0.16 : 0.08) + (auth.level <= 2 ? 0.07 : 0) + (cl.tension >= 55 ? 0.06 : 0);
    if (Math.random() > clamp(chance, 0.04, 0.25)) return [];

    var candidates = cl.members
      .map(function (id) { return playerById(team, id); })
      .filter(function (q) {
        return q && String(q.id) !== String(departedPlayer.id) && !q.tfListRequested && String(team.captainId) !== String(q.id);
      });
    if (!candidates.length) return [];
    var pick = candidates[Math.floor(Math.random() * candidates.length)];
    pick.tfListRequested = true;
    pick.morale = clamp((pick.morale || 65) - 8, 5, 100);
    if (B().showToast) {
      B().showToast("Grup tepkisi: " + pick.name + " (" + cl.name + "), ayrılığın ardından transfer listesine konmak istedi.");
    }
    return [pick];
  }

  /* ===== KİŞİLİK + 8 SEVİYE OTORİTE TEPKİ MOTORU ===== */
  var PERS_REACT = {
    kibirli: {
      otoriter_high: "Sert duruşunuzu saygıyla karşıladı: \"Tamam hocam, patron sizsiniz. Sahada cevabı vereceğim.\"",
      otoriter_low:  "Alaycı bir gülümsemeyle baktı: \"Bu seviyede bana emir tonuyla konuşmanız komik kaçıyor.\"",
      diplomatik:    "Egoları okşandı ama mesafeyi korudu: \"Mantıklı konuştunuz hocam, şimdilik kabul.\"",
      destekleyici:  "Kendini özel hissetti: \"Değerimi biliyor olmanız güzel, sahada farkı göreceksiniz.\"",
      taviz:         "Üstünlük kurduğunu hissetti: \"Sonunda dediğime geldiniz hocam.\""
    },
    atesli: {
      otoriter_high: "Geri adım attı ama gözleri parladı: \"İşte aradığımız sertlik bu! Tamamdır hocam.\"",
      otoriter_low:  "Sesini yükseltti: \"Bana bağırarak otorite kuramazsınız, soyunma odası arkanızda değil!\"",
      diplomatik:    "Öfkesi biraz dindi: \"Tamam, sakinleştim. Ama sahada aynı ateşi görmek isterim.\"",
      destekleyici:  "Enerjisi pozitife döndü: \"Bana güvendiğinizi bilmek ateşimi artırıyor!\"",
      taviz:         "Biraz yumuşadı ama saygısı azaldı: \"İyi, bu seferlik böyle olsun.\""
    },
    sadik: {
      otoriter_high: "Başını salladı: \"Kulüp ve sizin kararınız her şeyin üstünde hocam.\"",
      otoriter_low:  "Üzüntüyle konuştu: \"Ben bu armaya bağlıyım ama bu sertlik takımı gereksiz geriyor.\"",
      diplomatik:    "İçtenlikle destek verdi: \"Her zaman birlik ve beraberlikten yanayım, yanınızdayım.\"",
      destekleyici:  "Çok mutlu oldu: \"Bu kulüp için son damlama kadar savaşacağım hocam.\"",
      taviz:         "Şaşırdı: \"Hocam siz dik durun, biz arkanızda dururuz; tavize gerek yok.\""
    },
    paragoz: {
      otoriter_high: "Somurtarak kabul etti: \"Peki hocam, şimdilik sözünüz geçsin bakalım.\"",
      otoriter_low:  "Omuz silkti: \"Sert konuşmak maaş ödemiyor hocam, işin gerçeğine bakalım.\"",
      diplomatik:    "Hesapçı bir tavırla dinledi: \"Adil bir denge kurulursa sorun çıkarmam.\"",
      destekleyici:  "Fırsat kolladı: \"Güzel sözleriniz iyi ama bunu kontratta da görmek isterim.\"",
      taviz:         "Memnun oldu: \"İşte şimdi aynı dili konuşmaya başladık hocam.\""
    },
    primManyagi: {
      otoriter_high: "Geri çekildi: \"Tamam, sahada kazanıp primimizi alırız.\"",
      otoriter_low:  "Söylendi: \"Önce sahadaki emeğin karşılığı konuşulsun, sonra disiplin.\"",
      diplomatik:    "Başını salladı: \"Kazanınca herkes kazanacaksa benim için sorun yok.\"",
      destekleyici:  "Morallendi: \"Hedefe ulaşırsak ödülümüzü alacağımıza inanıyorum.\"",
      taviz:         "Gülümsedi: \"Bu esnekliğiniz motivasyonumu iki katına çıkardı.\""
    },
    formaAvcisi: {
      otoriter_high: "Hırslı bir ifadeyle: \"İdmanda formayı sökeceğim hocam, göreceksiniz.\"",
      otoriter_low:  "Tepkili: \"Oynatmadığınız sürece bu konuşmaların anlamı yok.\"",
      diplomatik:    "Planı benimsedi: \"Adil forma rekabeti varsa sabırla sıramı beklerim.\"",
      destekleyici:  "Çok motive oldu: \"Şans geldiğinde sizi mahcup etmeyeceğim!\"",
      taviz:         "Rahatladı: \"Süre alacaksam her şey yolunda demektir.\""
    },
    alcakgonullu: {
      otoriter_high: "Saygıyla dinledi: \"Nasıl uygun görürseniz hocam, çalışmaya devam.\"",
      otoriter_low:  "Çekinerek: \"Biraz fazla sert oldu ama yine de takımı bozmam.\"",
      diplomatik:    "Gülümsedi: \"Açıklamanız çok net ve yapıcıydı, teşekkür ederim.\"",
      destekleyici:  "Minnettar kaldı: \"Desteğiniz benim için çok değerli hocam.\"",
      taviz:         "Nazikçe: \"Estağfurullah hocam, takımın huzuru her şeyden önemli.\""
    },
    bilge: {
      otoriter_high: "Düşünceli şekilde onayladı: \"Net bir çizgi her zaman düzen getirir.\"",
      otoriter_low:  "Sakin ama eleştirel: \"Otorite sadece ses yükseltmekle değil, tutarlılıkla kurulur.\"",
      diplomatik:    "Tam destek verdi: \"Akılcı ve soğukkanlı yaklaşımınız grubu toparlayacaktır.\"",
      destekleyici:  "Memnun oldu: \"Oyunculara kulak vermeniz soyunma odasına güven verir.\"",
      taviz:         "Uyardı: \"Bugünlük kriz bitti ama yarın başka talepler gelebilir.\""
    },
    kariyerist: {
      otoriter_high: "Mesafeli saygı gösterdi: \"Profesyonelce yaklaşıyorum, işimi yaparım.\"",
      otoriter_low:  "Soğuk baktı: \"Kariyerim için en doğru ortam burası mı, düşünmeye başladım.\"",
      diplomatik:    "İkna oldu: \"Kulübün planı ve benim hedeflerim örtüşüyorsa sorun yok.\"",
      destekleyici:  "Olumlu karşıladı: \"Gelişimime önem vermeniz beni burada tutuyor.\"",
      taviz:         "Avantaj sağladı: \"Sözünüzü not ettim hocam.\""
    },
    kayitsiz: {
      otoriter_high: "Kısaca: \"Tamam hocam, anlaşıldı.\"",
      otoriter_low:  "Umursamazca: \"Siz nasıl diyorsanız öyle olsun.\"",
      diplomatik:    "Kafasını salladı: \"Sorun değil, devam ederiz.\"",
      destekleyici:  "Hafifçe gülümsedi: \"Teşekkürler hocam.\"",
      taviz:         "İsteksizce: \"Tamamdır.\""
    }
  };

  function evaluateReaction(player, clique, tone) {
    var auth = ensureAuthority();
    var lv = auth.level;
    var pk = persKeyOf(player);
    var pMap = PERS_REACT[pk] || PERS_REACT.bilge;

    var authDelta = 0, supportDelta = 0, tensionDelta = 0, moraleDelta = 0;
    var tag = "Dengeli";
    var reply = "";

    if (tone === "otoriter") {
      var hardPers = (pk === "kibirli" || pk === "atesli" || pk === "paragoz" || pk === "kariyerist");
      if (lv >= 5 || (!hardPers && lv >= 3)) {
        authDelta = lv >= 6 ? 4 : 3;
        supportDelta = hardPers ? 4 : 6;
        tensionDelta = -10;
        moraleDelta = hardPers ? 2 : 3;
        tag = "Otorite Kabul Edildi";
        reply = pMap.otoriter_high;
      } else {
        authDelta = -2;
        supportDelta = -9;
        tensionDelta = 12;
        moraleDelta = -6;
        tag = "Ters Tepti (Düşük Otorite)";
        reply = pMap.otoriter_low;
      }
    } else if (tone === "diplomatik") {
      authDelta = (pk === "bilge" || pk === "sadik" || pk === "alcakgonullu") ? 3 : 2;
      supportDelta = 7;
      tensionDelta = -9;
      moraleDelta = 4;
      tag = "Uzlaşı Sağlandı";
      reply = pMap.diplomatik;
    } else if (tone === "destekleyici") {
      var softWeak = (lv <= 2 && (pk === "kibirli" || pk === "atesli"));
      authDelta = softWeak ? -1 : 1;
      supportDelta = softWeak ? 2 : 9;
      tensionDelta = -7;
      moraleDelta = 7;
      tag = softWeak ? "Yumuşak Bulundu" : "Moral & Bağ Güçlendi";
      reply = pMap.destekleyici;
    } else {
      authDelta = (lv >= 6 ? -2 : -4);
      supportDelta = (pk === "sadik" || pk === "bilge") ? -3 : 6;
      tensionDelta = -6;
      moraleDelta = (pk === "paragoz" || pk === "primManyagi" || pk === "kibirli") ? 6 : 2;
      tag = "Taviz Verildi (Otorite Kaybı)";
      reply = pMap.taviz;
    }

    return {
      replyText: reply,
      authDelta: authDelta,
      supportDelta: supportDelta,
      tensionDelta: tensionDelta,
      moraleDelta: moraleDelta,
      outcomeTag: tag,
      persKey: pk,
      persName: persNameOf(player),
      cliqueName: clique ? clique.name : "Kadro"
    };
  }

  /* ===== KAPTANLIK, SERBEST BIRAKMA & SÖZLEŞME ENTEGRASYONLARI ===== */
  function evaluateCaptaincy(team, p, kind) {
    if (!team || !p) return { ok: true, risk: false };
    var auth = ensureAuthority();
    computeCliques(team);
    var pClique = playerCliqueOf(team, p);
    var ldr = leadershipOf(p);
    var pk = persKeyOf(p);
    var oldCap = kind === "cap" && B().captainOf ? B().captainOf(team) : null;
    var oldDifferent = oldCap && String(oldCap.id) !== String(p.id);

    var friction = 0;
    if (auth.level <= 3) friction += 2;
    else if (auth.level <= 5) friction += 1;
    if (ldr < 65) friction += 2;
    if ((p.age || 25) <= 22) friction += 1;
    if (oldDifferent && (persKeyOf(oldCap) === "kibirli" || persKeyOf(oldCap) === "atesli" || persKeyOf(oldCap) === "sadik")) {
      friction += 2;
    }

    if (friction >= 4) {
      shiftClique(team, pClique ? pClique.id : null, -4, 8);
      var challenger = oldDifferent ? oldCap : p;
      return {
        risk: true,
        level: auth.level,
        message: "Otorite Lv " + auth.level + "/8 — Soyunma odası kaptanlık kararını tartışıyor!",
        challenger: challenger,
        clique: playerCliqueOf(team, challenger)
      };
    } else if (auth.level >= 6 && ldr >= 75) {
      shiftAuthority(1, p.name + " kaptanlık ataması onay gördü");
      shiftClique(team, pClique ? pClique.id : null, 4, -4);
      return {
        risk: false,
        level: auth.level,
        message: "Otorite Lv " + auth.level + "/8 · " + (pClique ? pClique.name : "Kadro") + " kararı destekliyor."
      };
    }
    return {
      risk: false,
      level: auth.level,
      message: "Otorite Lv " + auth.level + "/8 · " + (pk === "sadik" || ldr >= 75 ? "Soyunma odasında olumlu karşılandı." : "Gruplar kararı izliyor.")
    };
  }

  function checkReleaseFriction(team, p) {
    if (!team || !p) return { risky: false };
    var auth = ensureAuthority();
    var cl = playerCliqueOf(team, p);
    var isLeader = cl && String(cl.leaderId) === String(p.id);
    var isCap = String(team.captainId) === String(p.id) || String(team.viceCaptainId) === String(p.id);
    var pk = persKeyOf(p);
    var riskScore = (8 - auth.level) + (isLeader ? 3 : 0) + (isCap ? 4 : 0) + ((pk === "sadik" || pk === "atesli" || pk === "kibirli") ? 2 : 0);
    var risky = riskScore >= 6;
    var sp = (cl && cl.leaderId && String(cl.leaderId) !== String(p.id))
      ? playerById(team, cl.leaderId)
      : ((team.players || []).find(function (q) { return q && String(q.id) !== String(p.id); }) || p);

    return {
      risky: risky,
      level: auth.level,
      cliqueName: cl ? cl.name : "Soyunma Odası",
      spokesperson: sp,
      message: risky
        ? "Otorite Lv " + auth.level + "/8: " + (cl ? cl.name : "Soyunma odası") + " bu fesih kararına tepki gösterebilir!"
        : "Otorite Lv " + auth.level + "/8: Kadro bu ayrılığı kabullenmeye hazır."
    };
  }

  function onAfterRelease(team, p, loaned) {
    if (loaned || !team || !p) return;
    var info = checkReleaseFriction(team, p);
    maybeCliqueChainTransfer(team, p);
    if (info.risky) {
      var cl = playerCliqueOf(team, p);
      shiftClique(team, cl ? cl.id : null, -6, 10);
      if (info.spokesperson) {
        setTimeout(function () {
          openOtoriteModal({
            cat: "serbest",
            player: info.spokesperson,
            subject: p.name + " serbest bırakıldı — grup tepkisi",
            steps: 1
          });
        }, 220);
      }
    }
  }

  function checkContractFriction(team, p) {
    if (!team || !p) return { demandBump: 1, patienceDelta: 0, note: "" };
    var auth = ensureAuthority();
    var cl = playerCliqueOf(team, p);
    var pk = persKeyOf(p);
    var hard = (pk === "paragoz" || pk === "kibirli" || pk === "atesli" || pk === "kariyerist");
    var support = cl ? cl.support : 60;

    var demandBump = 1;
    var patienceDelta = 0;
    var note = "";
    var triggerDialog = false;

    if (auth.level <= 3 && (hard || support < 50)) {
      demandBump = 1.09;
      patienceDelta = -16;
      note = "Otorite Lv " + auth.level + "/8 (" + (cl ? cl.name : "Kadro") + " gergin): Oyuncu masada ekstra direnç gösteriyor.";
      triggerDialog = !p.__otCtSeenDay || p.__otCtSeenDay !== (B().getDayOffset ? B().getDayOffset() : 0);
    } else if (auth.level <= 4 && hard) {
      demandBump = 1.05;
      patienceDelta = -8;
      note = "Otorite Lv " + auth.level + "/8 · " + persNameOf(p) + " kişilik nedeniyle sıkı pazarlık yapıyor.";
    } else if (auth.level >= 6) {
      demandBump = 0.96;
      patienceDelta = 12;
      note = "Otorite Lv " + auth.level + "/8: Yüksek saygınlık masada sabrı artırdı.";
    } else {
      note = "Otorite Lv " + auth.level + "/8 · " + (cl ? cl.name : "Dengeli") + " (Destek %" + support + ")";
    }

    return {
      demandBump: demandBump,
      patienceDelta: patienceDelta,
      note: note,
      triggerDialog: triggerDialog,
      clique: cl
    };
  }

  /* ===== BASIN TARZI SOYUNMA ODASI DİYALOG & OTORİTE EKRANI ===== */
  var modalState = null;

  function pickDialogue(cat, usedIds) {
    var list = data().DIALOGUES || [];
    var pool = cat ? list.filter(function (d) { return d.cat === cat; }) : list;
    if (!pool.length) pool = list;
    var fresh = pool.filter(function (d) { return usedIds.indexOf(d.id) < 0; });
    if (!fresh.length) fresh = pool;
    return fresh[Math.floor(Math.random() * fresh.length)];
  }

  function pickPlayerForCat(team, cat) {
    var players = (team && team.players) ? team.players.filter(Boolean) : [];
    if (!players.length) return null;
    if (cat === "kaptanlik") {
      return (B().captainOf && B().captainOf(team)) || players[0];
    }
    if (cat === "sure_forma") {
      var benchy = players.slice().sort(function (a, b) { return ovrOf(a) - ovrOf(b); });
      return benchy[Math.floor(Math.random() * Math.min(8, benchy.length))];
    }
    return players[Math.floor(Math.random() * players.length)];
  }

  function fillDialogueText(tmpl, player, team, g1, g2) {
    var auth = ensureAuthority();
    return String(tmpl || "")
      .split("{p}").join(player ? player.name : "Kadro temsilcisi")
      .split("{g1}").join(g1 || "Kıdemli Liderler")
      .split("{g2}").join(g2 || "Genç ve Açlar")
      .split("{lv}").join(String(auth.level))
      .split("{club}").join(team ? team.name : "Kulüp");
  }

  function renderCliquesHeader() {
    var b = B();
    var team = b.getMyClub ? b.getMyClub() : null;
    var auth = ensureAuthority();
    var boardSup = updateBoardSupport(team);
    var mis = checkLicenseMismatch(team);

    if ($("otLvNum")) $("otLvNum").textContent = "LV " + auth.level + " / 8";
    if ($("otLvName")) $("otLvName").textContent = auth.name;
    if ($("otLvFill")) $("otLvFill").style.width = auth.score + "%";
    if ($("otLvDesc")) {
      $("otLvDesc").textContent = "Yönetim Desteği: %" + boardSup + (mis.mismatch ? " · Lisans/Motivasyon Uyumsuz!" : " · " + auth.desc);
    }

    var host = $("otCliquesStrip");
    if (!host || !team) return;
    var cliques = computeCliques(team);
    host.innerHTML = cliques.map(function (c) {
      var ldr = playerById(team, c.leaderId);
      var col = c.support >= 65 ? "#2ee07f" : (c.support >= 45 ? "#f4b24a" : "#ff6b6b");
      return '<div class="ot-clique-chip" data-tip="' + c.desc + '">' +
        '<div class="ot-cc-top"><b>' + c.name + '</b><span style="color:' + col + '">%' + c.support + '</span></div>' +
        '<div class="ot-cc-sub">' + c.members.length + ' oyuncu · Sözcü: ' + (ldr ? ldr.name : "-") + '</div>' +
        '<div class="ot-cc-bar"><i style="width:' + c.support + '%;background:' + col + '"></i></div>' +
        '</div>';
    }).join("");
  }

  function openOtoriteModal(opts) {
    var b = B();
    var team = b.getMyClub ? b.getMyClub() : null;
    if (!team) return;
    opts = opts || {};
    var steps = Math.max(1, Math.min(3, opts.steps || (opts.cat ? 1 : 2)));
    var usedIds = [];
    var qas = [];
    var cats = ["gruplasma", "kaptanlik", "serbest", "sozlesme", "sure_forma", "disiplin_otorite", "genel_soyunma", "yonetim_baski", "mentorluk"];
    for (var i = 0; i < steps; i++) {
      var cat = opts.cat || cats[Math.floor(Math.random() * cats.length)];
      var dlg = pickDialogue(cat, usedIds);
      if (dlg) usedIds.push(dlg.id);
      var pl = (i === 0 && opts.player) ? opts.player : pickPlayerForCat(team, cat);
      var cl = playerCliqueOf(team, pl);
      qas.push({ dlg: dlg, player: pl, clique: cl, picked: -1, reaction: null });
    }
    modalState = {
      team: team,
      subject: opts.subject || "Soyunma Odası Nabzı",
      step: 0,
      qas: qas,
      onDone: opts.onDone || null
    };
    var m = $("otoriteModal");
    if (m) {
      m.classList.add("open");
      m.setAttribute("aria-hidden", "false");
    }
    renderOtoriteStep();
  }

  function openHalftimeTalk(onDone) {
    openOtoriteModal({
      cat: "devre_arasi",
      subject: "Devre Arası Soyunma Odası Konuşması",
      steps: 1,
      onDone: onDone
    });
  }

  function closeOtoriteModal() {
    var m = $("otoriteModal");
    if (m) {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    }
    var lastReaction = (modalState && modalState.qas && modalState.qas[0]) ? modalState.qas[0].reaction : null;
    var cb = modalState && modalState.onDone;
    modalState = null;
    refreshDashboardPill();
    if (typeof cb === "function") cb(lastReaction);
  }

  function renderOtoriteStep() {
    if (!modalState) return;
    renderCliquesHeader();
    var qa = modalState.qas[modalState.step];
    var dlg = qa.dlg;
    var pl = qa.player;
    var cl = qa.clique;
    var b = B();

    if ($("otSub")) $("otSub").textContent = (dlg ? dlg.catLabel : modalState.subject) + " · Kişilik: " + persNameOf(pl);
    if ($("otStepLbl")) $("otStepLbl").textContent = "DİYALOG " + (modalState.step + 1) + " / " + modalState.qas.length;
    if ($("otProgressFill")) {
      $("otProgressFill").style.width = Math.round(((modalState.step + (qa.picked >= 0 ? 1 : 0)) / modalState.qas.length) * 100) + "%";
    }

    var img = $("otPlayerImg");
    if (img && pl) {
      img.src = (b.localPlayerPhoto ? b.localPlayerPhoto(pl) : "") || "";
      img.onerror = function () { this.style.opacity = "0.25"; };
    }
    if ($("otPlayerName")) $("otPlayerName").textContent = pl ? pl.name : "Kadro Temsilcisi";
    if ($("otPlayerMeta")) {
      $("otPlayerMeta").textContent = (pl ? (pl.position || "-") + " · " + persNameOf(pl) : "") + (cl ? " · " + cl.name : "");
    }

    if ($("otQ")) {
      $("otQ").textContent = dlg
        ? fillDialogueText(dlg.soru, pl, modalState.team, dlg.g1, dlg.g2)
        : "Soyunma odası kararlarını bekliyor.";
    }

    var wrap = $("otAnswers");
    if (wrap && dlg) {
      wrap.innerHTML = "";
      var tonLabels = { otoriter: "OTORİTER", diplomatik: "DİPLOMATİK", destekleyici: "DESTEKLEYİCİ", taviz: "TAVİZKAR" };
      dlg.cevaplar.forEach(function (ans, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "basin-ans ot-ans" + (qa.picked === idx ? " picked" : "");
        if (qa.picked !== -1) btn.disabled = true;
        btn.innerHTML = '<span class="ot-ton-tag">' + (tonLabels[ans.ton] || ans.ton.toUpperCase()) + '</span><span class="ba-txt">' + ans.metin + '</span>';
        btn.addEventListener("click", function () { pickOtoriteAnswer(idx); });
        wrap.appendChild(btn);
      });

      var med = canMediate(modalState.team);
      if (med && (!pl || String(med.captain.id) !== String(pl.id))) {
        var mBtn = document.createElement("button");
        mBtn.type = "button";
        mBtn.className = "basin-ans ot-ans ot-mediate-btn" + (qa.picked === 99 ? " picked" : "");
        if (qa.picked !== -1) mBtn.disabled = true;
        mBtn.innerHTML = '<span class="ot-ton-tag med">ARABULUCU</span><span class="ba-txt">Kaptan ' + med.captain.name + '\'ı araya sok — soyunma odasını kaptan üzerinden yatıştır.</span>';
        mBtn.addEventListener("click", function () { pickMediationAnswer(); });
        wrap.appendChild(mBtn);
      }
    }

    var rep = $("otReply");
    var nextBtn = $("otNextBtn");
    if (qa.picked === -1) {
      if (rep) { rep.classList.remove("show"); rep.innerHTML = ""; }
      if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.textContent = (modalState.step + 1 >= modalState.qas.length) ? "OTURUMU KAPAT" : "SONRAKİ DİYALOG";
      }
    } else {
      var r = qa.reaction;
      if (rep && r) {
        rep.classList.add("show");
        var fmtD = function (n) { return (n >= 0 ? "+" : "") + n; };
        rep.innerHTML =
          '<div class="ot-rep-head"><b>' + r.outcomeTag + '</b><span>' + r.persName + ' · ' + r.cliqueName + '</span></div>' +
          '<p class="ot-rep-txt">' + r.replyText + '</p>' +
          '<div class="ot-rep-deltas">' +
            '<span class="' + (r.authDelta >= 0 ? "pos" : "neg") + '">Otorite ' + fmtD(r.authDelta) + '</span>' +
            '<span class="' + (r.supportDelta >= 0 ? "pos" : "neg") + '">Grup Desteği ' + fmtD(r.supportDelta) + '</span>' +
            '<span class="' + (r.moraleDelta >= 0 ? "pos" : "neg") + '">Moral ' + fmtD(r.moraleDelta) + '</span>' +
          '</div>';
      }
      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.textContent = (modalState.step + 1 >= modalState.qas.length) ? "TAMAMLA" : "SONRAKİ DİYALOG";
      }
    }
  }

  function pickMediationAnswer() {
    if (!modalState) return;
    var qa = modalState.qas[modalState.step];
    if (!qa || qa.picked !== -1) return;
    var r = applyMediation(modalState.team, qa.player, qa.clique);
    if (!r) return;
    qa.picked = 99;
    qa.reaction = r;
    renderOtoriteStep();
  }

  function pickOtoriteAnswer(idx) {
    if (!modalState) return;
    var qa = modalState.qas[modalState.step];
    if (!qa || qa.picked !== -1 || !qa.dlg) return;
    qa.picked = idx;
    var ans = qa.dlg.cevaplar[idx];
    var r = evaluateReaction(qa.player, qa.clique, ans.ton);
    qa.reaction = r;

    shiftAuthority(r.authDelta, (qa.player ? qa.player.name : "Kadro") + " (" + r.outcomeTag + ")");
    shiftClique(modalState.team, qa.clique ? qa.clique.id : null, r.supportDelta, r.tensionDelta);
    if (qa.player && typeof qa.player.morale === "number") {
      qa.player.morale = clamp(qa.player.morale + r.moraleDelta, 5, 100);
    }
    renderOtoriteStep();
  }

  function nextOtoriteStep() {
    if (!modalState) return;
    if (modalState.step + 1 < modalState.qas.length) {
      modalState.step++;
      renderOtoriteStep();
    } else {
      closeOtoriteModal();
    }
  }

  function refreshDashboardPill() {
    var pill = $("dashProfileAuth") || $("dashAuthPill");
    if (!pill) return;
    var auth = ensureAuthority();
    var team = B().getMyClub ? B().getMyClub() : null;
    var bSup = updateBoardSupport(team);
    pill.textContent = "Otorite Lv " + auth.level + "/8 · " + auth.name;
    pill.setAttribute("data-tip", "OTORİTE MOTORU\nSeviye " + auth.level + "/8 — " + auth.name + " (" + auth.score + "/100)\nYönetim Desteği: %" + bSup + "\nTıkla: Soyunma odası gruplaşmaları ve diyalog ekranını aç.");
  }

  function maybeDailyDialogue() {
    var b = B();
    var team = b.getMyClub ? b.getMyClub() : null;
    if (!team) return false;
    var auth = ensureAuthority();
    var cliques = computeCliques(team);
    var lowClique = cliques.some(function (c) { return c.support <= 32; });
    var tense = cliques.some(function (c) { return c.tension >= 48 || c.support <= 42; });
    var chance = lowClique ? 0.55 : (tense ? 0.35 : (auth.level <= 3 ? 0.24 : 0.14));
    if (Math.random() > chance) return false;
    var cat = lowClique ? "yonetim_baski" : (tense ? "gruplasma" : ["gruplasma", "sure_forma", "disiplin_otorite", "kaptanlik", "genel_soyunma"][Math.floor(Math.random() * 5)]);
    openOtoriteModal({ cat: cat, steps: tense ? 2 : 1 });
    return true;
  }

  function bindUI() {
    var btn = $("otNextBtn");
    if (btn && !btn.__otBound) {
      btn.__otBound = true;
      btn.addEventListener("click", nextOtoriteStep);
    }
    var closeBtn = $("otCloseBtn");
    if (closeBtn && !closeBtn.__otBound) {
      closeBtn.__otBound = true;
      closeBtn.addEventListener("click", closeOtoriteModal);
    }
    var pill = $("dashProfileAuth") || $("dashAuthPill");
    if (pill && !pill.__otBound) {
      pill.__otBound = true;
      pill.addEventListener("click", function (e) { if (e && e.stopPropagation) e.stopPropagation(); openOtoriteModal({ steps: 2 }); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindUI);
  } else {
    bindUI();
  }

  window.OTORITE = {
    ensureAuthority: ensureAuthority,
    getScore: function () { return ensureAuthority().score; },
    shiftAuthority: shiftAuthority,
    computeCliques: computeCliques,
    playerCliqueOf: playerCliqueOf,
    updateBoardSupport: updateBoardSupport,
    canMediate: canMediate,
    applyMediation: applyMediation,
    integrateNewSigning: integrateNewSigning,
    checkLicenseMismatch: checkLicenseMismatch,
    maybeDisobeyTactics: maybeDisobeyTactics,
    maybeCliqueChainTransfer: maybeCliqueChainTransfer,
    evaluateCaptaincy: evaluateCaptaincy,
    checkReleaseFriction: checkReleaseFriction,
    onAfterRelease: onAfterRelease,
    checkContractFriction: checkContractFriction,
    openModal: openOtoriteModal,
    openHalftimeTalk: openHalftimeTalk,
    closeModal: closeOtoriteModal,
    refreshDashboardPill: refreshDashboardPill,
    maybeDailyDialogue: maybeDailyDialogue,
    bindUI: bindUI
  };
})();
