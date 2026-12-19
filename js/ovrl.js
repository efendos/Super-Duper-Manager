function getPositionKey(p){
  var d=((p.position_detail||"")+"").toLowerCase();
  var m=((p.position||"")+"").toLowerCase();
  var f=((p.position_full||"")+"").toLowerCase();
  if(d.includes("kaleci")||m.includes("kaleci")||f.includes("kaleci")) return "GK";
  if(d.includes("stoper")) return "CB";
  if(d.includes("bek")) return "FB";
  if(d.includes("ön libero")||d.includes("on libero")) return "CDM";
  if(d.includes("kanat")) return "W";
  if(d.includes("santrafor")||d.includes("forvet")) return "ST";
  if(d.includes("on numara")||d.includes("ofansif")) return "CAM";
  if(m.includes("orta saha")) return d.includes("ön")||d.includes("on")?"CDM":"CM";
  if(m.includes("defans")) return d.includes("bek")?"FB":"CB";
  if(m.includes("forvet")||m.includes("hücum")||f.includes("forvet")) return d.includes("kanat")?"W":"ST";
  return "CM";
}

var POS_WEIGHTS = {
  CB: {
    pas:0.5,uzun_pas:0.8,ara_pas:0.15,sut:0.05,bitiricilik:0.05,
    kafa_vurusu:1.3,vole:0.05,dripling:0.05,top_kontrolu:0.8,ilk_dokunus:1.0,
    calim:0.05,ortalar:0.1,duran_top:0.3,korner:0.05,penalti:0.05,
    hiz:0.6,hizlanma:0.6,patlayici_guc:0.7,dayaniklilik:0.8,guc:1.3,
    ziplama:0.8,ceviklik:0.5,denge:0.9,reaksiyon:0.9,esneklik:0.3,
    koordinasyon:0.5,hava_topu_gucu:1.3,toparlanma:0.5,
    sprint_dayanikliligi:0.7,mucadele_gucu:1.2,hava_mucadelesi:1.2,vucut_kontrolu:0.7,
    top_kapma:3.4,markaj:3.4,
    pozisyon_alma:1.3,oyun_gorusu:0.5,karar_alma:0.9,konsantrasyon:1.0,
    sogukkanlilik:0.7,calisma_azmi:0.6,takim_oyunu:0.7,tutarlilik:1.0,
    saha_okuma:1.3,kararlilik:1.0,bos_alan_bulma:0.2,baski_yonetimi:0.6,
    caliskanlik:0.6,onsezi:0.9
  },
  FB: {
    pas:0.7,uzun_pas:0.5,ara_pas:0.4,sut:0.3,bitiricilik:0.2,
    kafa_vurusu:0.5,vole:0.15,dripling:0.5,top_kontrolu:0.6,ilk_dokunus:0.7,
    calim:0.4,ortalar:1.0,duran_top:0.4,korner:0.4,penalti:0.15,
    hiz:1.0,hizlanma:0.9,patlayici_guc:0.6,dayaniklilik:1.0,guc:0.6,
    ziplama:0.5,ceviklik:0.8,denge:0.6,reaksiyon:0.7,esneklik:0.5,
    koordinasyon:0.6,hava_topu_gucu:0.4,toparlanma:0.8,
    sprint_dayanikliligi:1.0,mucadele_gucu:0.7,hava_mucadelesi:0.4,vucut_kontrolu:0.7,
    top_kapma:1.0,markaj:1.0,
    pozisyon_alma:0.8,oyun_gorusu:0.6,karar_alma:0.8,konsantrasyon:0.7,
    sogukkanlilik:0.6,calisma_azmi:0.7,takim_oyunu:0.7,tutarlilik:0.6,
    saha_okuma:0.7,kararlilik:0.7,bos_alan_bulma:0.5,baski_yonetimi:0.6,
    caliskanlik:0.7,onsezi:0.7
  },
  CDM: {
    pas:0.9,uzun_pas:0.7,ara_pas:0.6,sut:0.2,bitiricilik:0.15,
    kafa_vurusu:0.6,vole:0.15,dripling:0.3,top_kontrolu:0.7,ilk_dokunus:0.8,
    calim:0.2,ortalar:0.3,duran_top:0.5,korner:0.2,penalti:0.15,
    hiz:0.6,hizlanma:0.6,patlayici_guc:0.6,dayaniklilik:0.9,guc:0.9,
    ziplama:0.6,ceviklik:0.5,denge:0.7,reaksiyon:0.7,esneklik:0.4,
    koordinasyon:0.5,hava_topu_gucu:0.6,toparlanma:0.5,
    sprint_dayanikliligi:1.0,mucadele_gucu:1.0,hava_mucadelesi:0.6,vucut_kontrolu:0.7,
    top_kapma:1.9,markaj:1.7,
    pozisyon_alma:1.0,oyun_gorusu:0.7,karar_alma:0.9,konsantrasyon:0.9,
    sogukkanlilik:0.8,calisma_azmi:0.7,takim_oyunu:0.8,tutarlilik:0.8,
    saha_okuma:1.0,kararlilik:0.8,bos_alan_bulma:0.4,baski_yonetimi:0.7,
    caliskanlik:0.7,onsezi:0.8
  },
  CM: {
    pas:1.0,uzun_pas:0.8,ara_pas:0.8,sut:0.5,bitiricilik:0.3,
    kafa_vurusu:0.4,vole:0.3,dripling:0.6,top_kontrolu:0.9,ilk_dokunus:1.0,
    calim:0.3,ortalar:0.5,duran_top:0.7,korner:0.5,penalti:0.2,
    hiz:0.6,hizlanma:0.6,patlayici_guc:0.6,dayaniklilik:0.8,guc:0.7,
    ziplama:0.4,ceviklik:0.5,denge:0.6,reaksiyon:0.7,esneklik:0.4,
    koordinasyon:0.6,hava_topu_gucu:0.4,toparlanma:0.6,
    sprint_dayanikliligi:0.9,mucadele_gucu:0.6,hava_mucadelesi:0.3,vucut_kontrolu:0.7,
    top_kapma:0.7,markaj:0.6,
    pozisyon_alma:0.9,oyun_gorusu:0.9,karar_alma:0.9,konsantrasyon:0.8,
    sogukkanlilik:0.9,calisma_azmi:0.7,takim_oyunu:0.8,tutarlilik:0.8,
    saha_okuma:0.9,kararlilik:0.8,bos_alan_bulma:0.8,baski_yonetimi:0.7,
    caliskanlik:0.7,onsezi:0.7
  },
  CAM: {
    pas:0.9,uzun_pas:0.6,ara_pas:0.8,sut:0.8,bitiricilik:0.7,
    kafa_vurusu:0.3,vole:0.5,dripling:0.8,top_kontrolu:0.9,ilk_dokunus:0.9,
    calim:0.7,ortalar:0.7,duran_top:0.6,korner:0.4,penalti:0.3,
    hiz:0.6,hizlanma:0.6,patlayici_guc:0.5,dayaniklilik:0.5,guc:0.4,
    ziplama:0.3,ceviklik:0.7,denge:0.5,reaksiyon:0.7,esneklik:0.5,
    koordinasyon:0.7,hava_topu_gucu:0.2,toparlanma:0.5,
    sprint_dayanikliligi:0.5,mucadele_gucu:0.3,hava_mucadelesi:0.15,vucut_kontrolu:0.8,
    top_kapma:0.3,markaj:0.25,
    pozisyon_alma:0.7,oyun_gorusu:1.0,karar_alma:0.9,konsantrasyon:0.7,
    sogukkanlilik:0.8,calisma_azmi:0.6,takim_oyunu:0.7,tutarlilik:0.7,
    saha_okuma:0.9,kararlilik:0.7,bos_alan_bulma:1.0,baski_yonetimi:0.7,
    caliskanlik:0.5,onsezi:0.6
  },
  W: {
    pas:0.6,uzun_pas:0.2,ara_pas:0.6,sut:1.2,bitiricilik:1.0,
    kafa_vurusu:0.15,vole:0.5,dripling:1.5,top_kontrolu:1.2,ilk_dokunus:1.2,
    calim:1.5,ortalar:1.2,duran_top:0.3,korner:0.2,penalti:0.2,
    hiz:1.5,hizlanma:1.5,patlayici_guc:0.6,dayaniklilik:0.5,guc:0.15,
    ziplama:0.15,ceviklik:1.2,denge:0.6,reaksiyon:0.8,esneklik:0.5,
    koordinasyon:0.8,hava_topu_gucu:0.1,toparlanma:0.6,
    sprint_dayanikliligi:0.9,mucadele_gucu:0.25,hava_mucadelesi:0.15,vucut_kontrolu:0.9,
    top_kapma:0.25,markaj:0.2,
    pozisyon_alma:0.5,oyun_gorusu:0.6,karar_alma:0.7,konsantrasyon:0.5,
    sogukkanlilik:0.6,calisma_azmi:0.5,takim_oyunu:0.5,tutarlilik:0.5,
    saha_okuma:0.6,kararlilik:0.4,bos_alan_bulma:1.2,baski_yonetimi:0.5,
    caliskanlik:0.5,onsezi:0.5
  },
  ST: {
    pas:0.4,uzun_pas:0.2,ara_pas:0.4,sut:1.0,bitiricilik:1.0,
    kafa_vurusu:0.9,vole:0.7,dripling:0.5,top_kontrolu:0.7,ilk_dokunus:1.0,
    calim:0.4,ortalar:0.2,duran_top:0.3,korner:0.15,penalti:0.5,
    hiz:0.8,hizlanma:0.8,patlayici_guc:0.7,dayaniklilik:0.4,guc:0.7,
    ziplama:0.6,ceviklik:0.7,denge:0.7,reaksiyon:0.9,esneklik:0.5,
    koordinasyon:0.6,hava_topu_gucu:0.7,toparlanma:0.5,
    sprint_dayanikliligi:0.6,mucadele_gucu:0.7,hava_mucadelesi:0.7,vucut_kontrolu:0.8,
    top_kapma:0.2,markaj:0.15,
    pozisyon_alma:0.8,oyun_gorusu:0.6,karar_alma:0.7,konsantrasyon:0.6,
    sogukkanlilik:0.7,calisma_azmi:0.5,takim_oyunu:0.4,tutarlilik:0.6,
    saha_okuma:0.6,kararlilik:0.6,bos_alan_bulma:0.9,baski_yonetimi:0.5,
    caliskanlik:0.5,onsezi:0.6
  }
};

