/* ============================================================
   HABER SİSTEMİ 2.0 — "oyuna ruh katan" haber motoru
   (kullanıcı: "haber sistemini yenile, haberleri 5'e katla,
    uzunlukları arttır; galibiyet hasreti / mağlubiyet serisi
    bitişinde haber çıksın, altında gerekçe yazsın")
   · SERİ TAKİBİ: her takım için galibiyet hasreti (wl), mağlubiyet
     serisi (l), galibiyet serisi (w), yenilmezlik (ub) izlenir.
   · SERİ BİTİŞ HABERLERİ: hasret/seri bittiğinde uzun gövdeli makale
     çıkar — ALT SATIR (lead) hocanın "N maçlık galibiyet hasretini
     bitirdi" cümlesini taşır; sakatlık bağlamı (inj>=2) gövdeye girer.
   · RUH HABERLERİ (flavorTick): dedikodu, taraftar sesi, yönetim
     kararı, genç parlaması, sakat dönüşü, lig özeti, kadro rekabeti,
     röportaj, efsane yorumu, akademi — 10 tür × varyantlar.
   · Gövde: 3+ paragraf (\n\n ile ayrılır); detay ekranı paragraf basar.
   main.js bağlantısı: commitMatchResult → recordResult; gün adımı →
   flavorTick. Modül bağımsızdır; veriyi parametreden alır.
   ============================================================ */