function flattenStats(player){
  var out={};
  var src=player.stats||{};
  var groups=["teknik","mental","fiziksel"];
  for(var g=0;g<groups.length;g++){
    var obj=src[groups[g]];
    if(obj) for(var k in obj) out[k]=obj[k];
  }
  return out;
}

var CHAR_STATS={agresiflik:1,liderlik:1,cesaret:1};

function calculateOVRL(player){
  /* HIZ ÖNBELLEĞİ (kullanıcı: "gün ilerlemesini hızlandırmaya çalıştır"):
     Gün ilerleme adımlarında (AI transferleri, kiralama, teklif üretimi)
     calculateOVRL aynı oyuncu için YÜZLERCE kez aynı değere hesaplanıyor.
     Anahtar: devOvr varsa DEV değerinin kendisi (antrenman/yaşlanma günü
     değiştirir → önbellek kendiliğinden bozulur); devOvr yoksa "b" —
     bu oyuncuların statları sabittir (AI kadroları), değer hep aynıdır.
     p._ovrK/p._ovrM oyuncu nesnesinde yaşar; kaydet/yükle'de zararsızdır. */
  if(player&&typeof player.devOvr==="number"){
    if(player._ovrK===player.devOvr&&typeof player._ovrM==="number")return player._ovrM;
  }else if(player&&player._ovrK==="b"&&typeof player._ovrM==="number"){
    return player._ovrM;
  }
  var __val=__calcOvrlRaw(player);
  if(player){ player._ovrK=(typeof player.devOvr==="number")?player.devOvr:"b"; player._ovrM=__val; }
  return __val;
}

/* GK formülü — hem kendi mevkisi kaleci olanlar hem de saha oyuncusu kalecilik
   yaparken (Task 38 pozisyon OVR) aynı yerden hesaplanır. Eksik GK statları 50 sayılır:
   saha oyuncusu kalecilikte ~50-60 bandında zayıf bir değer alır (gerçekçi). */
function __gkOvrlRaw(player){
  var s=player.stats||{};
  var tk=s.teknik||{};
  var fz=s.fiziksel||{};
  var mn=s.mental||{};
  var vals=[
    tk.kurtaris||50,tk.refleks_kurtaris||50,tk.cizgi_kurtarisi||50,
    tk.top_tutma||50,tk.degaj_isabeti||50,tk.uzun_degaj||50,
    tk.yumruklama||50,tk.ortalar_hakimiyeti||50,tk.top_kapma||50,
    mn.pozisyon_alma||50,mn.karar_alma||50,mn.sogukkanlilik||50,mn.onsezi||50,
    fz.guc||50,fz.ziplama||50,fz.dayaniklilik||50,fz.koordinasyon||50,
    fz.reaksiyon||50,fz.denge||50,fz.hava_mucadelesi||50,
    tk.ilk_dokunus||50,tk.top_kontrolu||50,tk.oyun_kurma||50,tk.pas||50
  ];
  var sum=0;
  for(var i=0;i<vals.length;i++) sum+=vals[i];
  return Math.max(40,Math.min(99,Math.round(sum/vals.length)));
}

/* Ağırlıklı ortalama skoru (yuvarlamadan) — delta yöntemi için */
function __weightedAt(player,posKey){
  var flat=flattenStats(player);
  var keys=Object.keys(flat);
  if(keys.length===0) return null;
  var weights=POS_WEIGHTS[posKey]||POS_WEIGHTS.CM;
  var wSum=0;
  var wTotal=0;
  for(var i=0;i<keys.length;i++){
    var k=keys[i];
    if(CHAR_STATS[k]) continue;
    var w=weights[k]||0.3;
    wSum+=flat[k]*w;
    wTotal+=w;
  }
  if(wTotal===0) return null;
  return wSum/wTotal;
}

function __calcOvrlRaw(player){
  /* Antrenman gelişimi: arka plandaki float OVR (devOvr) varsa ekrana TABAN yuvarlanıp döner.
     Örn devOvr=65.667 → 65 görünür; arka planda 65.667 olarak kalır ve büyümeye devam eder. */
  if(player&&typeof player.devOvr==="number")return Math.floor(player.devOvr);
  var pos=getPositionKey(player);
  if(pos==="GK") return __gkOvrlRaw(player);

  var flat=flattenStats(player);
  var keys=Object.keys(flat);
  if(keys.length===0) return player.ovr||50;

  var weights=POS_WEIGHTS[pos]||POS_WEIGHTS.CM;
  var wSum=0;
  var wTotal=0;
  for(var i=0;i<keys.length;i++){
    var k=keys[i];
    if(CHAR_STATS[k]) continue;
    var w=weights[k]||0.3;
    wSum+=flat[k]*w;
    wTotal+=w;
  }
  if(wTotal===0) return player.ovr||50;
  return Math.max(40,Math.min(99,Math.round(wSum/wTotal)));
}

/* ============================================================
   GK GEÇİŞ FORMÜLLERİ (Task 42 — kullanıcı: "bir oyuncu kaleye veya kale
   başka mevkiye geçince rating düşmüyor düzelt"):

   KÖK NEDEN (gerçek veriyle ölçüldü — scripts/test_gk_gecis.js):
     · Kaleci saha mevkiinde: __weightedAt flattenStats ile çalışır — kalecinin
       YÜKSEK kaleci statları (kurtaris, refleks…) 0.3 varsayılan ağırlıkla
       SAYILIYOR, eksik saha statları (şut, bitiricilik, dripling…) ise HİÇ
       SAYILMIYORDU → Ederson 82 → CB 80 (sadece -2!).
     · Saha oyuncusu kalecilikte: eksik kaleci statları 50 (ORTALAMA) sayılıyordu
       → Salah 86 → GK 68 (sadece -18) — forvet kalede fena değermiş gibi.

   ÇÖZÜM — iki yönlü yeni formül:
     · __fieldGkOvrl (saha → kale): kaleci ağırlık profili; SAHA oyuncusunda
       eksik KALECİ statları 35 (zayıf) sayılır — kalede oynayamama cezası sert.
     · __weightedAtNoGk (kale → saha): yalnız POS_WEIGHTS[hedef] anahtarları;
       eksik stat 50 sayılır, kaleci statları HİÇ giremez (sahada değersiz).
     · KENDİ mevkisindeki kalecinin OVR'ı (__gkOvrlRaw) DEĞİŞMEDİ — kadro
       ekranındaki OVR ile çelişmez.
   ============================================================ */