window.HABER_SISTEMI = (function () {
  "use strict";
  var streaks = {}; /* takımAdı: {wl,l,w,ub,last,gap} */
  var recentTitles = []; /* tekrar haber dedupe (HABER 2.1) */

  function st(name) {
    if (!streaks[name]) streaks[name] = { wl: 0, l: 0, w: 0, ub: 0, last: null, gap: 0 };
    return streaks[name];
  }
  function letter(gf, ga) { return gf > ga ? "W" : gf < ga ? "L" : "D"; }
  function pick(arr, rnd) { return arr[Math.floor((rnd || Math.random)() * arr.length) % arr.length]; }

  function injCount(team) {
    var n = 0;
    ((team && team.players) || []).forEach(function (p) {
      if (p && p.injury && typeof p.injury.daysLeft === "number" && p.injury.daysLeft > 0) n++;
    });
    return n;
  }
  /* Gövdeye girer: "çok sakat oyuncumuz varken" bağlamı (kullanıcı isteği) */
  function injPhrase(team, side) {
    var n = injCount(team);
    if (n >= 5) return " Kadroda " + n + " oyuncunun sakatlığı sürerken alınan bu sonuç, ozonun moral hesabını tamamen değiştirdi.";
    if (n >= 2) return " " + (side === "home" ? "Ev sahibi" : "Deplasman ekibi") + " bu maça " + n + " sakat oyuncusuyla çıkarken, sağlık ekibi raporunu her maç güncelliyor; kadro derinliği sınavdan geçiyor.";
    return "";
  }

  function makeNews(source, title, lead, body) { return { source: source, title: title, lead: lead, body: body }; }

  /* ---------- SERİ GÜNCELLEME + SERİ HABERLERİ ----------
     HABER 2.1: AI takımları için eşikler yukarı çekildi (gürültü azaltıldı),
     takım başına 4 maçlık haber cooldown'u var; son sonuçlar lastResults'a
     yazılır ki flavor haberleri GERÇEK veriye bağlanabilsin. */
  var lastResults = {}; /* takımAdı: {gf,ga,letter,opp,home} */
  function recordResult(env) {
    var out = [];
    var m = env.m, score = env.score, tk = env.takimlar || env.tk || {};
    if (!m || !score) return out;
    var day = env.day || "";
    var myClub = env.myClub || null;
    var coachOf = env.coachOf || function () { return { name: "Teknik Direktör" }; };
    var sideName = function (code, teamObj) {
      return (tk[code] && tk[code].ad) || (teamObj && teamObj.name) || code || "Takım";
    };
    var homeName = sideName(m.ev, m.homeTeam), awayName = sideName(m.dep, m.awayTeam);
    var pairs = [
      { name: homeName, code: m.ev, gf: score[0], ga: score[1], team: (tk[m.ev] && tk[m.ev].t) || null, side: "home" },
      { name: awayName, code: m.dep, gf: score[1], ga: score[0], team: (tk[m.dep] && tk[m.dep].t) || null, side: "away" }
    ];
    pairs.forEach(function (pr) {
      var L = letter(pr.gf, pr.ga);
      var s = st(pr.name);
      if (s.gap > 0) s.gap--;
      var prevWl = s.wl, prevL = s.l, prevW = s.w, prevUb = s.ub;
      /* güncelle */
      if (L === "W") { s.w = prevW + 1; s.ub = prevUb + 1; s.wl = 0; s.l = 0; }
      else if (L === "D") { s.w = 0; s.ub = prevUb + 1; s.wl = prevWl + 1; s.l = 0; }
      else { s.w = 0; s.ub = 0; s.wl = prevWl + 1; s.l = prevL + 1; }
      s.last = L;
      lastResults[pr.name] = { gf: pr.gf, ga: pr.ga, letter: L, opp: (pr === pairs[0] ? awayName : homeName), home: pr.side === "home" };
      /* Yalnız anlamlı olaylar habere dönüşür: bizim kulübümüz düşük eşikte,
         AI takımları yüksek eşikte (HABER 2.1: gürültü düşürüldü) + cooldown. */
      var isMine = !!(myClub && (pr.team === myClub || (pr.team && myClub.name && pr.team.name === myClub.name) || pr.name === myClub.name));
      var coach = coachOf(pr.team || { name: pr.name });
      var coachName = (coach && (coach.name || coach)) || "Teknik direktör";
      var injTxt = injPhrase(pr.team || { name: pr.name, players: [] }, pr.side);
      var oppName = pr === pairs[0] ? awayName : homeName;
      var homeAwayTxt = pr.side === "home" ? "evinde konuk ettiği " + oppName + " karşısında" : "deplasmanda " + oppName + " karşısında";
      var canEmit = !(s.gap > 0);
      var before = out.length;

      /* GALİBİYET HASRETİ BİTTİ — alt satırda "hoca … N maçlık galibiyet
         hasretini bitirdi" (kullanıcı isteği). AI takımlarında eşik 5. */
      if (canEmit && L === "W" && prevWl >= 3 && (isMine || prevWl >= 5)) {
        out.push(makeNews("Spor Basını",
          pr.name + " galibiyet hasretine son verdi: " + pr.gf + "-" + pr.ga,
          coachName + " yönetimindeki " + pr.name + ", " + prevWl + " maçlık galibiyet hasretini bitirdi.",
          pr.name + ", " + homeAwayTxt + " " + pr.gf + "-" + pr.ga + " kazanarak " + prevWl + " maçlık galibiyet hasretine son verdi.\n\n" +
          coachName + " maç sonrasında bu sonucu dönüm noktası olarak okudu: \"Hasretin uzunluğu bizim için bir ders oldu; bugün sahada sabrın karşılığını aldık. Bunu bir başlangıç olarak görüyoruz.\"\n\n" +
          "Kampta hava belirgin biçimde değişti: soyunma odasında haftalar sonra yeniden gülüşler var. Teknik heyet bir sonraki haftayı \"seri başlangıcı\" olarak planlıyor; hedef üst üste ikinci galibiyet." + injTxt));
      }
      /* MAĞLUBİYET SERİSİ BİTTİ — sakatlık bağlamı özellikle burada (kullanıcı:
         "çok sakat oyuncumuz varken mağlubiyet serisi bitirince çıksın").
         Lead gerçekçi: beraberlikte "değerli bir puan", galibiyette "üç puan". */
      if (canEmit && L !== "L" && prevL >= 3 && (isMine || prevL >= 5)) {
        var puTxt = pr.gf === pr.ga ? "değerli bir puan" : "üç puan";
        out.push(makeNews("Spor Basını",
          pr.name + " kötü seriyi durdurdu: " + pr.gf + "-" + pr.ga,
          prevL + " maçlık mağlubiyet serisi sona erdi" + (injCount(pr.team) >= 2 ? " — sakatlık yağmurunda " + puTxt : "") + ".",
          pr.name + ", " + homeAwayTxt + " alınan " + (pr.gf === pr.ga ? "bir puanla" : pr.gf + "-" + pr.ga + " galibiyetle") + " " + prevL + " maçlık mağlubiyet serisini sona erdirdi.\n\n" +
          (injCount(pr.team) >= 2
            ? "Kulüp koridorunda konuşulan asıl başlık sakatlık trafiğiydi: kadroda " + injCount(pr.team) + " oyuncu forma giyemezken sahaya çıkan grup, eksiklere rağmen işini gösterdi. Sağlık ekibi hafta içi iki oyuncuyu daha programa alacak."
            : "Kampta değerlendirme sade: \"Seri bitti, ama biz sadece bitirmekle yetinmeyeceğiz\" mesajı teknik heyetten geldi.") + "\n\n" +
          coachName + " maç sonrası basın toplantısında ölçülüydü: \"Tablolar daima yalan söyler; önemli olan karakter. Bugün karakterimiz sahaya çıktı.\""));
      }
      /* GALİBİYET SERİSİ MİL TAŞI — AI eşiği 6 */
      if (canEmit && L === "W" && s.w >= 3 && (isMine || s.w >= 6)) {
        out.push(makeNews("Spor Basını",
          pr.name + " üst üste " + s.w + ". kez kazandı",
          s.w + " maçlık galibiyet serisi tribünde dillerde.",
          pr.name + ", " + homeAwayTxt + " aldığı " + pr.gf + "-" + pr.ga + " galibiyetle serisini " + s.w + " maça çıkardı.\n\n" +
          "Seri, kadronun yönetim biçimine de yansıyor: dakikalar paylaşılıyor, rotasyon riskleri hesaplı. Tribün en son bu kadar dillendirdiği tabloyu yeniden gördü.\n\n" +
          coachName + " temkinli: \"Seri güzel ama duracak bir yerde durmalı; biz mihenk taşlarında konuşalım.\""));
      }
      /* HASRET UZUYOR — my club >=5, AI >=7 (kullanıcı gürültü şikâyeti) */
      if (canEmit && L !== "W" && prevWl >= 5 && (isMine || prevWl >= 7)) {
        out.push(makeNews("Spor Basını",
          pr.name + " " + s.wl + ". maçta galibiyet arıyor",
          "Galibiyet hasreti " + s.wl + " maça uzandı — kampta çözüm arayışı sürüyor.",
          pr.name + " " + s.wl + " maçtır kazanamıyor; " + homeAwayTxt + " alınan sonuç seriyi daha da uzattı.\n\n" +
          "Teknik heyet çözüm arayışını iki eksende yürütüyor: taktiksel reset ve kadro içi motivasyon. " + (injCount(pr.team) >= 2 ? "Sakatlık trafiğinin bu arama çalışmasına gölge düşürdüğü kabul ediliyor; sağlık ekibi iade takvimini hızlandırdı." : "Kadrodan gelen sinyal olumlu: \"Bu tablo tersine döner.\"") + "\n\n" +
          coachName + " sabır çağrısı yaptı: \"Bu takım bu yolu aşar; biz de aşacağız.\""));
      }
      if (out.length > before) s.gap = 4; /* haber seline karşı takım başı cooldown */
    });
    return out;
  }

  /* __FLAVOR__ */

  return {
    recordResult: recordResult,
    flavorTick: flavorTick,
    streakOf: function (name) { var s = streaks[name]; return s ? { wl: s.wl, l: s.l, w: s.w, ub: s.ub, last: s.last } : { wl: 0, l: 0, w: 0, ub: 0, last: null }; },
    lastResultOf: function (name) { return lastResults[name] || null; },
    reset: function () { streaks = {}; lastResults = {}; recentTitles = []; }
  };
  /* ---------- RUH HABERLERİ (flavorTick) — 10 tür, HABER 2.1 ----------
     Gerçekçilik kuralları:
     · Dedikodu: oyuncu KENDİ kadromuzdan olmaz, alıcı takım oyuncunun
       kendi takımı olamaz, bedel oyuncunun seviyesine (ovr) göre bantlanır.
     · Kadro rekabeti: iki oyuncu AYNI mevkiden seçilir (kaleci-forvet
       düellosu saçmalığı yok).
     · Genç parlama: gerçekten "parlayacak" profilde (ovr<72).
     · Taraftar sesi / röportaj / efsane: GERÇEK seri + son maç sonucuna
       bağlanır; uydurma isimler yok.
     · Son 14 başlıkta dedupe — aynı haber üst üste düşmez.
     env: { takimlar, maclar, myClub, day, coachOf } */
  function flavorTick(env) {
    var out = [];
    var tk = (env && env.takimlar) || {};
    var allTeamsRef = (env && env.teams) || []; /* GERÇEK team objeleri (players burada) */
    var maclar = (env && env.maclar) || [];
    var myClub = (env && env.myClub) || null;
    var coachOf = (env && env.coachOf) || function () { return { name: "Teknik Direktör" }; };
    var r = Math.random;
    var codes = Object.keys(tk);
    if (!codes.length) return out;

    var teamPlayers = function (t) { return (t && t.players) || []; };
    var myTeamRef = myClub || null;
    var roll = r();
    if (roll > 0.62) return out;
    var second = r() < 0.22;
    var kinds = ["dedikodu", "fanSesi", "yonetim", "gencParlama", "sakatDonus", "ligOzeti", "kadroRekabeti", "roportaj", "efsane", "akademi"];
    var used = {};
    function pickKind() {
      var k = pick(kinds, r);
      if (used[k]) k = pick(kinds, r);
      used[k] = true;
      return k;
    }
    function allPlayersFromTeams() {
      var list = [];
      allTeamsRef.forEach(function (t) {
        if (!t || (myTeamRef && t === myTeamRef)) return; /* kendi kadromuz dedikodu malzemesi olmaz */
        teamPlayers(t).forEach(function (p) { if (p) list.push({ t: t, p: p }); });
      });
      return list;
    }
    var teamLabel = function (c) { return (tk[c] && tk[c].ad) || c; };
    var lrOf = function (name) { return lastResults[name] || null; };

    function emit(k) {
      if (k === "dedikodu") {
        var pl = allPlayersFromTeams().filter(function (x) { return x.p && (x.p.ovr || 60) >= 55; });
        if (!pl.length) return;
        var hit = pl[Math.floor(r() * pl.length)];
        var buyers = allTeamsRef.filter(function (bt) { return bt && bt !== hit.t && bt !== myTeamRef; }); /* alıcı da biz olmayalım — gerçek transfer sistemiyle çakışmasın */
        if (!buyers.length) return;
        var buyer = (buyers[Math.floor(r() * buyers.length)] || {}).name || "Takım";
        var ovr = hit.p.ovr || 60;
        var fee = ovr >= 80 ? (35 + Math.floor(r() * 30)) + "-" + (50 + Math.floor(r() * 35)) + " milyon €"
                : ovr >= 70 ? (10 + Math.floor(r() * 18)) + "-" + (18 + Math.floor(r() * 20)) + " milyon €"
                : ovr >= 60 ? (2 + Math.floor(r() * 7)) + "-" + (5 + Math.floor(r() * 8)) + " milyon €"
                : (0.5 + Math.floor(r() * 2)) + "-" + (2 + Math.floor(r() * 3)) + " milyon €";
        out.push(makeNews("Kulis Keşfi", "Kulis: " + buyer + " " + hit.p.name + " için devrede — ilk temas kuruldu",
          buyer + "'in " + fee + " seviyesinde bir paket hazırladığı konuşuluyor.",
          "Kulüp koridorlarında günün konusu " + hit.p.name + " (" + ovr + " seviye): " + buyer + "'in scout ekibinin son iki haftada üç kez tribünde olduğu, temasların maç öncesi izci ziyaretiyle somutlaştığı konuşuluyor.\n\n" +
          "İlk temas küçük bir detayla kuruldu: oyuncunun menajerinin Cuma günü şehirde görülmesi. Menajerden gelen tek cümle: \"Konuşulan her şeyi biliyoruz; şimdilik odak maç.\"\n\n" +
          buyer + " cephesinde 2 yıl + 1 yıllık bir sözleşme önerisi ve performans primleri içeren bir paket hazırlandığı iddia ediliyor; kulübün resmi bir açıklaması yok."));
      } else if (k === "fanSesi") {
        var sRef = myTeamRef ? streaks[myTeamRef.name] : null;
        var lr = myTeamRef ? lrOf(myTeamRef.name) : null;
        var wlNow = sRef ? sRef.wl : 1;
        var wNow = sRef ? sRef.w : 0;
        var fan;
        if (wNow >= 2) fan = ["\"Bu takım yolunda gidiyor; seri bize konu olmaya devam\"", "Tribünde hafta içi yeni pankart hazırlığı başladı."];
        else if (wlNow >= 3) fan = ["\"Hasret uzuyor ama tribün boş kalmayacak; biz buradayız\"", "Taraftar örgütleri maç öncesi destek etkinliği duyurdu."];
        else fan = ["\"Bu takım bizimle beraber iyi bir yerlere gider — sabırla\"", "Sosyal medyada dün gece yüzlerce paylaşımla desteklendi."];
        var lrTxt = lr ? ("Son maçta " + (lr.home ? "ev sahibi " : "") + lr.opp + " karşısında " + lr.gf + "-" + lr.ga + " alınmıştı" + (lr.letter === "W" ? " — moral yüksek." : lr.letter === "L" ? " — o gece tribün sessizdi." : " — bir puan her koşulda değerli.")) : "";
        out.push(makeNews("Taraftar Sesi", fan[0],
          wlNow >= 3 ? "Hasret " + wlNow + " maça uzanırken tribün düdükle değil alkışla cevap verdi." : "Tribün takıma arka çıkmaya devam ediyor.",
          "Taraftar platformlarında günün en çok okunan mesajı yukarıdaki cümleydi; altına gelen yorumlardan biri günün özetini kurdu: \"Bu takımın çaresi kadroda değil, başında ve önünde.\"\n\n" +
          (lrTxt ? lrTxt + "\n\n" : "") +
          "Taraftar örgütleri hafta boyu stadyum önünde imza günü planını koordinasyon masasına taşıdı; program Cuma akşamı açıklanacak."));
      } else if (k === "yonetim") {
        var y = pick([
          ["Yönetim hafta içi kamp kararı aldı — iki gün kapalı antrenman", "Teknik heyetin önerisiyle oyuncular tesiste kalacak."],
          ["Kulüp toparlanma odasını yeniledi — sağlık ekibi onayladı", "Yeni donanım hafta içi kullanıma girdi."],
          ["Kombine bilet kampanyası yeniden başladı — genç dilimi büyütüldü", "Öğrenci dilimine %30 indirim geldi."]
        ], r);
        out.push(makeNews("Kulüp Resmi", y[0], y[1],
          y[0] + ". Karar yönetim kurulu toplantısında alındı; açıklamada \"sezon hedefleri doğrultusunda planlı bir yatırım\" vurgusu öne çıktı.\n\n" +
          "Teknik heyet plana tam destek verdi: " + (myTeamRef ? coachOf(myTeamRef).name : "Teknik direktör") + ", \"Bu tür kararlara oyuncular da olumlu tepki veriyor; sahada karşılığını görürüz\" dedi.\n\n" +
          "Kulüp koridorunda konuşulan üçüncü başlık bütçe: yapılacak harcamanın transfer dönemi planına dokunmayacağı belirtiliyor."));
      } else if (k === "gencParlama") {
        var pl2 = allPlayersFromTeams().filter(function (x) { return x.p && (x.p.age || 26) <= 21 && (x.p.ovr || 60) < 72; });
        if (!pl2.length) return;
        var gp = pl2[Math.floor(r() * pl2.length)];
        out.push(makeNews("Gençlik Dalgası", gp.p.name + " antrenmanda ilgi çekti — teknik heyet not aldı",
          (gp.t.name || "") + "'ın " + (gp.p.age || 19) + " yaşındaki genç oyuncusu hafta içi çift oturumda parladı.",
          gp.p.name + ", hafta içi kapalı kapılar oynanan taktik oturumunda iki kez fark yarattı; izleyen izcilerden biri telefonu elinde notlar alırken görüldü.\n\n" +
          "Teknik heyetin değerlendirmesi kısa: \"Forma için antrenmanda konuşur; o konuştu.\" Genç oyuncunun hafta sonu kuponuna girme ihtimali arttı; dakika planı maç sabahı netleşecek.\n\n" +
          "Altyapı hocaları süreci sakin yönetiyor: \"Büyüme düz çizgi değil; inişler olacak, önemli olan yön.\""));
      } else if (k === "sakatDonus") {
        var pl3 = allPlayersFromTeams().filter(function (x) { return x.p && x.p.injury && x.p.injury.daysLeft > 0 && x.p.injury.daysLeft <= 12; });
        if (!pl3.length) return;
        var sd = pl3[Math.floor(r() * pl3.length)];
        out.push(makeNews("Sağlık Bülteni", sd.p.name + " takımla çalışmaya başladı — dönüş takvimi netleşiyor",
          "Sağlık ekibi hafta içi iki oturuma onay verdi.",
          sd.p.name + "'in sakatlık sürecinde kritik eşik geçildi: oyuncu bugün ilk kez takımla kısa bir oturumda çalıştı; ısınma sonrası bireysel pas ve şut çalışması yaptı.\n\n" +
          "Sağlık ekibinin haftalık raporunda \"ağrısız tam yük\" notu var; toplu antrenmana tam katılım için iki oturum daha planlanıyor. Teknik heyet dönüş maçını \"planlı dakika\" olarak kurguluyor.\n\n" +
          "Kampta moral yükselirken kadro planlamasının da nefes aldığı konuşuluyor: " + (sd.t.name || "") + " cephesinde ilk 11 hesabı maç günü sabahı açıklanacak."));
      } else if (k === "ligOzeti") {
        var played = maclar.filter(function (mm) { return mm && mm.skor && mm.skor.length === 2; }).slice(-5);
        if (!played.length) return; /* oynanmış maç yoksa bu tür atlanır */
        var lastM = played[played.length - 1];
        var upcoming = maclar.filter(function (mm) { return mm && !mm.skor; })[0];
        out.push(makeNews("Lig Arşivi", "Haftanın sonucu hatırda", "Ligde oynanan son maçlar mercek altında.",
          "Ligde son haftanın tablosu konuşuluyor; en çok konuşulan maç " + teamLabel(lastM.ev) + " - " + teamLabel(lastM.dep) + " düellosuydu: " + lastM.skor[0] + "-" + lastM.skor[1] + ".\n\n" +
          "Analiz köşelerinde ortak tespit: üst sıra ekipler puan kaybını rotasyonla yönetiyor; alt sıradaki ekiplerde ise ilk golü atan kazanıyor.\n\n" +
          "Bir sonraki haftanın takvimi de belli: en sert düello " + teamLabel(upcoming ? upcoming.ev : codes[0]) + " tarafında bekleniyor."));
      } else if (k === "kadroRekabeti") {
        var t = allTeamsRef[Math.floor(r() * allTeamsRef.length)];
        if (!t) return;
        var ps = teamPlayers(t).slice();
        if (ps.length < 8) return;
        var byPos = {};
        ps.forEach(function (p) {
          if (!p || !p.pos) return;
          var kk = String(p.pos).split(/[\s-]/)[0];
          (byPos[kk] = byPos[kk] || []).push(p);
        });
        var groups = Object.keys(byPos).filter(function (kk) { return byPos[kk].length >= 2; });
        if (!groups.length) return;
        var pos = groups[Math.floor(r() * groups.length)];
        var g2 = byPos[pos];
        var a1 = g2[Math.floor(r() * g2.length)];
        var a2 = g2[(Math.floor(r() * g2.length) + 1) % g2.length];
        if (a1 === a2 || !a1 || !a2) return;
        out.push(makeNews("Kadro İçi", pos + " mevkiinde düello: " + a1.name + " - " + a2.name,
          "Teknik heyet " + pos + " hattında iki ismi göz önünde bulunduruyor.",
          (t.name || "") + " kadrosunda " + pos + " mevkiinde rekabet kızıştı: " + a1.name + " ile " + a2.name + " arasındaki düello antrenmandaki iki oturumda da netleşmedi; ikisi de hak ettiği dakikayı oynadı.\n\n" +
          "Teknik heyetin kupon masasında konuşulan kriter üçlü: pres dayanımı, ikinci top kazancı ve geri dönüş hızı. İçeriden sızan tek cümle: \"Kupon değil, performans konuşur.\"\n\n" +
          "İki oyuncunun da sözleşme durumu sezona göre farklı; rekabetin sürmesi kulübün lehine okunuyor."));
      } else if (k === "roportaj") {
        var sRef2 = myTeamRef ? streaks[myTeamRef.name] : null;
        var lr2 = myTeamRef ? lrOf(myTeamRef.name) : null;
        var ct = myTeamRef ? coachOf(myTeamRef).name : "Teknik direktör";
        var rr;
        if (sRef2 && sRef2.w >= 2) rr = ["\"Bu takımın tavanı henüz görülmedi — ama biz ayaklarımızı yere basıyoruz\"", "Röportajın en çok alıntılanan cümlesi bu oldu."];
        else if (sRef2 && sRef2.wl >= 3) rr = ["\"Hata yapan kazanmayı öğrenir; biz öğreniyoruz\"", "Menajerin sözleri zor gün camiasına umut verdi."];
        else rr = ["\"Tribün bize enerji, biz tribüne umut\"", "Röportajın tamamı hafta sonu yayında."];
        var lr2Txt = lr2 ? ("Son sınav " + (lr2.home ? "evinde " : "deplasmanda ") + lr2.opp + " karşısında " + lr2.gf + "-" + lr2.ga + " idi; " + ct + " bu skoru tabloyla birlikte okudu.") : "";
        out.push(makeNews("Özel Röportaj", ct + ": " + rr[0], rr[1],
          ct + " hafta içi özel bir röportaj verirken sezon planını üç cümleyle özetledi: \"İlkelerimiz sabit, formumuz esnek, hedefimiz net.\"\n\n" +
          (lr2Txt ? lr2Txt + "\n\n" : "") +
          "Röportajın ilgi çeken bölümü kadro yönetimi: \"Dakika paylaşımında duygusallık yapmıyorum; antrenman verisi konuşuyor. Oyuncu bunu bildiği için sorumluluk alıyor.\"\n\n" +
          "Yaklaşan fikstüre ilişkin tek cümle: \"Her maç bir final değildir; ama her maç bir sınavdır.\""));
      } else if (k === "efsane") {
        var ef = pick([
          ["\"Bu kadroya sabır lazım; sabır gol getirdiği gibi puan da getirir\"", "Kulüp TV'de yayınlanan programda konuştu."],
          ["\"Tribün bizim on ikinci adamımızdı; onu unutmayın\"", "Efsane oyuncu gençlere seslendi."],
          ["\"Benim zamanımda da kötü haftalar olurdu; şerefli bir çaba fark yaratır\"", "Değerlendirmesi akşam bülteninde."]
        ], r);
        out.push(makeNews("Efsane Köşesi", "Kulüp efsanesi: " + ef[0], ef[1],
          "Kulüp efsanesi hafta içi yayımlanan özel programda kadroyu değerlendirdi: \"Gençlerimizin çalışma emeği gözümüze dokunuyor; şimdi sonuç gelirse her şey konuşulmaz hale gelir.\"\n\n" +
          "Programın nostalji bölümünde eski kupa geceleri hatırlandı; efsane oyuncu tribüne de mesaj verdi: \"Bizim dönemde tribün sahaya gol attırdı; siz de aynı gücü gösterin.\"\n\n" +
          "Program sonu kapanış cümlesi sosyal medyada günün en çok paylaşılan alıntısı oldu."));
      } else if (k === "akademi") {
        out.push(makeNews("Altyapı Notu", pick([
          "Altyapıda sezonun en iyi 11'i açıklandı — üç isim A takım kampına çağrıldı",
          "U-19 takımı hafta sonu golsüz beraberlik aldı — savunma övüldü",
          "Akademi antrenör kadrosu genişletildi — iki yeni isim katıldı"
        ], r), "Altyapı programında bu haftanın öne çıkan gelişmesi.",
          "Akademi cephesinde haftanın özeti: üç genç oyuncu A takım kampına çağrıldı; teknik heyet \"dakika planıyla büyütme\" yaklaşımını sürdürüyor.\n\n" +
          "Altyapı hocaları A takımla uyumu şöyle özetliyor: \"Gençler taktik dilini iki oturumda öğrendi; geri kalanı antrenmanda tesadüf değil plan.\"\n\n" +
          "Kulüp yönetimi altyapı yatırımını sezon sonu raporuna özel bir başlık olarak koyacak; ailelerle iletişim toplantısı cumartesi günü planlanıyor."));
      }
    }
    emit(pickKind());
    if (second) emit(pickKind());
    /* HABER 2.1 dedupe: son 14 başlıkta aynı haber tekrar düşmez */
    out = out.filter(function (it) {
      if (!it || !it.title || recentTitles.indexOf(it.title) >= 0) return false;
      recentTitles.unshift(it.title);
      if (recentTitles.length > 14) recentTitles.pop();
      return true;
    });
    return out;
  }

  /* HABER SİSTEMİ dışa açılan yüzey */
  return {
    recordResult: recordResult,
    flavorTick: flavorTick,
    streakOf: function (name) { var s = streaks[name]; return s ? { wl: s.wl, l: s.l, w: s.w, ub: s.ub, last: s.last } : { wl: 0, l: 0, w: 0, ub: 0, last: null }; },
    lastResultOf: function (name) { return lastResults[name] || null; },
    reset: function () { streaks = {}; lastResults = {}; recentTitles = []; }
  };
})();