/* Kaleciye ÖZGÜ statlar — saha mevkiilerinde ağırlıkları SIFIR */
var GK_ONLY_STATS = {
  kurtaris: 1, refleks_kurtaris: 1, cizgi_kurtarisi: 1, top_tutma: 1,
  degaj_isabeti: 1, uzun_degaj: 1, yumruklama: 1, ortalar_hakimiyeti: 1,
  duran_top_kurtarma: 1, penalti_kurtarma: 1
};

/* SAHA OYUNCUSU KALECİLİKTE — kaleci ağırlık profili (TAC_ROLE_STATS.GK tabanlı).
   Eksik kaleci statı 35 (zayıf) sayılır: forvet kalede ~45-55 bandına düşer.
   Eksik ortak stat (mental/fiziksel) 50 sayılır. */
var GK_TRANS_WEIGHTS = {
  kurtaris: 3, refleks_kurtaris: 3, top_tutma: 2.5, cizgi_kurtarisi: 2.5,
  degaj_isabeti: 1.5, uzun_degaj: 1, yumruklama: 1, ortalar_hakimiyeti: 1,
  pozisyon_alma: 2, karar_alma: 1.5, sogukkanlilik: 1.5, reaksiyon: 1.5,
  ziplama: 1, guc: 1, denge: 1, koordinasyon: 1, dayaniklilik: 0.8,
  pas: 0.6, ilk_dokunus: 0.5, top_kontrolu: 0.5, oyun_kurma: 0.5
};

function __fieldGkOvrl(player) {
  var flat = flattenStats(player);
  var sum = 0, tot = 0;
  for (var k in GK_TRANS_WEIGHTS) {
    if (!Object.prototype.hasOwnProperty.call(GK_TRANS_WEIGHTS, k)) continue;
    var w = GK_TRANS_WEIGHTS[k];
    var v = flat[k];
    if (typeof v !== "number") {
      /* Eksik stat: kaleciye ÖZGÜyse 35 (oynayamama cezası), ortaksa 50 */
      v = GK_ONLY_STATS[k] ? 35 : 50;
    }
    sum += v * w; tot += w;
  }
  return tot ? Math.max(40, Math.min(99, Math.round(sum / tot))) : 50;
}

/* KALECİ SAHA MEVKİSİNDE — yalnız hedef mevkiinin KENDİ ağırlık tablosu;
   kaleci statları hiç girmez, eksik saha statı 30 sayılır (kaleci saha
   tekniğini hiç çalışmamıştır → şut/bitiricilik/dripling/kafa ÇOK zayıf kabul).

   Task 48 — kullanıcı: "kaleciler başka mevkilerde çok iyi düzelt":
   eski formülde elite kaleci CB'de 73'e kadar çıkıyordu (Ederson 82→CB 73).
   Neden: kalecinin YÜKSEK mental/fiziksel statları (pozisyon_alma, saha_okuma,
   konsantrasyon, denge, hava_topu_gucu…) CB'nin ana ağırlıklarıyla aynı
   anahtarları paylaşıyor ve tam değeriyle sayıyordu. Artık:
     1) Eksik saha statı 30 sayılır (40 değildi),
     2) Kalecinin kaleye ÖZGÜ mental değeri saha mevkiinde KESİRLE sayılır:
        pozisyon_alma/saha_okuma/konsantrasyon kale pozisyonlamasıdır — saha
        mevkiinde %60'ına düşürülür,
     3) Formül sonunda KALECİ UZMANLIKSIZLIK CEZASI: sonuç × 0,80.
   Hedef bant: elite kaleci (82) CB'de ~55-60, kanat/forvette ~45-52.
   Gerçekçi: kale mevkisinde oynayamayan oyuncu sahada da oynayamaz. */
var GK_FIELD_MENTAL_SHARE = { pozisyon_alma: 1, saha_okuma: 1, konsantrasyon: 1, karar_alma: 1, defans_orgutleme: 1 };
var GK_FIELD_PENALTY = 0.80;
function __weightedAtNoGk(player, posKey) {
  var flat = flattenStats(player);
  var weights = POS_WEIGHTS[posKey] || POS_WEIGHTS.CM;
  var wSum = 0, wTotal = 0;
  for (var k in weights) {
    if (!Object.prototype.hasOwnProperty.call(weights, k)) continue;
    if (GK_ONLY_STATS[k]) continue;              /* kaleci statı sahada değersiz */
    if (CHAR_STATS[k]) continue;
    var v = flat[k];
    if (typeof v !== "number") v = 30;           /* eksik saha statı: çalışmamış teknik */
    /* Kaleye özgü mental statlar saha mevkiinde kısmi sayılır (Task 48) */
    if (GK_FIELD_MENTAL_SHARE[k] && typeof v === "number" && v > 50) {
      v = 50 + (v - 50) * 0.6;
    }
    wSum += v * weights[k]; wTotal += weights[k];
  }
  if (wTotal === 0) return null;
  return (wSum / wTotal) * GK_FIELD_PENALTY;
}

/* ============================================================
   POZİSYON OVR (Task 38 — kullanıcı: "her pozisyonda oyuncular farklı
   ratingde oynatın, ovrl.js'e göre pozisyon ovr'ı hesaplayarak"):
   Oyuncunun bir MEVKİDEKİ ratingi, genel OVR'ından farklıdır.
     - posKey: POS_WEIGHTS anahtarı (CB/FB/CDM/CM/CAM/W/ST) veya "GK"
     - KENDİ mevkisinde → calculateOVRL ile BİREBİR AYNI (delta 0) —
       böylece kadro ekranındaki OVR ile tahtadaki rozet çelişmez.
     - Başka saha mevkisi → doğal OVR + (hedef ağırlıklı skor − doğal
       ağırlıklı skor) × POS_OVR_DELTA_MULT. devOvr'lı (gelişen)
       oyuncularda da tutarlı.
     - Kalecilik hedefi → GK formülü (eksik kaleci statları 50 sayılır;
       saha oyuncusu kalecilikte düşük değer alır).
     - Kaleci saha mevkiinde → doğrudan hedef ağırlıklı hesap.
   Önbellek: player._posOvr={k:<devOvr|"b">, m:{CB:63,...}} — devOvr
   değişince (antrenman/yaşlanma) önbellek kendiliğinden bozulur.

   Task 39 — kullanıcı: "pozisyon ovr çok az etkiliyor, 4.3 kat daha
   fazla etkilesin": mevki değişiminin ratinge etkisi (delta yöntemi)
   4.3× güçlendirildi. Kendi mevkisinde hâlâ delta 0 (kadro ekranıyla
   çelişmez); GK geçişleri zaten büyük düşüş verdiğinden olduğu kaldı.

   Task 40 — kullanıcı: "stoperler beklerde biraz daha iyi oynayabilsin":
   4.3× stopper→bek geçişini aşırı cezalandırıyordu (gerçek veride ort.
   −16.3 puan). POS_SYNERGY yakınlık haritası bu geçişlerde delayı
   yumuşatır: CB>FB 0.45 → ort. düşüş −7.3 (−4..−11 bandı). Sinerji
   yalnız YABANCI mevkiye geçişte çalışır; kendi mevkisi hâlâ delta 0.

   Task 42 — kullanıcı: "bir oyuncu kaleye veya kale başka mevkiye
   geçince rating düşmüyor düzelt": GK geçişleri iki YENİ formüle bağlandı
   (__fieldGkOvrl / __weightedAtNoGk — dosyanın üstünde). Sahadan kaleye
   geçiş ~40-55 bandına, kaleciden sahaya 50-65 bandına düşer; kalecinin
   KENDİ OVR hesabı (__gkOvrlRaw) değişmedi.
   ============================================================ */
var POS_OVR_DELTA_MULT=4.3;
var POS_SYNERGY={"CB>FB":0.45};

/* ============================================================
   GERÇEK 2. MEVKİLER (kullanıcı: "bazı oyuncular gerçek 2.mevkilerinde
   oynayamıyor örn Orkun Kökçü ofansif orta saha gibi"):

   positions_playable.ranked içinde 2./3. sırada yazan mevkiler oyuncunun
   GERÇEKTEN oynayabildiği mevkilerdir. Eski hesap bunları "yabancı mevki"
   sayıp 4.3× delta + OVR-1 tavanı uyguluyordu; Orkun (CM>CAM) CAM'da
   neredeyse profesyonel olmayan bir rating alıyordu.

   Yeni kural:
     · rank 1 (doğal)      → tam OVR
     · rank 2/3/4 (gerçek) → OVR'den sadece 2/3/4 puan düşük, stat farkı
                              çok küçük bir düzeltme (oyuncu gerçekten oynar)
     · listede olmayan mevki → mesafeye göre 6..16 puan ceza + sıkı tavan
   ============================================================ */
var __POS_GROUP = {
  GK:"GK", CB:"CB", SW:"CB",
  LB:"FB", RB:"FB", LWB:"FB", RWB:"FB", WB:"FB",
  CDM:"CDM", DM:"CDM",
  CM:"CM", B2B:"CM",
  CAM:"CAM", AM:"CAM", SS:"CAM",
  LW:"W", RW:"W", LM:"W", RM:"W", W:"W", WF:"W",
  ST:"ST", CF:"ST"
};
var __POS_DIST = { GK:0, CB:1, FB:2, CDM:3, CM:4, CAM:5, W:6, ST:7 };

function __posGroup(code){
  return __POS_GROUP[String(code||"").toUpperCase()] || String(code||"").toUpperCase();
}
function __rankedPosRank(player,pos){
  var pp=player&&player.positions_playable;
  if(!pp) return 0;
  var target=__posGroup(pos);
  var primary=__posGroup(pp.primary_code);
  if(target===primary) return 1;
  var ranked=Array.isArray(pp.ranked)?pp.ranked:[];
  var best=0;
  for(var i=0;i<ranked.length;i++){
    var r=ranked[i];
    if(!r) continue;
    if(__posGroup(r.code)===target){
      var rank=typeof r.rank==="number"?r.rank:(i+1);
      if(rank>1&&(best===0||rank<best)) best=rank;
    }
  }
  return best;
}

function __posOvrRaw(player,pos){
  var natural=getPositionKey(player);
  if(__posGroup(pos)===__posGroup(natural)) return calculateOVRL(player); /* kendi mevkisi */
  if(pos==="GK") {
    /* Task 42: SAHA oyuncusu kalecilikte sert düşer (eksik kaleci statı 35) */
    return __fieldGkOvrl(player);
  }
  if(natural==="GK") {
    /* Task 42: kaleci saha mevkiinde — kaleci statları sayılmaz, eksik saha
       statı 30 sayılır (Task 48: 50 değildi) + uzmanlıksızlık cezası ×0,80 →
       Ederson 82 → CB ~55-58 (eski hatalı: 80, sonra 73) */
    var tgtGk=__weightedAtNoGk(player,pos);
    if(tgtGk==null) return calculateOVRL(player);
    return Math.min(calculateOVRL(player), Math.max(40,Math.min(99,Math.round(tgtGk))));
  }
  var base=calculateOVRL(player);
  var rank=__rankedPosRank(player,pos);

  /* GERÇEK 2./3. MEVKİ: oyuncu burada oynayabilir. Ağır ceza YOK. */
  if(rank>=2){
    var penalty=Math.min(6,rank);            /* rank2=-2, rank3=-3 ... */
    var delta=0;
    var tgt2=__weightedAt(player,pos);
    var nat2=__weightedAt(player,natural);
    if(tgt2!=null&&nat2!=null) delta=Math.max(-3,Math.min(2,(tgt2-nat2)*0.12));
    var sec=Math.round(base-penalty+delta);
    /* 2. mevki asla doğal OVR'ın üstüne çıkmaz, en fazla 1 puan altına iner */
    return Math.max(40,Math.min(99,Math.min(base-1,sec)));
  }

  /* LİSTEDE OLMAYAN MEVKİ: gerçekten yabancı. Mesafe arttıkça ceza artar. */
  var tgt=__weightedAt(player,pos);
  if(tgt==null) return base;
  var nat=__weightedAt(player,natural);
  if(nat==null) return Math.max(40,Math.min(99,Math.round(tgt)));
  var dist=Math.abs((__POS_DIST[__posGroup(pos)]!=null?__POS_DIST[__posGroup(pos)]:4)-
                    (__POS_DIST[__posGroup(natural)]!=null?__POS_DIST[__posGroup(natural)]:4));
  var syn=POS_SYNERGY[__posGroup(natural)+">"+__posGroup(pos)]||1; /* yakınlık yumuşatması */
  var foreignPenalty=6+dist*2.2;             /* CM→CB 12.6, CM→ST 12.6, CM→CAM 8.2 */
  var val=base+(tgt-nat)*3.0*syn-foreignPenalty;
  /* Yabancı mevkide oyuncu kendi doğal OVR'ından yüksek görünemez; ayrıca
     mesafeye göre en az 6 puan düşük kalır (orta saha her yerde iyi oynuyor
     şikâyeti: eski tavan yalnız OVR-1 idi). */
  var cap=Math.max(40,base-6-Math.floor(dist*1.3));
  return Math.min(cap, Math.max(40,Math.min(99,Math.round(val))));
}

function calculateOVRLAtPos(player,posKey){
  if(!player) return 50;
  var pos=((posKey||"")+"").toUpperCase();
  /* v2: yabancı mevkide doğal OVR tavanı eklendi — eski kayıtlardaki
     şişkin _posOvr önbelleği bu sürüm anahtarıyla kendiliğinden düşer. */
  var cur="v2|"+((typeof player.devOvr==="number")?player.devOvr:"b");
  var c=player._posOvr;
  if(c&&c.k===cur&&typeof c.m[pos]==="number") return c.m[pos];
  var val=__posOvrRaw(player,pos);
  if(!player._posOvr||player._posOvr.k!==cur) player._posOvr={k:cur,m:{}};
  player._posOvr.m[pos]=val;
  return val;
}

function calculateOVRLDetail(player){
  return {ovr:calculateOVRL(player),key:getPositionKey(player)};
}

/* ============================================================
   TAKTİK SİNERJİSİ (Task 41 — kullanıcı: "oyuncuların özelliğine göre
   taktik sinerjisi olsun, numaranın sağında bir daire içinde ne kadar
   uyumluysa o kadar dolu olsun"):

   Oyuncunun ŞU ANKİ yuvasına + taktik şablonuna UYUMU — 3 bileşen:
     1. MEVKİ UYUMU  (%40) — oyuncunun oynatılacağı mevki onun doğal
        mevkiine ne kadar yakın (positions_playable.ranked özelliğinden;
        listede yoksa pozisyon OVR düşüşünden — 4.3× + POS_SYNERGY dahil).
     2. ÖZELLİK UYUMU (%35) — o mevkının ANAHTAR özellikleri (TAC_ROLE_STATS)
        oyuncuda, KENDİ doğal rol profiline GÖRE ne kadar güçlü ("oyuncuların
        özelliğine göre" tam burası — kalite değil PROFİL UYUMU ölçülür).
     3. TAKTİK UYUMU (%25) — seçili şablonun OYUN STİLİ (SYNERGY_TPL_PROFILES;
        Tiki Taka pas ister, Uzun Top kafa/güç ister, Gegenpress dayanıklılık…)
        yine doğal role göre göreli.

   tacticalSynergy(player,posKey,tplKey) → {v,mevki,oz,tak} (0-100).
   Önbellek: player._syn = {k:devOvr|"b", m:{posKey+"|"+tplKey:...}} —
   devOvr değişince (antrenman/yaşlanma) kendiliğinden bozulur.
   ============================================================ */
var TAC_ROLE_STATS = {
  GK : { kurtaris:3, refleks_kurtaris:3, top_tutma:2.5, cizgi_kurtarisi:2.5, top_kapma:2, hava_mucadelesi:1.5, pozisyon_alma:2, karar_alma:1.5, degaj_isabeti:1.5, uzun_degaj:1 },
  CB : { pozisyon_alma:3, saha_okuma:3, kafa_vurusu:2.5, guc:2.5, top_kapma:2.5, markaj:2.5, hava_mucadelesi:2, konsantrasyon:2, karar_alma:1.5, denge:1.5, pas:1 },
  FB : { ortalar:3, hiz:3, dayaniklilik:2.5, sprint_dayanikliligi:2, pozisyon_alma:2, top_kapma:1.5, markaj:1.5, calim:1.5, dripling:1.5, takim_oyunu:1.5, caliskanlik:1.5, karar_alma:1.5, saha_okuma:1.5 },
  CDM: { pozisyon_alma:3, saha_okuma:2.5, pas:2.5, top_kapma:2.5, markaj:2.5, karar_alma:2, konsantrasyon:2, mucadele_gucu:1.5, onsezi:1.5, uzun_pas:1.5, guc:1.5, takim_oyunu:1.5 },
  CM : { pas:3, oyun_gorusu:2.5, ilk_dokunus:2, ara_pas:2, karar_alma:2, dayaniklilik:2, sprint_dayanikliligi:1.5, caliskanlik:1.5, onsezi:1.5, uzun_pas:1.5, sogukkanlilik:1.5, bos_alan_bulma:1.5 },
  CAM: { oyun_gorusu:3, bos_alan_bulma:2.5, ara_pas:2.5, pas:2, dripling:2, ilk_dokunus:2, vucut_kontrolu:1.5, onsezi:1.5, sut:1.5, karar_alma:1.5, caliskanlik:1 },
  W  : { hiz:3, hizlanma:3, calim:3, dripling:2.5, ortalar:2.5, bos_alan_bulma:2, ceviklik:2, vucut_kontrolu:1.5, sprint_dayanikliligi:1.5, sut:1.5 },
  ST : { bitiricilik:3, sut:2.5, bos_alan_bulma:2.5, ilk_dokunus:2, hiz:2, mucadele_gucu:1.5, hava_mucadelesi:1.5, vucut_kontrolu:1.5, kafa_vurusu:1.5, guc:1.5, vole:1.5 }
};

var SYNERGY_TPL_PROFILES = {
  tikitaka  : { pas:3, ilk_dokunus:2.5, top_kontrolu:2.5, oyun_gorusu:2, takim_oyunu:1.5, sogukkanlilik:1.5, dayaniklilik:1, vucut_kontrolu:1 },
  dtikitaka : { ara_pas:3, oyun_gorusu:2.5, pas:2, ilk_dokunus:1.5, hiz:1.5, bos_alan_bulma:1.5, dripling:1, sut:1, onsezi:1 },
  uzuntop   : { kafa_vurusu:3, guc:2.5, hava_topu_gucu:2.5, hava_mucadelesi:1.5, bitiricilik:2, uzun_pas:2, ziplama:1.5, ortalar:1.5, mucadele_gucu:1 },
  gegenpress: { dayaniklilik:3, calisma_azmi:3, caliskanlik:2, sprint_dayanikliligi:2, agresiflik:1.5, toparlanma:1.5, hiz:1.5, konsantrasyon:1.5, takim_oyunu:1 },
  kontra    : { hiz:3, hizlanma:2.5, bos_alan_bulma:2, calim:1.5, bitiricilik:1.5, karar_alma:1.5, dayaniklilik:1, sprint_dayanikliligi:1, pas:1 },
  otobus    : { pozisyon_alma:3, konsantrasyon:2.5, markaj:2, guc:2, saha_okuma:2, mucadele_gucu:1.5, sogukkanlilik:1.5, karar_alma:1.5, denge:1 }
};

function __synProfileAvg(player, profile){
  /* Ağırlıklı ORTALAMA STAT DEĞERİ (normalize edilmez — göreli karşılaştırma
     için ham ortalama; eksik stat 50 sayılır) */
  var flat = flattenStats(player);
  var sum = 0, tot = 0;
  for (var k in profile) {
    if (!Object.prototype.hasOwnProperty.call(profile, k)) continue;
    var v = flat[k];
    if (typeof v !== "number") v = 50;
    sum += v * profile[k]; tot += profile[k];
  }
  return tot ? sum / tot : 50;
}

function __synRelFit(ratio){
  /* GÖRELİ UYUM EĞRİSİ: oyuncunun o profildeki gücü / kendi doğal rolündeki
     gücü — r=1.0 (tam uyum) → 100 · r=0.70 (belirgin uyumsuz) → 0.
     "uyum" KALİTE DEĞİLDİR: 63 OVR'lık stoper stoperlikte tam daire alır;
     kalesine geçince neredeyse boşalır. (Task 41 testinden öğrenildi.) */
  return Math.max(0, Math.min(100, Math.round((ratio - 0.70) / 0.30 * 100)));
}

function __synMevki(player, posKey){
  var nat = getPositionKey(player);
  if (posKey === nat) return 100;                       /* doğal mevki */
  var rp = player.positions_playable && player.positions_playable.ranked;
  if (rp && rp.length) {
    for (var i = 0; i < rp.length && i < 4; i++) {
      if (((rp[i].code || "") + "").toUpperCase() === posKey) {
        return i === 0 ? 90 : (i === 1 ? 78 : 66);      /* alternatif mevki sırası */
      }
    }
  }
  var po = calculateOVRLAtPos(player, posKey);          /* listede yok: OVR düşüşünden */
  var no = calculateOVRL(player);
  var syn = POS_SYNERGY[nat + ">" + posKey] || 1;
  return Math.max(15, Math.min(85, Math.round(60 + (po - no) * 1.4 * syn)));
}

function asstSynergyBonusPct(){
  if (typeof window === "undefined") return 0;
  var f = window.__asstSynergyBonus;
  return typeof f === "function" ? Math.max(0, Math.min(10, f() || 0)) : 0;
}

function tacticalSynergy(player, posKey, tplKey){
  if (!player) return { v: 50, mevki: 50, oz: 50, tak: 50 };
  var asstPct = asstSynergyBonusPct();
  var cur = ((typeof player.devOvr === "number") ? player.devOvr : "b") + "|a" + asstPct;
  var key = posKey + "|" + tplKey;
  var c = player._syn;
  if (c && c.k === cur && c.m[key]) return c.m[key];
  var nat = getPositionKey(player);
  var mev = __synMevki(player, posKey);
  /* ÖZELLİK + TAKTİK bileşenleri GÖRELİ: kendi doğal rol profiliyle karşılaştır */
  var roleProf = TAC_ROLE_STATS[posKey] || TAC_ROLE_STATS.CM;
  var natProf  = TAC_ROLE_STATS[nat] || roleProf;
  var natAvg   = __synProfileAvg(player, natProf);
  var roleAvg  = __synProfileAvg(player, roleProf);
  var tplProf  = SYNERGY_TPL_PROFILES[tplKey] || SYNERGY_TPL_PROFILES.tikitaka;
  var tplAvg   = __synProfileAvg(player, tplProf);
  var oz  = (nat === posKey) ? 100 : __synRelFit(natAvg > 0 ? roleAvg / natAvg : 1);
  var tak = __synRelFit(natAvg > 0 ? tplAvg / natAvg : 1);
  var baseV = Math.max(5, Math.min(99, Math.round(mev * 0.4 + oz * 0.35 + tak * 0.25)));
  var v = asstPct > 0 ? Math.min(99, Math.round(baseV * (1 + asstPct * 0.01))) : baseV;
  var out = { v: v, mevki: mev, oz: oz, tak: tak };
  if (!player._syn || player._syn.k !== cur) player._syn = { k: cur, m: {} };
  player._syn.m[key] = out;
  return out;
}

function getOVRLFromJSON(player){
  return player.ovr||50;
}

/* GENÇLİK PUANI kancası: main.js menajerinin Gençlik attr'ını buraya bağlar.
   Node (test scriptleri) tarafında window yok → 0 döner, bonus devre dışı. */
function youthAttrPts(){
  if(typeof window==="undefined") return 0;
  var f=window.__youthAttrPts;
  return typeof f==="function"?(f()||0):0;
}

function getEffectivePotential(player){
  var pot=player.potential||50;
  var age=player.age||0;
  var ovr=calculateOVRL(player);
  /* YAŞ 30 VE ÜZERİYSE: potansiyel ratinge eşitlenir */
  if(age>=30) return ovr;
  /* POTANSİYEL RATINGDEN DÜŞÜKSE: yine ratinge eşitlenir */
  var eff=pot<ovr?ovr:pot;
  /* GİZLİ RATING (U21): menajerin her Gençlik puanı gizli tavanı +%0,5 yükseltir —
     genç oyuncu her puanla %0,5 daha iyi bir tavana ulaşabilir */
  if(age>0&&age<=21){
    var yb=youthAttrPts();
    if(yb>0) eff=Math.min(99,eff*(1+0.005*yb));
    return Math.round(eff);
  }
  return eff;
}

function getPotentialFromJSON(player){
  return getEffectivePotential(player);
}

if(typeof window!=="undefined"){
  window.calculateOVRL=calculateOVRL;
  window.calculateOVRLAtPos=calculateOVRLAtPos;
  window.calculateOVRLDetail=calculateOVRLDetail;
  window.getPositionKey=getPositionKey;
  window.flattenNew=flattenStats;
  window.getOVRLFromJSON=getOVRLFromJSON;
  window.getEffectivePotential=getEffectivePotential;
  window.getPotentialFromJSON=getPotentialFromJSON;
  window.POS_WEIGHTS=POS_WEIGHTS;
}
if(typeof window!=="undefined"){
  window.POS_OVR_DELTA_MULT=POS_OVR_DELTA_MULT;
  window.POS_SYNERGY=POS_SYNERGY;
  window.tacticalSynergy=tacticalSynergy;
  window.TAC_ROLE_STATS=TAC_ROLE_STATS;
  window.SYNERGY_TPL_PROFILES=SYNERGY_TPL_PROFILES;
  window.__fieldGkOvrl=__fieldGkOvrl;
  window.__weightedAtNoGk=__weightedAtNoGk;
}
if(typeof module!=="undefined") module.exports={calculateOVRL,calculateOVRLAtPos,calculateOVRLDetail,getPositionKey,flattenStats,getOVRLFromJSON,getEffectivePotential,getPotentialFromJSON,POS_WEIGHTS,CHAR_STATS,POS_OVR_DELTA_MULT,POS_SYNERGY,tacticalSynergy,TAC_ROLE_STATS,SYNERGY_TPL_PROFILES,__fieldGkOvrl,__weightedAtNoGk};
