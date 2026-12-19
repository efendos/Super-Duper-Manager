/* ============================================================
   TAKTİK TAHTASI MODÜLÜ — kaynaklar/taktik-tahtasi/taktik-tahtasi.js  (v8)
   (Task 37: main.js'ten bağımsız modüle taşındı; ileride yeniden kullanım için
   js + html + css üçlüsü bu klasörde)

   main.js ile bağlantı: window.__tacBridge (oyun çekirdeği yardımcıları)
   Modül API'si:        window.TAKTIK_TAHTASI
   Yükleme sırası:      main.js → taktik-tahtasi.js  (index.html)

   İçerik:
   - İşaretleme enjeksiyonu (kaynaklar/taktik-tahtasi/taktik-tahtasi.html;
     file:// modunda aşağıdaki TAC_MARKUP_FALLBACK kopyası kullanılır)
   - 8 hazır diziliş + KULLANICI ÖZEL DİZİLİŞİ (çark butonu: oyuncuları
     haritada 11 farklı pozisyona sürükle — KAYDET ile "Özel Diziliş" oluşur)
   - 6 taktik şablonu; TOP BİZDEYKEN 11 hücum ayarı / TOP RAKİPTEYKEN
     11 SAVUNMA talimatı (farklı talimatlar — Task 40)
   - Kalıcı token DOM'u: diziliş/şablon geçişlerinde oyuncular YUMUŞAK kayar
   - Dolu yuvada mevki bölmesi gizlenir (off sınıfı)
   - Şablon ayar listesi scroll.js CustomScroll ile kayar (native çubuk yok)
   - Kendi sürükle bırak motorumuz (HTML5 draggable KULLANILMAZ —
     kullanıcı: "hazır sürükle bırakını kullanma, html'in kötü durur")

   v2 (Task 38):
   - POZİSYON OVR: token rozetleri artık yuvanın mevkisine göre hesaplanır
     (ovrl.js calculateOVRLAtPos — her pozisyonda farklı rating)
   - Dash önizlemesi yenilendi: sol diziliş · sağ şablon · altta ilk 3 ayar
   - Özel diziliş hücreleri sahaya oranlı boyutlandı (aralık düzeltmesi)

   v3 (Task 39):
   - İKİ TOP DURUMU: TOP BİZDEYKEN / TOP RAKİPTEYKEN — şablon panelinin sağ
     üstündeki butonlarla geçilir; her durumun KENDİ dizilişi, ilk 11'i,
     şablonu ve 11 iç ayarı vardır; geçişte her durum YERİNDE DURUR
     (kullanıcı: "ayrı dizilişler yapabilelim ... 2 durumda orada dursun")
   - Özel diziliş adı yerleşimden hesaplanır (örn. 2-5-3 — kullanıcı:
       "özel diziliş yerine nereye koyduysak ona göre dizilişe bakıp onu yazsın")
   - Düzenleme ızgarası 9×5 (tam orta kolon) ve girişte oyuncular EN YAKIN
     hücre merkezine hizalanır — oyuncu artık kutucukların arasında kalmaz
   - Dash önizlemesi: iki durum kartı + aktif durumun TÜM 11 ayarı

   v4 (Task 40):
   - HER İKİSİNDE butonu: top bizdeyken/rakipteyken yanında üçüncü buton —
     oyuncular İKİ DURUMUN ORTALAMA konumunda gösterilir (kullanıcı:
     "ortalama olarak nerde oldukları gözükecek sadece"); bu görünüm
     önizlemeye EKLENMEZ, sürükleme/düzenleme kapalıdır
   - ÖZEL DİZİLİŞ DÜZENLEMEDE OVR ARTIK ANLIK: oyuncu başka banda
     sürüklenince yuva türü yerleşimden yeniden hesaplanır, rozet hemen
     düşer/yükselir (kullanıcı: "ovr'lar anlık düşmüyor düzelt")
   - TOP RAKİPTEYKEN FARKLI TALİMATLAR: savunma evresine özgü 11 ayar
     (savunma hattı, blok genişliği, kontra azmi, faul sınırı, kaleci
     çıkışı, geri dönüş hızı, derinlik koruma, degaj…)
   - Şablon paneli daha BÜYÜK açılır; ayarlar geniş ekranda 2 kolon
   - Dash önizlemesi DAHA DOLU: durum kartlarında ORT OVR çipi + İKİ
     durumun ayarları yan yana (22 satır)

   v5 (Task 41):
   - TAKTİK SİNERJİSİ DAİRESİ: token'da numaranın SAĞINDA doluluk oranı
     oyuncunun o yuvaya/şablona uyumunu gösteren daire (ovrl.js
     tacticalSynergy: mevki %40 + özellik %35 + taktik %25); uyum arttıkça
     daire DOLAR (yeşil→limon→amber→kırmızı). Üzerine gelince (data-tip)
     bileşen kırılımı açılır. HER İKİSİNDE görünümde iki durumun ortalaması.
   - EĞİTİCİ İPUÇLARI: tahta butonlarında data-tip (ipucu modülü ile açılır).

   v6 (Task 42):
   - TIKLA → PROFİL: yedek/rezerv satırı VE sahadaki oyuncu tıklanınca
     oyuncunun profili açılır (kullanıcı: "yedekteki oyuncuların profiline
     giremiyoruz düzelt"); geri butonu dashboard'a döndürür. Köprü:
     __tacBridge.openPlayerFromBoard. HER İKİSİNDE ortalama görünümünde de çalışır.
   - İpucu metinleri güncellendi: "Sürükle: yer değiştir · Tıkla: profil açılır".

   v12 (Task 50):
   - IZGARA 5 → 7 SATIR: her kademe (Y satırı) adda AYRI sayı — kullanıcı:
     "her kademeyi ayrı bir - yap örn 4-2-3-1 yapılmıyor veya 4-1-2-1-2
     yapılmıyor". 6 saha bandı: FW 7.14 · W 21.43 · OOS 35.71 · OS 50 ·
     DOM 64.29 · DF 78.57 (+ GK 92.86).
   - YENİ HAZIR DİZİLİŞ: 4-1-2-1-2 (elmas). Ad algoritması v4: kademeli
     sayım + futbol birleştirme kuralları (kanat→OOS varsa OOS'a, yoksa forvete).
   - ESKİ KAYIT GÖÇÜ: 5 satırda kaydedilen özel dizilişler ilk girişte yeni
     satır merkezlerine taşınır (preset eşleşmesi bozulmaz).
   ============================================================ */
(function () {
  "use strict";

  var B = window.__tacBridge;
  if (!B) {
    if (window.console) console.warn("[taktik-tahtasi] __tacBridge yok — main.js önce yüklenmeli");
    return;
  }

  var $ = B.$;
  var showScreen = B.showScreen;
  var showToast = B.showToast;
  var calculateOVRL = B.calculateOVRL;
  var calculateOVRLAtPos = B.calculateOVRLAtPos;
  var tacticalSynergy = B.tacticalSynergy;
  var ctPosKind = B.ctPosKind;
  var playerPhotoImg = B.playerPhotoImg;
  var ovrShownVal = B.ovrShownVal;
  var ovrBadgeCls = B.ovrBadgeCls;
  var openPlayerFromBoard = B.openPlayerFromBoard;   /* Task 42: tahtadan profil */
  function selectedTeam() { return B.selectedTeam(); }

  /* ============================================================
     1) İŞARETLEME ENJEKSİYONU — html dosyası HTTP üzerinden çekilir;
        file:// veya hata durumunda aşağıdaki birebir kopya kullanılır.
     ============================================================ */
  var TAC_MARKUP_FALLBACK = [
    '<section id="tacticsScreen" class="screen setup-screen">',
    '  <header class="sub-header">',
    '    <button id="tacticsBack" class="back-btn" aria-label="Geri dön">',
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">',
    '        <line x1="19" y1="12" x2="5" y2="12"></line>',
    '        <polyline points="12 19 5 12 12 5"></polyline>',
    '      </svg>',
    '    </button>',
    '    <h2 class="sub-title">TAKTİK TAHTASI</h2>',
    '    <span id="tacHeadPill" class="tac-head-pill" hidden></span>',
    '    <button id="tacAutoXI" class="tac-auto-xi" type="button" data-tip="EN İYİ KADRO\nMevcut dizilişe göre en iyi 11\'i seçer. Diziliş ve taktik ayarları DEĞİŞMEZ.">EN İYİ KADRO</button>',
    '  </header>',
    '  <div class="tac-wrap">',
    '    <div class="tac-left">',
    '      <div id="tacPitch" class="tac-pitch">',
    '        <div class="tac-pitch-lines">',
    '          <span class="tpl-outer"></span>',
    '          <span class="tpl-mid"></span>',
    '          <span class="tpl-circle"></span>',
    '          <span class="tpl-box-top"></span>',
    '          <span class="tpl-box-bottom"></span>',
    '          <span class="tpl-goal-top"></span>',
    '          <span class="tpl-goal-bottom"></span>',
    '        </div>',
    '      </div>',
    '      <div class="tac-bar">',
    '        <button id="tacGearBtn" class="tac-gear" aria-label="Diziliş Düzenle" data-tip="DİZİLİŞ DÜZENLE\nSahadaki oyuncuları 9×7 hücrelere sürükle, KAYDET ile onayla — dizilişin adı yerleşimden çıkar (örn. 2-5-3).">',
    '          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
    '            <circle cx="12" cy="12" r="3"></circle>',
    '            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
    '          </svg>',
    '        </button>',
    '        <div id="tacFormChanger" class="tac-form-changer" data-tip="DİZİLİŞ SEÇ\n< ve > ile dizilişi değiştir — oyuncular yeni yerlerine yumuşakça kayar. Özel dizilişin de burada döner.">',
    '          <button id="tacFormPrev" class="tac-arrow" aria-label="Önceki diziliş">',
    '            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    '          </button>',
    '          <button id="tacFormBtn" class="tac-form-btn">4-3-3</button>',
    '          <button id="tacFormNext" class="tac-arrow" aria-label="Sonraki diziliş">',
    '            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    '          </button>',
    '        </div>',
    '        <div id="tacEditActions" class="tac-edit-actions" style="display:none">',
    '          <button id="tacEditSave" class="tac-edit-btn save">KAYDET</button>',
    '          <button id="tacEditCancel" class="tac-edit-btn cancel">İPTAL</button>',
    '        </div>',
    '        <button id="tacTemplateBtn" class="tac-tpl-btn" data-tip="TAKTİK ŞABLONU\n8 oyun stili × 11 ayar; TOP BİZDEYKEN\'de hücum ayarları, TOP RAKİPTEYKEN\'de savunma talimatları ayrı saklanır.">TIKI TAKA',
    '          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    '        </button>',
    '      </div>',
    '      <div id="tacTplPanel" class="tac-tpl-panel">',
    '        <div class="tac-tpl-head">',
    '          <span class="tac-tpl-title">TAKTİK ŞABLONU</span>',
    '          <div class="tac-pos-toggle" role="group" aria-label="Top durumu">',
    '            <span id="tacAuthBadge" class="tac-auth-badge" data-tip="OTORİTE SEVİYESİ\\nKaptanlık kararlarında soyunma odası otoriteni gösterir.">Otorite Lv 3/8</span>',
'            <button type="button" id="tacCapBtn" class="tac-armband-btn cap" aria-label="Kaptan seç" data-tip="KAPTAN SEÇ\nSarı pazu bandını takmak istediğin oyuncuya dokun."><span class="tac-armband-icon">K</span><span class="tac-armband-txt">KAPTAN</span></button>',
    '            <button type="button" id="tacViceBtn" class="tac-armband-btn vice" aria-label="2. kaptan seç" data-tip="2. KAPTAN SEÇ\nMavi pazu bandını takmak istediğin oyuncuya dokun."><span class="tac-armband-icon">2</span><span class="tac-armband-txt">2. KAPTAN</span></button>',
    '            <button type="button" id="tacPosBizde" class="tac-pos-btn bizde on" data-tip="TOP BİZDEYKEN\nDiziliş ve ilk 11 iki fazda ortaktır; burada yalnız hücum talimatları ayrı saklanır.">TOP BİZDEYKEN</button>',
    '            <button type="button" id="tacPosRakip" class="tac-pos-btn rakip" data-tip="TOP RAKİPTEYKEN\nDiziliş ve ilk 11 ortaktır; burada yalnız savunma talimatları ayrı saklanır.">TOP RAKİPTEYKEN</button>',
    '            <button type="button" id="tacPosIki" class="tac-pos-btn iki" data-tip="HER İKİSİNDE\nİki durumun ortalaması gösterilir — salt görüntüleme; düzenlemek için bir durum seç.">HER İKİSİNDE</button>',
    '          </div>',
    '        </div>',
    '        <div id="tacMentalityBar" class="tac-ment-bar" role="group" aria-label="Ofansiflik Düzeyi"></div>',
    '        <div id="tacTplList" class="tac-tpl-list"></div>',
    '        <div id="tacSettingsScroll" class="scroll-view tac-settings-scroll">',
    '          <div id="tacSettings" class="scroll-content tac-settings"></div>',
    '          <div class="scrollbar"><div id="tacSettingsThumb" class="scrollbar-thumb"></div></div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '    <div class="tac-right">',
    '      <div class="tac-bench-head" data-tip="YEDEKLER\nİlk 10 yedek; gerisi REZERVLER\'de.">',
    '        <span>YEDEKLER</span>',
    '        <span id="tacBenchCount" class="tac-bench-count"></span>',
    '      </div>',
    '      <div id="tacBenchScroll" class="scroll-view tac-bench-scroll">',
    '        <div class="scroll-content tac-bench-content">',
    '          <div id="tacBenchList" class="tac-bench-list"></div>',
    '          <div id="tacReserveHead" class="tac-res-head" style="display:none">REZERVLER</div>',
    '          <div id="tacReserveList" class="tac-reserve-list"></div>',
    '        </div>',
    '        <div class="scrollbar"><div id="tacBenchThumb" class="scrollbar-thumb"></div></div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</section>'
  ].join("\n");

  var tacMarkupReady = false;
  var tacPendingOpen = false;

  function tacInjectMarkup(done) {
    var host = (window.UI && window.UI.canvas ? window.UI.canvas() : document.body);
    if (!host) { setTimeout(function () { tacInjectMarkup(done); }, 20); return; }
    if (window.location.protocol === "file:") {
      host.insertAdjacentHTML("beforeend", TAC_MARKUP_FALLBACK);
      done();
      return;
    }
    fetch("kaynaklar/taktik-tahtasi/taktik-tahtasi.html?v=9")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (html) {
        var i = html.indexOf("<section");
        if (i > 0) html = html.slice(i); /* başdaki yorumları at */
        host.insertAdjacentHTML("beforeend", html);
        done();
      })
      .catch(function () {
        host.insertAdjacentHTML("beforeend", TAC_MARKUP_FALLBACK);
        done();
      });
  }

  /* ============================================================
     2) DİZİLİŞLER — her yuva = {k: mevki türü (ctPosKind ile aynı), x/y: % konum}
     Task 49 — TÜM KOORDİNATLAR 9×5 DÜZENLEME IZGARASINA HİZALI:
       x hücre merkezleri = (c+0.5)·100/9 → 5.56, 16.67, 27.78, 38.89, 50,
       61.11, 72.22, 83.33, 94.44 · y satırları = 10, 30, 50, 70, 90.
     Böylece düzenleme moduna girince oyuncular HİÇ KAYMAZ (kullanıcı:
     "özel dizilişe basınca sadece yerleri değişiyor oyuncuların") ve
     kaydedilen özel diziliş hazır dizilişle birebir eşleşebilir.
     ============================================================ */
  /* ============================================================
     Task 50 — IZGARA ve SATIR MERKEZLERİ (TAC_FORMATIONS'tan ÖNCE olmalı):
     9 kolon × 7 satır. 7 satır = 6 saha kademesi + kaleci bandı; kullanıcı
     "her kademeyi ayrı bir -" istedi (4-2-3-1, 4-1-2-1-2 yapılabilsin) —
     her satır diziliş adında AYRI bir sayıdır.
     Satır merkezleri: 7.14=ST · 21.43=Kanat · 35.71=OOS · 50=OS · 64.29=DOM ·
     78.57=DF · 92.86=GK.
     ============================================================ */
  var TAC_GRID_COLS = 9;
  var TAC_GRID_ROWS = 7;
  var TAC_GK_COL = (TAC_GRID_COLS - 1) / 2;   /* orta kolon 4 (x=50) */
  function tacRowY(r) { return Math.round((r + 0.5) * 100 / TAC_GRID_ROWS * 100) / 100; }
  var TAC_FW_Y = tacRowY(0);            /* 7.14  — forvet hattı */
  var TAC_W_Y  = tacRowY(1);            /* 21.43 — kanat hattı */
  var TAC_AM_Y = tacRowY(2);            /* 35.71 — ofansif orta saha */
  var TAC_CM_Y = tacRowY(3);            /* 50    — orta saha */
  var TAC_DM_Y = tacRowY(4);            /* 64.29 — defansif orta saha */
  var TAC_DF_Y = tacRowY(5);            /* 78.57 — defans hattı */
  var TAC_GK_Y = tacRowY(6);            /* 92.86 — kaleci bandı */

  /* ESKİ SATIR MERKEZLERİ (Task 50 GÖÇÜ): Task 49 öncesi ızgara 5 satırdı
     (10/30/50/70/90). Eski kayıtlı özel dizilişler bu değerleri taşır —
     tacEnsureCustomName ilk girişte YENİ satır merkezlerine taşır. */
  var TAC_OLD_ROWS = [10, 30, 50, 70, 90];
  var TAC_ROW_MAP = { 10: TAC_FW_Y, 30: TAC_AM_Y, 50: TAC_CM_Y, 70: TAC_DF_Y, 90: TAC_GK_Y };

  /* Task 50 — PRESET'LER 7 SATIRA TAŞINDI (eski y: 10→FW · 30→OOS · 50→OS ·
     70→DF · 90→GK). Yerleşimler eski görsel silüeti korur; kanatlar eski y=30
     hattının yeni karşılığı OOS satırına (35.71) konur — böylece eski kayıtlı
     özel dizilişler göçten sonra hazır dizilişle BİREBİR eşleşmeye devam eder.
     YENİ: "4-1-2-1-2" (elmas) — kullanıcı: "4-1-2-1-2 yapılmıyor". */
  var TAC_FORMATIONS = [
    { name: "4-3-3", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 16.67, y: 78.57 }, { k: "df", x: 38.89, y: 78.57 }, { k: "df", x: 61.11, y: 78.57 }, { k: "df", x: 83.33, y: 78.57 },
      { k: "mf", pk: "CM", x: 27.78, y: 50 }, { k: "mf", pk: "CDM", x: 50, y: 50 }, { k: "mf", pk: "CM", x: 72.22, y: 50 },
      { k: "w", x: 16.67, y: 35.71 }, { k: "fw", x: 50, y: 7.14 }, { k: "w", x: 83.33, y: 35.71 }
    ] },
    { name: "4-2-3-1", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 16.67, y: 78.57 }, { k: "df", x: 38.89, y: 78.57 }, { k: "df", x: 61.11, y: 78.57 }, { k: "df", x: 83.33, y: 78.57 },
      { k: "mf", x: 38.89, y: 50 }, { k: "mf", x: 61.11, y: 50 },
      { k: "w", x: 16.67, y: 35.71 }, { k: "mf", pk: "CAM", x: 50, y: 35.71 }, { k: "w", x: 83.33, y: 35.71 },
      { k: "fw", x: 50, y: 7.14 }
    ] },
    { name: "4-4-2", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 16.67, y: 78.57 }, { k: "df", x: 38.89, y: 78.57 }, { k: "df", x: 61.11, y: 78.57 }, { k: "df", x: 83.33, y: 78.57 },
      { k: "w", x: 16.67, y: 50 }, { k: "mf", x: 38.89, y: 50 }, { k: "mf", x: 61.11, y: 50 }, { k: "w", x: 83.33, y: 50 },
      { k: "fw", x: 38.89, y: 7.14 }, { k: "fw", x: 61.11, y: 7.14 }
    ] },
    { name: "3-5-2", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 27.78, y: 78.57 }, { k: "df", x: 50, y: 78.57 }, { k: "df", x: 72.22, y: 78.57 },
      { k: "w", x: 5.56, y: 50 }, { k: "mf", x: 27.78, y: 50 }, { k: "mf", x: 50, y: 50 }, { k: "mf", x: 72.22, y: 50 }, { k: "w", x: 94.44, y: 50 },
      { k: "fw", x: 38.89, y: 7.14 }, { k: "fw", x: 61.11, y: 7.14 }
    ] },
    { name: "3-4-3", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 27.78, y: 78.57 }, { k: "df", x: 50, y: 78.57 }, { k: "df", x: 72.22, y: 78.57 },
      { k: "w", x: 5.56, y: 50 }, { k: "mf", x: 38.89, y: 50 }, { k: "mf", x: 61.11, y: 50 }, { k: "w", x: 94.44, y: 50 },
      { k: "w", x: 16.67, y: 7.14 }, { k: "fw", x: 50, y: 7.14 }, { k: "w", x: 83.33, y: 7.14 }
    ] },
    { name: "5-3-2", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "w", x: 5.56, y: 78.57 }, { k: "df", x: 27.78, y: 78.57 }, { k: "df", x: 50, y: 78.57 }, { k: "df", x: 72.22, y: 78.57 }, { k: "w", x: 94.44, y: 78.57 },
      { k: "mf", x: 27.78, y: 50 }, { k: "mf", x: 50, y: 50 }, { k: "mf", x: 72.22, y: 50 },
      { k: "fw", x: 38.89, y: 7.14 }, { k: "fw", x: 61.11, y: 7.14 }
    ] },
    { name: "4-1-4-1", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 16.67, y: 78.57 }, { k: "df", x: 38.89, y: 78.57 }, { k: "df", x: 61.11, y: 78.57 }, { k: "df", x: 83.33, y: 78.57 },
      { k: "mf", x: 50, y: 50 },
      { k: "w", x: 16.67, y: 35.71 }, { k: "mf", x: 38.89, y: 35.71 }, { k: "mf", x: 61.11, y: 35.71 }, { k: "w", x: 83.33, y: 35.71 },
      { k: "fw", x: 50, y: 7.14 }
    ] },
    { name: "4-4-1-1", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 16.67, y: 78.57 }, { k: "df", x: 38.89, y: 78.57 }, { k: "df", x: 61.11, y: 78.57 }, { k: "df", x: 83.33, y: 78.57 },
      { k: "w", x: 16.67, y: 50 }, { k: "mf", x: 38.89, y: 50 }, { k: "mf", x: 61.11, y: 50 }, { k: "w", x: 83.33, y: 50 },
      { k: "mf", pk: "CAM", x: 50, y: 35.71 }, { k: "fw", x: 50, y: 7.14 }
    ] },
    { name: "4-1-2-1-2", slots: [
      { k: "gk", x: 50, y: 92.86 },
      { k: "df", x: 16.67, y: 78.57 }, { k: "df", x: 38.89, y: 78.57 }, { k: "df", x: 61.11, y: 78.57 }, { k: "df", x: 83.33, y: 78.57 },
      { k: "mf", x: 50, y: 64.29 },
      { k: "mf", x: 38.89, y: 50 }, { k: "mf", x: 61.11, y: 50 },
      { k: "mf", x: 50, y: 35.71 },
      { k: "fw", x: 38.89, y: 7.14 }, { k: "fw", x: 61.11, y: 7.14 }
    ] }
  ];

  /* Kullanıcının çarkla kurduğu özel diziliş (team.tactics.custom) diziliş
     listesinin SONUNA eklenir — < > ile hazır dizilişler arasında da gezinilir.
     Task 39: adı artık YERLEŞİMDEN hesaplanır (örn. "2-5-3"); TAC_CUSTOM_NAME
     yalnız eski kayıt uyumluluğunda işaret olarak kullanılır. */
  var TAC_CUSTOM_NAME = "Özel Diziliş";

  function tacCustomOf(team) {
    var c = team && team.tactics && team.tactics.custom;
    return (c && c.slots && c.slots.length === 11) ? c : null;
  }

  function tacFormationList(team) {
    var list = TAC_FORMATIONS.slice();
    var c = tacCustomOf(team);
    if (c) list.push({ name: c.name, slots: c.slots, custom: true });
    return list;
  }

  function tacFormationIndexOf(name, list) {
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return i;
    return 0;
  }

  function tacFormationByName(team, name) {
    var list = tacFormationList(team);
    return list[tacFormationIndexOf(name, list)];
  }

  /* Y koordinatına göre mevki türü (özel diziliş kaydedilirken)
     Task 50: bantlar 7 satırlı ızgaranın SATIR ORTALARI ARASI çizgileridir —
     92.86=GK · 78.57=DF · 64.29+50=MF (DOM/OS) · 35.71=MF(OOS) · 21.43=W · 7.14=FW */
  function tacKindFromY(y, x) {
    if (y >= 85.7) return "gk";
    if (y >= 71.4) return "df";
    if (y >= 42.8) return "mf";
    /* 35.71 = forvetin arkasındaki OOS satırı. MERKEZ mf (CAM) olmalı —
       eski kod burayı yalnız Y'ye bakarak W yapıyor, düzenleme modunda
       CAM rolünü siliyordu (kullanıcı: "mevkiyi düzenlerken rolünü
       değiştiremiyoruz"). Kanatlar yine W kalır. */
    if (y >= 28.5) {
      if (x != null && (x <= 22 || x >= 78)) return "w";
      return "mf";
    }
    if (y >= 14.2) return "w";
    return "fw";
  }

  /* Task 50 — Y → KADEME İNDEKSİ (ad hesabı için): 0=FW · 1=W · 2=OOS ·
     3=OS · 4=DOM · 5=DF · kaleci -1 (adda yok). Her kademe adda AYRI sayıdır. */
  function tacTierFromY(y) {
    if (y >= 85.7) return -1;
    if (y >= 71.4) return 5;
    if (y >= 57.1) return 4;
    if (y >= 42.8) return 3;
    if (y >= 28.5) return 2;
    if (y >= 14.2) return 1;
    return 0;
  }

  /* ============================================================
     Task 50 — ÖZEL DİZİLİŞ ADI v4 — KADEME KADEME (kullanıcı:
     "her kademeyi ayrı bir - yap örn 4-2-3-1 yapılmıyor veya 4-1-2-1-2
     yapılmıyor"): eski yöntem tüm orta sahaları TEK sayıda birleştiriyordu;
     artık her Y SATIRI (kademe) adda AYRI bir sayıdır.
       1) Yerleşim bir HAZIR dizilişle birebir eşleşiyorsa ADI ODUR.
       2) Değilse her saha oyuncusu tacTierFromY ile KADEMESİNE gider
          (0=FW · 1=W · 2=OOS · 3=OS · 4=DOM · 5=DF) ve her kademe AYRI sayılır.
       3) FUTBOL ADLANDIRMASI için İKİ BİRLEŞTİRME kuralı:
            · OOS kademesi VARSA kanatlar OOS hattına katılır (4-2-3-1'in "3'ü")
            · OOS yoksa kanatlar FORVET hattına katılır (4-3-3'ün "3'ü")
       4) Ad, DEFANS'tan HÜCUMA boş olmayan kademelerin sayılarıyla kurulur:
          4-1-2-1-2, 4-2-3-1, 2-3-1-4-1 … gibi.
       5) Çıkan ad bir hazır dizilişle ÇAKIŞIYorsa " (Özel)" eklenir.
     ============================================================ */
  function tacSlotsMatch(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (tacKindFromY(a[i].y, a[i].x) !== tacKindFromY(b[i].y, b[i].x)) return false;
      if (Math.abs(a[i].x - b[i].x) > 1.5) return false;
      if (Math.abs(a[i].y - b[i].y) > 1.5) return false;
    }
    return true;
  }

  function tacMatchPreset(slots) {
    for (var i = 0; i < TAC_FORMATIONS.length; i++) {
      if (tacSlotsMatch(TAC_FORMATIONS[i].slots, slots)) return TAC_FORMATIONS[i];
    }
    return null;
  }

  function tacFormationNameFromSlots(slots) {
    var preset = tacMatchPreset(slots);
    var name;
    if (preset) {
      name = preset.name;
    } else {
      /* Task 50 — KADEME SAYIMI: tiers[0]=FW … tiers[5]=DF; kaleci (-1) yok */
      var tiers = [0, 0, 0, 0, 0, 0];
      for (var i = 0; i < slots.length; i++) {
        var t = tacTierFromY(slots[i].y);
        if (t >= 0) tiers[t]++;
      }
      /* Futbol adlandırması — kanat hattı OOS'a (varsa) yoksa forvete katılır */
      if (tiers[2] > 0) { tiers[2] += tiers[1]; tiers[1] = 0; }
      else { tiers[0] += tiers[1]; tiers[1] = 0; }
      name = "";
      for (var t2 = 5; t2 >= 0; t2--) {
        if (tiers[t2] > 0) name += (name ? "-" : "") + tiers[t2];
      }
      if (!name) name = "Özel";
    }
    /* hazır dizilişle ad çakışması → ayrıştırılabilir olsun (yoksa < > gezinmesi
       hep hazır dizilişe döner, özel dizilişe ulaşılamaz) */
    for (var f = 0; f < TAC_FORMATIONS.length; f++) {
      if (TAC_FORMATIONS[f].name === name) { name += " (Özel)"; break; }
    }
    return name;
  }

  /* ============================================================
     3) ŞABLONLAR — 8 şablon; İKİ FAZ (Task 40 — kullanıcı: "top rakipteyken
        farklı olsun bazı talimatlar"):
        TOP BİZDEYKEN → 11 hücum ayarı (TAC_SETTING_DEFS.bizde)
        TOP RAKİPTEYKEN → 11 SAVUNMA talimatı (TAC_SETTING_DEFS.rakipte)
        Her şablonun vals (hücum) VE defVals (savunma) fabrika değerleri var.
     ============================================================ */
  var TAC_SETTING_DEFS = {
    bizde: [
      { key: "pas", label: "Pas Uzunluğu", levels: ["Çok Kısa", "Kısa", "Dengeli", "Uzun", "Çok Uzun"] },
      { key: "tempo", label: "Oyun Temposu", levels: ["Çok Yavaş", "Yavaş", "Normal", "Hızlı", "Çok Hızlı"] },
      { key: "baski", label: "Baskı Şiddeti", levels: ["Baskı Yok", "Düşük", "Orta", "Yüksek", "Çok Yüksek"] },
      { key: "hat", label: "Savunma Hattı", levels: ["Çok Düşük", "Düşük", "Normal", "Yüksek", "Çok Yüksek"] },
      { key: "genislik", label: "Saha Genişliği", levels: ["Çok Dar", "Dar", "Normal", "Geniş", "Çok Geniş"] },
      { key: "kurma", label: "Oyun Kurma", levels: ["Direkt", "Çoğunluk Direkt", "Dengeli", "Kaleciden Kısa", "Tamamen Kaleciden"] },
      { key: "markaj", label: "Markaj Sıklığı", levels: ["Serbest", "Gevşek", "Dengeli", "Sıkı", "Çok Sıkı"] },
      { key: "risk", label: "Riskli Paslar", levels: ["Asla", "Az", "Dengeli", "Çok", "Sürekli"] },
      { key: "orta", label: "Ortalamalar", levels: ["Hiç", "Az", "Dengeli", "Çok", "Sürekli"] },
      { key: "sut", label: "Şut Azmi", levels: ["Sabırlı", "Az Çeker", "Dengeli", "Çok Çeker", "İlk Fırsatta"] },
      { key: "zaman", label: "Zaman Geçirme", levels: ["Asla", "Az", "Dengeli", "Çok", "Sürekli"] }
    ],
    rakipte: [
      { key: "hat", label: "Savunma Hattı", levels: ["Çok Derin", "Derin", "Normal", "Yüksek", "Çok Yüksek"] },
      { key: "baski", label: "Baskı Şiddeti", levels: ["Baskı Yok", "Düşük", "Orta", "Yüksek", "Çok Yüksek"] },
      { key: "blok", label: "Blok Genişliği", levels: ["Çok Dar", "Dar", "Normal", "Geniş", "Çok Geniş"] },
      { key: "markaj", label: "Markaj Sıklığı", levels: ["Serbest", "Gevşek", "Dengeli", "Sıkı", "Çok Sıkı"] },
      { key: "kontra", label: "Kontra Atak Azmi", levels: ["Hiç", "Az", "Dengeli", "Çok", "Her Fırsatta"] },
      { key: "faul", label: "Faul Sınırı", levels: ["Çok Temiz", "Temiz", "Dengeli", "Agresif", "Çok Agresif"] },
      { key: "zaman", label: "Zaman Geçirme", levels: ["Asla", "Az", "Dengeli", "Çok", "Sürekli"] },
      { key: "kaleci", label: "Kaleci Çıkışı", levels: ["Kalede Kalır", "Dikkatli", "Dengeli", "Yüksek", "Libero"] },
      { key: "donus", label: "Geri Dönüş Hızı", levels: ["Çok Yavaş", "Yavaş", "Normal", "Hızlı", "Çok Hızlı"] },
      { key: "derinlik", label: "Derinlik Koruma", levels: ["Hiç", "Az", "Dengeli", "Çok", "Sürekli"] },
      { key: "degaj", label: "Degaj Uzunluğu", levels: ["Çok Kısa", "Kısa", "Dengeli", "Uzun", "Çok Uzun"] }
    ]
  };

  function tacSettingDefsOf(team) {
    return TAC_SETTING_DEFS[(team && team.tactics && team.tactics.active === "rakipte") ? "rakipte" : "bizde"];
  }

  var TAC_TEMPLATES = [
    { key: "tikitaka", name: "Tiki Taka",
      desc: "Kısa pas, yüksek hat ve kaleciden kurulan oyuna dayalı pozisyon futbolu. Topa sahipken rakibi yorar.",
      descDef: "Top rakipteyken yüksek hattan sıkıştırır — rakip kendi sahasında hapsedilir, kayıp anında kapılır.",
      vals: { pas: 2, tempo: 4, baski: 4, hat: 5, genislik: 4, kurma: 5, markaj: 3, risk: 2, orta: 2, sut: 2, zaman: 1 },
      defVals: { hat: 4, baski: 4, blok: 3, markaj: 3, kontra: 2, faul: 2, zaman: 1, kaleci: 3, donus: 3, derinlik: 2, degaj: 1 } },
    { key: "dtikitaka", name: "Dikey Tiki Taka",
      desc: "Tiki taka'nın dik versiyonu: kısa dizilişten bir anda ara pasla kaleye gidilir.",
      descDef: "Yüksek hat ve hızlı geri dönüş; top kazanılır kazanılmaz dik pasla patlatılır.",
      vals: { pas: 4, tempo: 4, baski: 4, hat: 4, genislik: 3, kurma: 4, markaj: 3, risk: 4, orta: 2, sut: 3, zaman: 1 },
      defVals: { hat: 4, baski: 4, blok: 3, markaj: 3, kontra: 3, faul: 3, zaman: 1, kaleci: 3, donus: 4, derinlik: 2, degaj: 2 } },
    { key: "uzuntop", name: "Uzun Top",
      desc: "Top doğrudan forvete indirilir; ikinci toplar ve hava mücadelesi ön plandadır.",
      descDef: "Orta blokta toplanır; uzun degajlar, ikinci toplar ve hava mücadelesi savunmayı rahatlatır.",
      vals: { pas: 5, tempo: 3, baski: 2, hat: 3, genislik: 4, kurma: 1, markaj: 4, risk: 3, orta: 5, sut: 4, zaman: 2 },
      defVals: { hat: 3, baski: 2, blok: 4, markaj: 4, kontra: 4, faul: 3, zaman: 3, kaleci: 2, donus: 3, derinlik: 4, degaj: 5 } },
    { key: "gegenpress", name: "Gegenpress",
      desc: "Top kaybında anında yüksek baskı — rakip ayağına düşmeden geri kazanılır.",
      descDef: "Kayıp sonrası rakip kendi sahasında kapanır; hat çok yüksek, geri dönüş çok hızlı.",
      vals: { pas: 2, tempo: 5, baski: 5, hat: 5, genislik: 3, kurma: 3, markaj: 4, risk: 3, orta: 3, sut: 3, zaman: 1 },
      defVals: { hat: 5, baski: 5, blok: 3, markaj: 4, kontra: 3, faul: 3, zaman: 1, kaleci: 4, donus: 5, derinlik: 2, degaj: 2 } },
    { key: "rolanti", name: "Rölanti",
      desc: "4-3-3'ün sakin hali: düşük tempo, orta hat ve top tutma. Skoru korurken enerji harcamaz.",
      descDef: "Orta blokta bekler, acele etmez; zaman geçirir ve fırsat bulunca kontraya çıkar.",
      vals: { pas: 3, tempo: 1, baski: 2, hat: 2, genislik: 3, kurma: 4, markaj: 3, risk: 1, orta: 2, sut: 2, zaman: 4 },
      defVals: { hat: 2, baski: 2, blok: 4, markaj: 4, kontra: 3, faul: 2, zaman: 4, kaleci: 2, donus: 3, derinlik: 4, degaj: 3 } },
    { key: "ofansif", name: "Ofansif",
      desc: "4-3-3'ün öne yüklenen hali: yüksek tempo, genişlik ve risk. Kanatlar ve forvet sürekli beslenir.",
      descDef: "Yüksek hat ve baskı; kayıpta hızlı geri kazanım. Riskli ama agresif.",
      vals: { pas: 3, tempo: 5, baski: 4, hat: 5, genislik: 5, kurma: 3, markaj: 2, risk: 5, orta: 3, sut: 5, zaman: 1 },
      defVals: { hat: 5, baski: 4, blok: 2, markaj: 2, kontra: 3, faul: 3, zaman: 1, kaleci: 4, donus: 4, derinlik: 2, degaj: 2 } },
    { key: "kontra", name: "Kontra Atak",
      desc: "Düşük blokta bekler, topu alınca hızlı kanat oyuncularıyla ileri patlar.",
      descDef: "Derin blok + sıkı markaj; top kapıldığında her fırsatta kanatlardan çıkılır.",
      vals: { pas: 4, tempo: 5, baski: 1, hat: 2, genislik: 3, kurma: 1, markaj: 4, risk: 3, orta: 3, sut: 4, zaman: 3 },
      defVals: { hat: 2, baski: 1, blok: 3, markaj: 4, kontra: 5, faul: 3, zaman: 3, kaleci: 2, donus: 4, derinlik: 4, degaj: 4 } },
    { key: "otobus", name: "Kaleye Otobüsü Çek",
      desc: "Çok düşük hat ve dar savunma — skoru tutmaya yönelik demir blok.",
      descDef: "Çok derin hat, dar demir blok, agresif faul sınırı ve sürekli zaman geçirme.",
      vals: { pas: 1, tempo: 1, baski: 1, hat: 1, genislik: 1, kurma: 2, markaj: 5, risk: 1, orta: 2, sut: 1, zaman: 5 },
      defVals: { hat: 1, baski: 1, blok: 1, markaj: 5, kontra: 1, faul: 4, zaman: 5, kaleci: 1, donus: 3, derinlik: 5, degaj: 5 } }
  ];

  function tacTemplateOf(key) {
    for (var i = 0; i < TAC_TEMPLATES.length; i++) if (TAC_TEMPLATES[i].key === key) return TAC_TEMPLATES[i];
    return TAC_TEMPLATES[0];
  }
  function tacTemplateExists(key) {
    for (var i = 0; i < TAC_TEMPLATES.length; i++) if (TAC_TEMPLATES[i].key === key) return true;
    return false;
  }

  function tacSettingLabelOf(team, key, v) {
    var defs = tacSettingDefsOf(team);
    for (var i = 0; i < defs.length; i++) {
      if (defs[i].key === key) return defs[i].levels[Math.max(0, Math.min(4, v - 1))];
    }
    return "";
  }

  /* ŞABLONUN FABRİK DEĞERLERİ — FAZ BAZLI (Task 40): hücumda vals,
     savunmada defVals döner. */
  function tacTemplateBaseOf(tplKey, phase) {
    var t = tacTemplateOf(tplKey);
    return phase === "rakipte" ? (t.defVals || t.vals) : t.vals;
  }

  /* ŞABLONUN AKTİF DEĞERLERİ — eski kayıtlarda eksik anahtarlar şablonun
     fabrika değeriyle tamamlanır (5 yeni ayar eski kariyerlere de düşer;
     Task 40: savunma fazındaki ESKİ kariyerlerde yeni savunma anahtarları
     da defVals'ten doldurulur — eski hücum anahtarları zararsız kalır).
     Ayarlar AKTİF TOP DURUMUNA göre okunur/yazılır (Task 39). */
  function tacTemplateVals(team, tplKey) {
    initTactics(team);
    var st = tacStateOf(team);
    var saved = st.tplSettings[tplKey];
    var base = tacTemplateBaseOf(tplKey, team.tactics.active);
    if (!saved) return Object.assign({}, base);
    for (var k in base) {
      if (Object.prototype.hasOwnProperty.call(base, k) && saved[k] == null) saved[k] = base[k];
    }
    return saved;
  }

  /* ============================================================
     ÖZEL TAKTİK — kullanıcı: "olmayan bir taktiksel şablon yapınca
     ÖZEL yazsın üstte, bir şey seçili olmasın".
     Bir fazın 11 ayarı, seçili şablonun FABRİKA değerlerinden herhangi
     birinde farklıysa o faz artık hazır şablon değil ÖZEL taktiktir:
       · üstteki şablon düğmesi + başlık çipi "ÖZEL" yazar,
       · hiçbir şablon çipi seçili görünmez (tek seçim kuralı korunur).
     Hazır bir çipe basınca o şablonun fabrika değerleri geri yüklenir
     ve ÖZEL durumu kalkar (aşağıdaki çip tıklaması).
     ============================================================ */
  function tacTemplateIsCustom(team, phase, st) {
    if (!team || !team.tactics || !team.tactics.states) return false;
    phase = phase || team.tactics.active;
    st = st || team.tactics.states[phase];
    if (!st) return false;
    if (!tacTemplateExists(st.template)) return true;
    var vals = tacTemplateValsOf(team, phase, st.template);
    var base = tacTemplateBaseOf(st.template, phase);
    for (var k in base) {
      if (!Object.prototype.hasOwnProperty.call(base, k)) continue;
      if (Number(vals[k]) !== Number(base[k])) return true;
    }
    return false;
  }

  function tacTemplateLabelOf(team, phase, st) {
    if (!team || !team.tactics || !team.tactics.states) return "Özel";
    phase = phase || team.tactics.active;
    st = st || team.tactics.states[phase];
    if (!st) return "Özel";
    return tacTemplateIsCustom(team, phase, st) ? "Özel" : tacTemplateOf(st.template).name;
  }

  /* ============================================================
     4) DURUM + ÇEKİRDEK MANTIĞI

     Task 39 — İKİ TOP DURUMU: team.tactics.artık İKİ BAĞIMSIZ durum tutar:
       team.tactics = {
         active: "bizde" | "rakipte",
         states: {
           bizde:   { formation, template, tplSettings{şablon→11 ayar}, xi[11] },
           rakipte: { ... }
         },
         custom: null | { name:"2-5-3", slots[11] }
       }
     Panelin sağ üstündeki TOP BİZDEYKEN / TOP RAKİPTEYKEN butonları aktif
     durumu değiştirir; her durumun dizilişi/şablonu/ayarları KENDİNE AİTTİR
     ve geçişte YERİNDE DURUR (kullanıcının 2 durum isteği).
     ============================================================ */
  var tacTeam = null;        /* hangi takımın tahtası açık */
  var tacReturnCb = null;    /* ana tahta başka ekrandan açıldıysa geri dönüş callback'i */
  var tacMatchMode = false;  /* MAÇ MODU: ana ekran, takımın kopyası, ana oyuna yazmaz */
  var tacMatchCtx = null;    /* { live, onClose } */
  var tacFormIdx = 0;
  var tacTplPanelOpen = false;
  var tacEditMode = false;   /* çark: özel diziliş düzenleme modu */
  var tacEditSlots = null;   /* düzenleme sırasındaki çalışma kopyası */
  var tacAvgView = false;    /* Task 40: HER İKİSİNDE — iki durumun ORTALAMA konumları */
var tacArmbandMode = null; /* "cap" | "vice": pazu bandı seçim modu (tıkla → oyuncuya tak) */
  var tacBenchRefs = [];
  var tacTokens = [];        /* 11 kalıcı token — geçişlerde yeniden kurulmaz */
  var tacHints = [];         /* 11 kalıcı yuva ipucu */
  var tacBenchScrollObj = null;
  var tacSettingsScrollObj = null;
  var tacSettingsSwapTimer = 0;

  /* AKTİF TOP DURUMUNUN VERİSİ — tüm formation/template/tplSettings/xi okumaları buradan */
  function tacStateOf(team) {
    var tac = team && team.tactics;
    if (!tac || !tac.states) return null;
    return tac.states[tac.active] || tac.states.bizde;
  }

  /* İKİ FAZDA ORTAK 11 OYUNCU — formasyonlar faza özel kalır.
     Kaynak fazın oyuncu setini diğer fazın formasyonuna uygun yuvalara dağıtır. */
  function tacFillXIFromSet(team, formation, players, bonusOf) {
    if (!formation || !formation.slots) return null;
    var pool = (players || []).slice();
    var used = {};
    var slots = formation.slots;
    var xi = [];
    for (var z = 0; z < slots.length; z++) xi.push(null);

    /* GLOBAL EŞLEŞTİRME — eski kod yuvaları SIRAYLA dolduruyordu. 4-2-3-1'de
       iki CM yuvası önce dolunca CAM yuvasına elde kalan defansif orta saha
       düşüyordu (kullanıcı: "forvetin arkasındaki orta 3'lü ofansif orta saha
       olsun"). Artık her turda TÜM boş yuvalar × TÜM uygun oyuncular içinden
       en yüksek puanlı eşleşme seçilir; CAM/CDM gibi özel yuvalara öncelik
       verilir. Böylece gerçek 10 numara 10 numara yuvasına oturur. */
    var filled = 0;
    while (filled < slots.length) {
      var bestSlot = -1, bestPlayer = -1, bestScore = -1e9;
      for (var s = 0; s < slots.length; s++) {
        if (xi[s]) continue;
        var slot = slots[s];
        var pk = tacPosKeyOfSlot(slot);
        /* Özel yuva önceliği: CAM en önce, sonra CDM; kanat/forvet yuvaları
           orta saha yuvasından önce dolar. */
        var prio = pk === "CAM" ? 4.5 : (pk === "CDM" ? 2 : (pk === "W" || pk === "ST" ? 1 : (pk === "CB" || pk === "FB" ? 1 : 0)));
        for (var i = 0; i < pool.length; i++) {
          if (!pool[i] || used[i]) continue;
          if (tacSlotKindOf(pool[i]) !== slot.k) continue;
          var v = calculateOVRLAtPos(pool[i], pk) + tacRoleFit(pool[i], pk) + tacSideFit(pool[i], slot, pk) + prio;
          if (bonusOf) v += (bonusOf(pool[i]) || 0);
          if (v > bestScore) { bestScore = v; bestSlot = s; bestPlayer = i; }
        }
      }
      if (bestSlot < 0) break; /* uygun türde oyuncu kalmadı → aşağıdaki yedek */
      xi[bestSlot] = pool[bestPlayer];
      used[bestPlayer] = true;
      filled++;
    }

    /* YEDEK: aynı türde oyuncu kalmayan yuvaları eldeki en iyi oyuncuyla doldur
       (eski davranış korunur; kadro eksikse yuva boş kalmaz). */
    for (var s2 = 0; s2 < slots.length; s2++) {
      if (xi[s2]) continue;
      var slot2 = slots[s2];
      var pk2 = tacPosKeyOfSlot(slot2);
      var pick = -1, best2 = -1e9;
      for (var j = 0; j < pool.length; j++) {
        if (!pool[j] || used[j]) continue;
        if (slot2.k === "gk" && tacSlotKindOf(pool[j]) !== "gk") continue;
        var v2 = calculateOVRLAtPos(pool[j], pk2) + tacRoleFit(pool[j], pk2) + tacSideFit(pool[j], slot2, pk2);
        if (bonusOf) v2 += (bonusOf(pool[j]) || 0);
        if (v2 > best2) { best2 = v2; pick = j; }
      }
      if (pick >= 0) { xi[s2] = pool[pick]; used[pick] = true; }
    }
    return xi;
  }

  function tacSyncXISet(team, sourcePhase) {
    var tac = team && team.tactics;
    if (!tac || !tac.states) return;
    var b = tac.states.bizde, r = tac.states.rakipte;
    if (!b && !r) return;
    var src = (sourcePhase && tac.states[sourcePhase]) || b || r;
    if (!src) return;
    var srcPlayers = (src.xi || []).filter(Boolean);
    if (srcPlayers.length !== 11) return;
    [b, r].forEach(function (target) {
      if (!target || target === src) return;
      /* FAZA ÖZEL DİZİLİŞ — kullanıcı: "maç içinde top bizdeyken ayrı,
         top rakipteyken ayrı diziliş ayarlayamıyoruz düzelt".
         İki fazın OYUNCU SETİ ortak kalır; DİZİLİŞ her fazın kendisine
         aittir. Bu yüzden karşı fazın formasyonu ASLA ezilmez; yalnız
         aynı 11 oyuncu o fazın KENDİ diziliş yuvalarına yerleştirilir. */
      var form = tacFormationByName(team, target.formation);
      if (!form) return;
      var sameForm = target.formation === src.formation;
      /* Aynı 11 oyuncu zaten hedef fazdaysa KENDİ yuva sırası korunur —
         top bizde/rakipte dizilişleri ayrı ayrı elle kurulmuş olabilir. */
      if (target.xi && target.xi.length === 11) {
        var sameSet = target.xi.every(function (p) {
          if (!p) return false;
          for (var si = 0; si < srcPlayers.length; si++) {
            if (String(srcPlayers[si].id) === String(p.id)) return true;
          }
          return false;
        });
        if (sameSet) return;
      }
      /* Aynı dizilişte manuel yuvalar korunur: XI sırası AYNEN kopyalanır. */
      if (sameForm && target.xi && target.xi.length === 11) {
        target.xi = src.xi.slice();
        return;
      }
      /* Farklı diziliş: oyuncu seti korunur, yuvalar hedef dizilişe göre
         yeniden dağıtılır (elle seçilmiş 11 kişi kaybolmaz). */
      target.xi = tacFillXIFromSet(team, form, srcPlayers);
    });
  }

  function tacSyncShared(team, sourcePhase) {
    tacSyncXISet(team, sourcePhase);
  }

  /* ESKİ KARİYER GÖÇÜ — eski tek-durum {formation,template,tplSettings,xi,custom}
     yapısını iki duruma taşır: bizde eski ayarları KORUR, rakipte savunma
     fabrika ayarlarıyla Kontra Atak'tan başlar (Task 40: defVals). Bir kez
     çalışır (states varsa atlar). */
  function tacMigrate(team) {
    var tac = team.tactics;
    if (!tac || tac.states) return;
    var oldXI = (tac.xi && tac.xi.length === 11) ? tac.xi : null;
    var rakSettings = {};
    for (var i = 0; i < TAC_TEMPLATES.length; i++) {
      rakSettings[TAC_TEMPLATES[i].key] = Object.assign({}, TAC_TEMPLATES[i].defVals || TAC_TEMPLATES[i].vals);
    }
    team.tactics = {
      active: "bizde",
      states: {
        bizde: {
          formation: tac.formation || "4-3-3",
          template: tac.template || "tikitaka",
          tplSettings: tac.tplSettings || {},
          xi: oldXI
        },
        rakipte: {
          formation: tac.formation || "4-3-3",
          template: "kontra",
          tplSettings: rakSettings,
          xi: oldXI ? oldXI.slice() : null
        }
      },
      custom: tac.custom || null
    };
  }

  /* DURUM DOLDURMA — eksik alanları güvenli başlangıçlarla tamamlar
     (idempotent: her renderTactics/initTactics çağrısında zararsız).
     Task 40: rakipte durumu SAVUNMA fabrika değerleriyle doldurulur. */
  function tacFillState(team, key, tplDefault) {
    var tac = team.tactics;
    if (!tac.states[key]) tac.states[key] = { formation: "4-3-3", template: tplDefault, tplSettings: {}, xi: null };
    var st = tac.states[key];
    if (!st.formation) st.formation = "4-3-3";
    if (!st.template || !tacTemplateExists(st.template)) st.template = tplDefault;
    if (!st.tplSettings) st.tplSettings = {};
    for (var i = 0; i < TAC_TEMPLATES.length; i++) {
      var tk = TAC_TEMPLATES[i].key;
      if (!st.tplSettings[tk]) st.tplSettings[tk] = Object.assign({}, tacTemplateBaseOf(tk, key));
    }
    var needFill = !st.xi || st.xi.length !== 11;
    if (!needFill) {
      for (var xi = 0; xi < st.xi.length; xi++) if (!st.xi[xi]) { needFill = true; break; }
    }
    if (needFill) {
      var form = tacFormationByName(team, st.formation) || TAC_FORMATIONS[0];
      var auto = tacAutoPickXI(team, form);
      if (!st.xi || st.xi.length !== 11) {
        st.xi = auto;
      } else {
        var usedNames = {};
        st.xi.forEach(function (p) { if (p) usedNames[p.name] = 1; });
        for (var slot = 0; slot < 11; slot++) {
          if (st.xi[slot]) continue;
          for (var k = 0; k < auto.length; k++) {
            var cand = auto[k];
            if (cand && !usedNames[cand.name]) {
              st.xi[slot] = cand;
              usedNames[cand.name] = 1;
              break;
            }
          }
        }
      }
    }
    return st;
  }

  /* Task 39+49 — özel diziliş adı HER initTactics'te yerleşimden tazelenir:
     eski kayıtlarda yanlış hesaplanan adlar (örn. 4-3-3 kaydının "4-5-1"
     olması) ilk girişte kendiliğinden düzelir. Yerleşim hazır dizilişle aynı
     VE mevki seçimi varsayılansa özel diziliş gereksizdir: KALDIRILIR ve
     durumlar doğrudan hazır dizilişe bağlanır (kullanıcının bozuk "4-5-1"
     kaydı böylece temiz 4-3-3'e döner). */
  function tacEnsureCustomName(team) {
    var tac = team.tactics;
    if (!tac.custom || !tac.custom.slots || tac.custom.slots.length !== 11) return;
    /* Task 50 GÖÇ — eski 5 satırlı ızgarada kaydedilen özel dizilişler (y=
       10/30/50/70/90) yeni 7 satırın merkezlerine taşınır; x zaten 9 kolona
       oturur (Task 49) ama eski-eski kayıtlar için kolon snap'i de uygulanır.
       Böylece göçten sonra hazır diziliş eşleşmesi (tacMatchPreset) çalışır. */
    var migrated = false;
    for (var mi = 0; mi < tac.custom.slots.length; mi++) {
      var ms = tac.custom.slots[mi];
      var sp = tacSnapToCell(ms.x, ms.y);
      if (Math.abs(sp.y - ms.y) > 0.01 || Math.abs(sp.x - ms.x) > 0.01) {
        /* yalnız ESKİ satır değerleri taşınır (yeni kayıtlar zaten merkezde) */
        var isOldRow = false;
        for (var oi = 0; oi < TAC_OLD_ROWS.length; oi++) {
          if (Math.abs(ms.y - TAC_OLD_ROWS[oi]) < 0.05) { isOldRow = true; break; }
        }
        if (isOldRow) { ms.y = TAC_ROW_MAP[String(TAC_OLD_ROWS[oi])] || sp.y; migrated = true; }
        else if (Math.abs(sp.y - ms.y) > 0.01 && tacTierFromY(ms.y) !== tacTierFromY(sp.y)) { ms.y = sp.y; migrated = true; }
        if (Math.abs(sp.x - ms.x) > 0.01) { ms.x = sp.x; migrated = true; }
      }
    }
    if (migrated && tac.custom.name) tac.custom.name = tacFormationNameFromSlots(tac.custom.slots);
    var oldName = tac.custom.name || TAC_CUSTOM_NAME;
    var preset = tacMatchPreset(tac.custom.slots);
    if (preset) {
      var pkTouched = false;
      for (var i = 0; i < tac.custom.slots.length; i++) {
        var s = tac.custom.slots[i];
        var defPk = tacPosKeyOfSlot({ k: s.k, x: s.x, y: s.y });
        if (s.pk && s.pk !== defPk) { pkTouched = true; break; }
      }
      if (!pkTouched) {
        tac.custom = null;
        for (var k in tac.states) {
          if (tac.states[k] && tac.states[k].formation === oldName) tac.states[k].formation = preset.name;
        }
        return;
      }
    }
    var nm = tacFormationNameFromSlots(tac.custom.slots);
    tac.custom.name = nm;
    if (nm !== oldName) {
      for (var k2 in tac.states) {
        if (tac.states[k2] && tac.states[k2].formation === oldName) tac.states[k2].formation = nm;
      }
    }
  }

  function initTactics(team) {
    if (!team) return;
    if (!team.tactics) {
      /* YENİ KARİYER: iki durum — bizde Tiki Taka, rakipte Kontra Atak */
      team.tactics = { active: "bizde", states: {}, custom: null };
    }
    tacMigrate(team);
    tacFillState(team, "bizde", "tikitaka");
    tacFillState(team, "rakipte", "kontra");
    if (team.tactics.active !== "bizde" && team.tactics.active !== "rakipte") team.tactics.active = "bizde";
    tacEnsureCustomName(team);
  }

  /* OYUNCU → YUVA TÜRÜ (ctPosKind aynı kategorileri verir: gk/df/mf/w/fw) */
  function tacSlotKindOf(p) {
    return ctPosKind(p);
  }

  /* BEK TARAFI — otomatik 11'de sol bek SOL tarafa, sağ bek SAĞ tarafa.
     Kullanıcı: "oyun başta sağ beki sol beke sol beki sağ beke koyuyor".
     Yuvanın tarafı x'ten (düşük=SOL, yüksek=SAĞ), oyuncunun tarafı ise
     positions_playable kodlarından (LB/RB/LWB/RWB) ve mevki metninden okunur. */
  function tacSlotSide(slot) {
    if (!slot || typeof slot.x !== "number") return "";
    if (slot.x <= 30) return "L";
    if (slot.x >= 70) return "R";
    return "";
  }
  function tacPlayerSide(p) {
    if (!p) return "";
    var pp = p.positions_playable || {};
    var codes = [];
    if (pp.primary_code) codes.push(pp.primary_code);
    if (Array.isArray(pp.ranked)) {
      for (var i = 0; i < pp.ranked.length; i++) {
        var r = pp.ranked[i];
        if (r && r.code) codes.push(r.code);
      }
    }
    if (p.position_code) codes.push(p.position_code);
    for (var c = 0; c < codes.length; c++) {
      var code = String(codes[c] || "").toUpperCase();
      if (code === "LB" || code === "LWB" || code === "DL" || code === "WBL") return "L";
      if (code === "RB" || code === "RWB" || code === "DR" || code === "WBR") return "R";
      if (code === "LW" || code === "LM" || code === "AML") return "L";
      if (code === "RW" || code === "RM" || code === "AMR") return "R";
    }
    var txt = [p.position, p.position_detail, p.position_full, pp.primary].join("|").toLowerCase();
    if (/sol bek|sol kanat bek/.test(txt)) return "L";
    if (/sa[gğ] bek|sa[gğ] kanat bek/.test(txt)) return "R";
    if (/sol kanat|sol orta saha/.test(txt)) return "L";
    if (/sa[gğ] kanat|sa[gğ] orta saha/.test(txt)) return "R";
    return "";
  }
  /* Oyuncunun DOĞAL rolü — otomatik 11'de stoperi stopere, beki beke koyar.
     Kullanıcı: "sağ beki sol beke sol beki sağ beke koyuyor" — yalnız taraf
     değil, CB/FB ayrımı da korunmalı; aksi halde en iyi stoper bek yuvasına
     kayıp doğal beki kanata atıyor. */
  function tacNaturalRole(p) {
    if (!p) return "";
    var pp = p.positions_playable || {};
    var codes = [];
    if (pp.primary_code) codes.push(pp.primary_code);
    if (p.position_code) codes.push(p.position_code);
    for (var c = 0; c < codes.length; c++) {
      var code = String(codes[c] || "").toUpperCase();
      if (code === "GK") return "GK";
      if (code === "CB") return "CB";
      if (code === "LB" || code === "RB" || code === "LWB" || code === "RWB" ||
          code === "WB" || code === "DL" || code === "DR") return "FB";
      if (code === "CDM" || code === "DM") return "CDM";
      if (code === "CAM" || code === "AM") return "CAM";
      if (code === "CM" || code === "MF" || code === "LM" || code === "RM") return "CM";
      if (code === "LW" || code === "RW" || code === "W") return "W";
      if (code === "ST" || code === "CF" || code === "FW" || code === "ATT") return "ST";
    }
    var txt = [p.position, p.position_detail, p.position_full, pp.primary].join("|").toLowerCase();
    if (/kaleci/.test(txt)) return "GK";
    if (/stoper/.test(txt)) return "CB";
    if (/bek/.test(txt)) return "FB";
    if (/ön libero|on libero|defansif orta saha/.test(txt)) return "CDM";
    if (/on numara|ofansif orta saha/.test(txt)) return "CAM";
    if (/kanat/.test(txt)) return "W";
    if (/santrafor|forvet/.test(txt)) return "ST";
    if (/orta saha/.test(txt)) return "CM";
    return "";
  }
  /* Yuva rolü ile doğal rol uyumu: stoper→CB, bek→FB yuvalarında doğal
     oyuncu +5; yanlış türde oyuncu −2. Fark büyükse daha iyi oyuncu yine
     oynayabilir; ama aynı seviyede doğal isim kazanır. */
  function tacRoleFit(p, pk) {
    var nat = tacNaturalRole(p);
    if (!nat) return 0;
    if (pk === "FB") return nat === "FB" ? 5 : (nat === "CB" ? -2 : 0);
    if (pk === "CB") return nat === "CB" ? 5 : (nat === "FB" ? -2 : 0);
    /* ORTA SAHA ROL AYRIMI — 4-2-3-1'in forvet arkasındaki CAM yuvasına
       defansif orta saha düşmesini engeller; doğal 10 numara +6 alır,
       CM +0, CDM ise cezalıdır. 4-3-3'ün CM yuvalarında da doğal CM öne
       çıkar; böylece "rölanti/ofansif" dizilişlerde roller karışmaz. */
    if (pk === "CAM") {
      if (nat === "CAM") return 6;
      if (nat === "CM") return -1;
      if (nat === "CDM") return -4;
      return -2;
    }
    if (pk === "CDM") {
      if (nat === "CDM") return 4;
      if (nat === "CM") return 0;
      return -2;
    }
    if (pk === "CM") {
      if (nat === "CM") return 2;
      if (nat === "CDM") return 1;
      if (nat === "CAM") return 0;
      return -2;
    }
    if (pk === "W") {
      if (nat === "W") return 4;
      if (nat === "ST") return 1;
      if (nat === "CAM") return 0;
      return -2;
    }
    if (pk === "ST") {
      if (nat === "ST") return 5;
      if (nat === "W") return 1;
      return -2;
    }
    return 0;
  }
  /* Bek/kanat-bek yuvasında taraf uyumu: doğal taraf +4, ters taraf −6.
     Fark çok büyükse (örn. 80 sağ bek, 60 sol bek) daha iyi oyuncu yine
     oynayabilir; ama aynı/ yakın seviyede doğal bek kazanır. */
  function tacSideFit(p, slot, pk) {
    var wide = pk === "FB" || (pk === "W" && (slot.x <= 10 || slot.x >= 90));
    if (!wide) return 0;
    var ss = tacSlotSide(slot);
    if (!ss) return 0;
    var ps = tacPlayerSide(p);
    if (!ps) return 0;
    return ps === ss ? 4 : -6;
  }

  /* YUVA → OVRL.JS MEVKİ ANAHTARI (Task 38 — pozisyon OVR):
     oyuncu HER pozisyonda farklı ratingle oynar; ovrl.js POS_WEIGHTS anahtarları:
     GK/CB/FB/CDM/CM/CAM/W/ST. Yuva türü+konumdan gerçek mevkı çıkarılır:
       gk→GK · df geniş→FB, df iç→CB · w→W · fw geniş→W, fw iç→ST ·
       mf geniş→W, mf derin→CDM, mf ileri→CAM, sonst→CM

     Task 44 — ÖZEL DİZİLİŞTE MEVKİ SEÇİMİ (kullanıcı: "özel pozisyon
     ayarlamada defansif orta saha vb yok düzelt onları"): yuva pk taşır
     (kullanıcı düzenleme modunda oyuncuya tıklayarak mevkii değiştirir).
     pk VARSA onu kullan; YOKSA eski kural (şablon dizilişleri pk'sız). */
  /* Yuvanın YERLEŞİMDEN türeyen varsayılan mevkii — pk geçersizse buna dönülür */
  function tacDefaultPkOfSlot(slot) {
    return tacPosKeyOfSlot({ k: slot.k, x: slot.x, y: slot.y });
  }

  function tacPosKeyOfSlot(slot) {
    if (slot.pk) return slot.pk;
    var k = slot.k, x = slot.x, y = slot.y;
    if (k === "gk") return "GK";
    if (k === "df") return (x <= 20 || x >= 80) ? "FB" : "CB";
    if (k === "w") return "W";
    if (k === "fw") return (x <= 22 || x >= 78) ? "W" : "ST";
    /* mf — Task 50: 7 satırda 3 orta saha kademesi var:
       64.29=DOM→CDM · 50=OS→CM · 35.71=OOS→CAM */
    if (x <= 14 || x >= 86) return "W";
    if (y >= 57.1) return "CDM";
    if (y <= 42.8) return "CAM";
    return "CM";
  }

  /* Task 44 — MEVKİ DÖNGÜSÜ: düzenleme modunda yuvaya tıklayınca mevki
     bantta döner. Bantlar k (Y satırı) ile belirlenir; her bandın izinli
     mevkileri + TÜRKÇE adları. mf bandı artık DM (CDM) / OS (CM) / OOS (CAM)
     arasından seçilebilir — özel dizilişte "defansif orta saha" artık VAR. */
  var TAC_POS_CYCLE = {
    gk: ["GK"],
    df: ["CB", "FB"],
    mf: ["CM", "CDM", "CAM"],
    w:  ["W"],
    fw: ["ST", "W"]
  };
  var TAC_POS_TR = {
    GK: "Kaleci", CB: "Stoper", FB: "Bek", CDM: "Defansif Orta Saha",
    CM: "Orta Saha", CAM: "Ofansif Orta Saha", W: "Kanat", ST: "Santrafor"
  };

  /* Yuvanın bandına göre İZİNLİ mevki listesi (pk bilinmiyorsa yerleşimden
     türetilir) — hareket sonrası pk doğrulaması burada yapılır */
  function tacCycleListOf(slot) {
    return TAC_POS_CYCLE[slot.k] || TAC_POS_CYCLE.mf;
  }

  /* pk bantta geçersizse yerleşimin varsayılanına döndür — sürükleme sonrası */
  function tacNormalizeSlotPk(slot) {
    var list = tacCycleListOf(slot);
    var def = tacDefaultPkOfSlot(slot);
    if (slot._defPk == null) slot._defPk = def;
    if (list.indexOf(slot.pk) === -1) slot.pk = def;
    return slot.pk;
  }

  /* Düzenlemede yuva mevkiini BİRDİZİ döndür → render pk rozetini anında tazeler */
  function tacCycleSlotPos(si) {
    if (!tacEditMode || !tacEditSlots) return;
    var slot = tacEditSlots[si];
    if (!slot) return;
    var list = tacCycleListOf(slot);
    if (list.length <= 1) {
      showToast("Bu satırda mevki sabit: " + TAC_POS_TR[tacNormalizeSlotPk(slot)]);
      return;
    }
    var cur = tacNormalizeSlotPk(slot);
    slot.pk = list[(list.indexOf(cur) + 1) % list.length];
    renderTactics();
    showToast("Mevki: " + TAC_POS_TR[slot.pk] + " (" + slot.pk + ")");
  }

  /* Token rozeti: PERDEYE UYLU — genel OVR "?" ise pozisyon OVR da "?";
     görünüyorsa yuvanın MEVKİSİNE GÖRE hesap (kullanıcı: her pozisyonda
     farklı rating). data-pk ile mevki değişiminde rozet tazelenir. */
  function tacShownPosOvr(p, posKey) {
    if (ovrShownVal(p) === "?") return "?";
    return calculateOVRLAtPos(p, posKey);
  }

  /* SLOTLARA OTOMATİK İLK 11 — açgözlü: yuvanın MEVKİSİNDEKİ OVR'a göre en iyi;
     türde uygun yoksa kalanlar içinde yine mevki OVR'ı en iyi olan */
  /* Sakatlık: minor oynanabilir; moderate/serious kadroya alınmaz. */
  function tacInjuryBlocked(p) {
    return !!(p && p.injury && (p.injury.playable === false ||
      p.injury.severity === "moderate" || p.injury.severity === "serious"));
  }
  function tacSuspended(p) {
    return !!(p && p.suspension && p.suspension.matches > 0);
  }
  function tacSelectable(p) { return !!p && !tacInjuryBlocked(p) && !tacSuspended(p) && !p.reserveOnly; }

  function tacAutoPickXI(team, formation) {
    /* Global eşleştirme: önce CAM/CDM gibi özel yuvalar doğru profille dolar,
       sonra kalan yuvalar. Eski sıralı açgözlü seçim 4-2-3-1'de CAM'a defansif
       orta saha bırakıyordu. */
    return tacFillXIFromSet(team, formation, (team.players || []).filter(tacSelectable));
  }

  /* DİZİLİŞ DEĞİŞİNCE: eski ilk 11'i KORUYARAK yeni yuvalara yerleştir.
     Öncelik: eski 11'de ol + mevki uyan > eski 11'de ol > mevki uyan > en iyi kalan.
     Skor POZİSYON OVR'ı iledir (Task 38) — her yuva kendi mevkiinde ölçer.
     Task 39: eski XI AKTİF DURUMDAN okunur (durumlar arası taşınmaz). */
  function tacRefillXI(team, formation) {
    var oldSt = tacStateOf(team);
    var oldXI = (oldSt && oldSt.xi) || [];
    var pool = (team.players || []).filter(tacSelectable);
    var inOld = {};
    oldXI.forEach(function (p) { if (p) inOld[p.name] = true; });
    /* Eski 11'i koruma bonusu KÜÇÜK: rol uyumu her zaman önce gelir. 1000'lik
       eski bonus, 4-3-3'ten 4-2-3-1'e geçerken defansif orta sahayı CAM'da
       tutuyordu. +3 aynı oyuncuları korur, ama yanlış roldeki oyuncuyu gerçek
       10 numaranın önüne geçirmez. */
    return tacFillXIFromSet(team, formation, pool, function (p) {
      return p && inOld[p.name] ? 3 : 0;
    });
  }

  function tacAutoSelectBestXI() {
    if (!tacTeam || tacAvgView || tacEditMode || tacMatchMode) return;
    initTactics(tacTeam);
    var st = tacStateOf(tacTeam);
    if (!st) return;
    var form = tacFormationByName(tacTeam, st.formation);
    if (!form) return;
    var xi = tacAutoPickXI(tacTeam, form);
    if (!xi || xi.filter(Boolean).length < 11) {
      showToast("En iyi 11 kurulamadı — kadroda yeterli oyuncu yok.");
      return;
    }
    st.xi = xi;
    tacSyncXISet(tacTeam, tacTeam.tactics.active);
    /* XI değişti: eski yedek yuvalarında kalanlar XI'ye geçmiş olabilir.
       Yedek listesini kalan oyunculardan yeniden doldur (rezervler hariç). */
    tacRebuildBenchSlots(tacTeam);
    renderTactics();
    showToast("En iyi kadro seçildi — diziliş ve taktik ayarları değişmedi.");
  }

  /* XI TEMİZLİĞİ — transfer/kiralık/akademi hareketleriyle kadrodan çıkan oyuncu
     ilk 11'de hayalet olarak kalmasın: boşalan yuvaya en iyi uygun yedek yazılır.
     Task 39: HER İKİ top durumunun XI'i ayrı ayrı temizlenir. */
  function tacSanitizeXI(team) {
    var tac = team && team.tactics;
    if (!tac || !tac.states) return;
    var inSquad = {};
    /* KADRO ANAHTARI: ada göre değil önce KİMLİĞE göre. Aynı ada sahip iki
       oyuncu varsa isim tek başına yanlış kişiyi kadroda gösteriyordu. */
    function keysOf(p) { return [p.id != null ? "i" + p.id : null, p.name ? "n" + p.name : null]; }
    function memberOf(p, bag) {
      if (!p) return false;
      var ks = keysOf(p);
      return (ks[0] != null && bag[ks[0]]) || (ks[1] != null && bag[ks[1]] && p.id == null);
    }
    (team.players || []).forEach(function (p) {
      if (!p) return;
      if (p.id != null) inSquad["i" + p.id] = true;
      if (p.name) inSquad["n" + p.name] = true;
    });
    ["bizde", "rakipte"].forEach(function (key) {
      var st = tac.states[key];
      if (!st || !st.xi) return;
      var changed = false, hasHole = false;
      for (var i = 0; i < st.xi.length; i++) {
        if (st.xi[i] && (!memberOf(st.xi[i], inSquad) || tacInjuryBlocked(st.xi[i]) || tacSuspended(st.xi[i]) || st.xi[i].reserveOnly)) {
          st.xi[i] = null; changed = true;
        }
        if (!st.xi[i]) hasHole = true;
      }
      if (!changed && !hasHole) return;
      /* CANLI MAÇ: kırmızı kartla boşalan yuva yedekle DOLDURULMAZ (futbol kuralı);
         yuva 11 slotlu şeritte boş gösterilir. */
      if (tacMatchMode && tacMatchCtx && tacMatchCtx.live) return;
      var form = tacFormationByName(team, st.formation);
      if (!form) return;
      var inXI = {};
      st.xi.forEach(function (p) { if (p) { if (p.id != null) inXI["i" + p.id] = true; if (p.name) inXI["n" + p.name] = true; } });
      var bench = (team.players || []).filter(function (p) {
        return !memberOf(p, inXI) && tacSelectable(p);
      }).sort(function (a, b) { return calculateOVRL(b) - calculateOVRL(a); });
      for (var s = 0; s < st.xi.length && bench.length; s++) {
        if (st.xi[s]) continue;
        /* Task 48 — KALECİ YUVASI: boşalan kaleci yuvasına yalnız KALECI yazılır;
           yedekte kaleci yoksa yuva boş kalır (saha oyuncusu kaleci SAYILMAZ —
           eski davranış bi=0 ile en iyi yedeği kaleye yazıyordu) */
        var isGkSlot = form.slots[s] && form.slots[s].k === "gk";
        var bi = -1;
        for (var b = 0; b < bench.length; b++) {
          if (tacSlotKindOf(bench[b]) === form.slots[s].k) { bi = b; break; }
        }
        if (bi === -1) {
          if (isGkSlot) continue;              /* kaleci yoksa yuva BOŞ kalır */
          bi = 0;                              /* saha yuvasında en iyi yedek doldurur */
        }
        st.xi[s] = bench.splice(bi, 1)[0];
      }
    });
  }

  /* Yedek listesi: AKTİF DURUMUN ilk 11 dışındakiler OVR'a göre; ilk 10 YEDEK, gerisi REZERV */
  function tacBenchOf(team) {
    var st = tacStateOf(team);
    var xi = (st && st.xi) || [];
    var inXI = {};
    xi.forEach(function (p) { if (p) inXI[p.name] = true; });
    return (team.players || []).filter(function (p) { return p && !inXI[p.name]; })
      .sort(function (a, b) {
        var ra = a.reserveOnly ? 1 : 0, rb = b.reserveOnly ? 1 : 0;
        if (ra !== rb) return ra - rb;
        return calculateOVRL(b) - calculateOVRL(a);
      });
  }

  /* KULLANICININ YEDEK SIRASI (#M15 — kullanıcı: "rezervlerdeki oyuncuyu
     yedeğe çekince çıkardığımız oyuncunun yerine yedeğe geçmiyor düzelt"):
     team.benchOrder dizisi varsa yedek listesi BU SIRAYLA kurulur. Rezervden
     yedek satırına sürüklenen oyuncu hedef sıraya oturur, o sıranın eski
     sahibi listeye geri düşer (maxSub dışında kalırsa REZERV bölümünde görünür).
     benchOrder'daki XI'daki / giden oyuncular sessizce elenir. */
  function tacBenchOrdered(team) {
    var base = tacBenchOf(team);
    var ord = team && Array.isArray(team.benchOrder) ? team.benchOrder : null;
    if (!ord || !ord.length) return base;
    var byId = {};
    base.forEach(function (p) { if (p) byId[String(p.id)] = p; });
    var out = [];
    ord.forEach(function (id) {
      var p = byId[String(id)];
      if (p) { out.push(p); delete byId[String(id)]; }
    });
    /* sıraya hiç girmemiş oyuncular (yeni transfer, terfi edilen rezerv…)
       varsayılan sıradaki konumlarına göre sona eklenir */
    base.forEach(function (p) { if (p && byId[String(p.id)]) out.push(p); });
    return out;
  }

  /* SABİT YEDEK YUVALARI — kullanıcı: "yedek bir oyuncuyu rezerve koyunca
     yerine oyuncu gelmesin, yedek 9 örn BOŞ yazsın; oraya rezerv oyuncu
     koyabilelim". Yedek listesi artık 15 sabit yuvadır; ilk 10 yuva normal
     maçta, 15 yuva hazırlık turnuvasında görünür. Boş yuva BOŞ kalır. */
  var TAC_BENCH_CAP = 15;
  var TAC_BENCH_SUB = 10;
  /* Ligde 10, hazırlık turnuvasında 15 yedek yuvası görünür. Görünmeyen
     yuvalar kadroda saklı kalmasın: normal modda 11-15 boşaltılır, oyuncu
     rezerv listesine döner. */
  function tacBenchVisibleCount() {
    if (!tacMatchMode || !tacMatchCtx) return TAC_BENCH_SUB;
    var n = Number(tacMatchCtx.maxSub) || TAC_BENCH_SUB;
    return Math.max(1, Math.min(TAC_BENCH_CAP, n));
  }

  /* Yedek yuvalarını (15) ve yuvalara girmeyen rezervleri döndürür.
     Eski kayıtlarda benchSlots yoksa mevcut sıradan ilk 15 kişi yerleşir. */
  function tacBenchLayout(team) {
    if (!team) return { slots: [], rest: [], all: [] };
    var cap = TAC_BENCH_CAP;
    var all = tacBenchOrdered(team);
    var byId = {};
    all.forEach(function (p) { if (p) byId[String(p.id)] = p; });
    var visible = tacBenchVisibleCount();
    var raw = Array.isArray(team.benchSlots) ? team.benchSlots.slice(0, cap) : null;
    if (!raw) {
      raw = [];
      var initial = all.filter(function (p) { return !p.reserveOnly; });
      /* Yeni kariyerde yalnız GÖRÜNEN yuvalar dolar; kalan oyuncular rezerv
         listesinde kalır. Hazırlıkta 15 yuva da başlangıçta değerlendirilir. */
      for (var k = 0; k < cap; k++) raw.push(k < visible && initial[k] ? String(initial[k].id) : null);
      team.benchSlots = raw.slice();
    } else {
      while (raw.length < cap) raw.push(null);
      if (raw.length > cap) raw.length = cap;
    }
    var slots = [];
    var used = {};
    for (var i = 0; i < cap; i++) {
      var ref = raw[i];
      var id = ref && typeof ref === "object" ? ref.id : ref;
      var p = id == null || id === "" ? null : (byId[String(id)] || null);
      if (p && used[String(p.id)]) p = null;
      if (p) used[String(p.id)] = true;
      slots.push(i < visible ? p : null);
    }
    /* Görünen yedek yuvaları tamamen boş kaldıysa (ör. sakat/ceza dönüşü),
       rezerv olmayan uygun oyuncuları otomatik yerleştir; 11-15 yuvalarını silme. */
    if (!tacMatchMode) {
      var filledVis = slots.slice(0, visible).filter(Boolean).length;
      if (filledVis === 0) {
        var elig = all.filter(function (q) { return q && !q.reserveOnly && !used[String(q.id)]; });
        var ei = 0;
        for (var vi = 0; vi < visible && ei < elig.length; vi++) {
          if (!slots[vi]) {
            slots[vi] = elig[ei];
            used[String(elig[ei].id)] = true;
            raw[vi] = String(elig[ei].id);
            ei++;
          }
        }
      }
      team.benchSlots = raw.map(function (r, idx) {
        if (idx < visible) return slots[idx] ? String(slots[idx].id) : null;
        return r != null && r !== "" ? String(typeof r === "object" ? r.id : r) : null;
      });
    }
    var rest = all.filter(function (p) { return p && !used[String(p.id)]; });
    return { slots: slots, rest: rest, all: all };
  }

  /* EN İYİ KADRO sonrası yedek yuvalarını yeniden kur: XI'ye giren oyuncunun
     eski yedek yuvası boş kalıyordu. Mevcut yedek sırası korunur; yalnız
     rezerv olmayan oyuncular görünen yuvalara yerleşir. */
  function tacRebuildBenchSlots(team) {
    if (!team) return;
    var cap = TAC_BENCH_CAP;
    var visible = tacBenchVisibleCount();
    var all = tacBenchOrdered(team) || [];
    var eligible = all.filter(function (p) { return p && !p.reserveOnly; });
    var byId = {};
    eligible.forEach(function (p) { if (p && p.id != null) byId[String(p.id)] = p; });
    var current = Array.isArray(team.benchSlots) ? team.benchSlots : [];
    var next = [];
    var used = {};
    for (var i = 0; i < cap; i++) { next.push(null); }
    for (var j = 0; j < visible; j++) {
      var ref = current[j];
      var id = ref && typeof ref === "object" ? ref.id : ref;
      if (id != null && id !== "" && byId[String(id)] && !used[String(id)]) {
        next[j] = String(id);
        used[String(id)] = 1;
      }
    }
    var pool = eligible.filter(function (p) { return !used[String(p.id)]; });
    var pi = 0;
    for (var k = 0; k < visible; k++) {
      if (next[k]) continue;
      while (pi < pool.length && used[String(pool[pi].id)]) pi++;
      if (pi >= pool.length) break;
      next[k] = String(pool[pi].id);
      used[String(pool[pi].id)] = 1;
      pi++;
    }
    team.benchSlots = next;
  }

  /* ============================================================
     5) EKRAN
     ============================================================ */
  function tacSetPhaseFormation(team, phase, formationName, opts) {
    if (!team || (phase !== "bizde" && phase !== "rakipte")) return null;
    opts = opts || {};
    initTactics(team);
    var st = team.tactics.states[phase];
    if (!st) return null;
    var form = tacFormationByName(team, formationName);
    if (!form) return null;
    var players = (st.xi || []).filter(Boolean);
    if (players.length !== 11) players = tacAutoPickXI(team, form);
    var sameForm = st.formation === form.name && st.xi && st.xi.length === 11;
    st.formation = form.name;
    /* Aynı dizilişte manuel yuvalar AYNEN korunur */
    st.xi = sameForm ? st.xi.slice() : tacFillXIFromSet(team, form, players);
    if (opts.template) st.template = opts.template;
    if (opts.vals) st.tplSettings[st.template] = opts.vals;
    tacSyncXISet(team, phase);
    if (tacTeam === team) { tacFormIdx = tacFormationIndexOf(st.formation, tacFormationList(team)); renderTactics(); }
    return st;
  }

  function tacSetPhaseTactics(team, phase, template, vals) {
    if (!team || (phase !== "bizde" && phase !== "rakipte")) return null;
    initTactics(team);
    var st = team.tactics.states[phase];
    if (!st) return null;
    st.template = template || st.template;
    if (vals) st.tplSettings[st.template] = vals;
    if (tacTeam === team) renderTactics();
    return st;
  }

  function openTacticsScreen(opts) {
    if (!tacMarkupReady) { tacPendingOpen = true; return; }
    opts = opts || {};
    tacReturnCb = typeof opts.onClose === "function" ? opts.onClose : null;
    tacMatchMode = false;
    tacMatchCtx = null;
    tacMatchHeader(false);
    var team = selectedTeam();
    if (!team) { showToast("Henüz bir takım seçmedin!"); return; }
    initTactics(team);
    tacSyncShared(team, "bizde");
    tacSanitizeXI(team);
    tacTeam = team;
    if (tacEditMode) tacExitEdit(false);
    tacAvgView = false;      /* tahta her açılışta aktif durumda başlar */
    tacArmbandMode = null;
    tacArmbandSync();
    /* Task 44 — ŞABLON PANELİ: tahtaya HER girişte kapalı başlar (kullanıcı:
       "taktik tahtasına gelince taktik şablonu açık unutulduysa tekrar açılıyor
       düzelt") — açık bırakılıp çıkılsa bile sonraki giriş temizdir */
    if (tacTplPanelOpen) tacToggleTplPanel(false);
    tacFormIdx = tacFormationIndexOf(tacStateOf(team).formation, tacFormationList(team));
    renderTactics();
    showScreen("tacticsScreen");
    setTimeout(function () {
      if (tacBenchScrollObj) tacBenchScrollObj.refresh();
      if (tacSettingsScrollObj) tacSettingsScrollObj.refresh();
    }, 60);
    setTimeout(function () {
      if (tacBenchScrollObj) tacBenchScrollObj.refresh();
      if (tacSettingsScrollObj) tacSettingsScrollObj.refresh();
    }, 400);
  }

  /* ============================================================
     MAÇ MODU — ANA TAHTANIN BİREBİR AYNISI, TAKIM KOPYASINDA
     (kullanıcı: "kaynaklar kısmındaki taktik tahtası klasöründen
     kopyala verileri … farklı bir şey olmasın … sonra değişiklik için
     modifiye et"). Ana takımın team.tactics'i ASLA değişmez.
     ============================================================ */
  function tacMatchCloneTeam(team, override) {
    var clone = {};
    for (var k in team) if (Object.prototype.hasOwnProperty.call(team, k)) clone[k] = team[k];
    clone.players = (team.players || []).slice();
    if (Array.isArray(team.benchSlots)) clone.benchSlots = team.benchSlots.slice();
    if (Array.isArray(team.benchOrder)) clone.benchOrder = team.benchOrder.slice();
    clone.tactics = JSON.parse(JSON.stringify(override || team.tactics || {}));
    ["bizde", "rakipte"].forEach(function (ph) {
      var st = clone.tactics.states && clone.tactics.states[ph];
      if (!st) return;
      st.xi = (st.xi || []).map(function (x) {
        if (!x) return null;
        var id = x.id, nm = x.name;
        for (var i = 0; i < clone.players.length; i++) {
          var q = clone.players[i];
          if ((id != null && String(q.id) === String(id)) || (nm && q.name === nm)) return q;
        }
        return null;
      });
    });
    return clone;
  }

  function tacMatchPlayerById(team, id) {
    if (id == null) return null;
    var list = (team && team.players) || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i];
    return null;
  }

  function tacMatchHeader(on) {
    var titleEl = document.querySelector("#tacticsScreen .sub-title");
    if (titleEl) titleEl.textContent = on ? "MAÇ TAKTİK TAHTASI" : "TAKTİK TAHTASI";
    var subN = (tacMatchCtx && tacMatchCtx.maxSub) || 10;
    var hint = $("tacDragHint");
    if (hint) {
      hint.textContent = on
        ? (tacMatchCtx && tacMatchCtx.live
          ? "MAÇ MODU · Sahadaki 11 + " + subN + " yedek. Oyuna girenler kilitli — çıkarılamaz. Değişiklikler maç bitince silinir."
          : "MAÇ MODU · Ana tahtanın kopyası — değişiklikler ana oyuna yazılmaz.")
        : "";
      hint.style.display = on ? "" : "none";
    }
  }

  function openForMatch(opts) {
    opts = opts || {};
    var team = opts.team;
    if (!team) { showToast("Maç taktiği için takım verisi yok."); return false; }
    if (!tacMarkupReady) { showToast("Taktik tahtası hazır değil — tekrar dene."); return false; }
    var clone = tacMatchCloneTeam(team, opts.override);
    /* MAÇ MODU ve bağlam, XI sanitizasyonundan ÖNCE kurulmalı:
       tacSanitizeXI canlı maçta boşalan yuvayı yedekle doldurmamalı
       (kırmızı kartla 10 kişi kalan takım tahtada 11 gösterilmiyordu). */
    tacMatchMode = true;
    /* maxSub: maç köprüsünden gelir — ligde 10, hazırlık turnuvasında 15
       (kullanıcı: "10 yedek alabilelim artık 7 yerine hazırlık turnuvalarında 15"). */
    tacMatchCtx = { live: !!opts.live, maxSub: opts.maxSub || 10, subLimit: opts.subLimit || 0, subCount: 0, extraTimeSub: !!opts.extraTimeSub, lockedIds: (opts.lockedIds || []).slice(), unavailableIds: (opts.unavailableIds || []).slice(), injuredIds: (opts.injuredIds || []).slice(), onClose: opts.onClose || null };
    initTactics(clone);
    tacSyncShared(clone, "bizde");

    /* CANLI MAÇ: sahadaki gerçek XI (slot sırasıyla) ve oyuna girenler.
       İlk açılışta XI doğrudan motordan alınır; yeniden açılışta kullanıcının
       tahtada yaptığı düzenlemeler korunur, yalnız yeni girenler eklenir. */
    var activeSt = tacStateOf(clone);
    if (opts.liveXI && opts.liveXI.length && activeSt) {
      if (!opts.override) {
        activeSt.xi = opts.liveXI.map(function (id) { return tacMatchPlayerById(clone, id); });
      } else {
        (opts.lockedIds || []).forEach(function (id) {
          var already = (activeSt.xi || []).some(function (p) { return p && String(p.id) === String(id); });
          if (already) return;
          var idx = -1;
          for (var i = 0; i < opts.liveXI.length; i++) {
            if (opts.liveXI[i] != null && String(opts.liveXI[i]) === String(id)) { idx = i; break; }
          }
          var pl = tacMatchPlayerById(clone, id);
          if (!pl) return;
          if (idx >= 0 && activeSt.xi && idx < activeSt.xi.length) activeSt.xi[idx] = pl;
          else if (activeSt.xi) {
            for (var j = 0; j < activeSt.xi.length; j++) if (!activeSt.xi[j]) { activeSt.xi[j] = pl; break; }
          }
        });
      }
    }
    /* Canlı XI değiştiyse (oyuncu değişikliği/kırmızı kart) karşı fazın
       oyuncu seti de aynı 11'e hizalanır; karşı fazın KENDİ dizilişi korunur. */
    tacSyncXISet(clone, clone.tactics.active);
    tacSanitizeXI(clone);

    /* MAÇ KADROSU = 11 + yedek (ligde 10, hazırlıkta 15). Canlı maçta motor
       kadrosu birebir kullanılır; maç öncesinde aktif XI + seçilen yedekler alınır. */
    /* CANLI maçta motorun squadIds listesi birebir korunur. Maç ÖNCESİNDE
       ise tüm kadro tutulur: boş yedek yuvalarına rezervden oyuncu konabilsin
       (özellikle 15 yedekli hazırlık turnuvası). Aksi halde clone.players
       yalnız 11+10'a indiriliyor, 5 boş yuva doldurulamıyordu. */
    var keep = null;
    if (opts.squadIds && opts.squadIds.length) {
      keep = {};
      opts.squadIds.forEach(function (id) { if (id != null) keep[String(id)] = true; });
    }
    if (keep) clone.players = (clone.players || []).filter(function (p) { return keep[String(p.id)]; });
    ["bizde", "rakipte"].forEach(function (ph) {
      var st = clone.tactics.states && clone.tactics.states[ph];
      if (!st) return;
      st.xi = (st.xi || []).map(function (x) { return x ? tacMatchPlayerById(clone, x.id) : null; });
    });
    tacSanitizeXI(clone);

    tacReturnCb = null;
    tacTeam = clone;
    if (tacEditMode) tacExitEdit(false);
    tacAvgView = false;
    if (tacTplPanelOpen) tacToggleTplPanel(false);
    tacMatchHeader(true);
    tacFormIdx = tacFormationIndexOf(tacStateOf(clone).formation, tacFormationList(clone));
    renderTactics();
    showScreen("tacticsScreen");
    setTimeout(function () {
      if (tacBenchScrollObj) tacBenchScrollObj.refresh();
      if (tacSettingsScrollObj) tacSettingsScrollObj.refresh();
    }, 60);
    setTimeout(function () {
      if (tacBenchScrollObj) tacBenchScrollObj.refresh();
      if (tacSettingsScrollObj) tacSettingsScrollObj.refresh();
    }, 400);
    return true;
  }

  function closeForMatch() {
    var cb = tacMatchCtx && tacMatchCtx.onClose;
    var wasLive = !!(tacMatchCtx && tacMatchCtx.live);
    var team = tacTeam;
    tacMatchMode = false;
    tacMatchCtx = null;
    tacTeam = null;
    tacMatchHeader(false);
    if (cb) cb({ team: team, applied: !wasLive });
    else showScreen("dashboardScreen");
  }

  /* Faz verisini ID'lerle döndür — motor tarafı (mac-motoru) kullanır */
  function tacPhaseVals(team, phase) {
    if (!team || !team.tactics || !team.tactics.states || !team.tactics.states[phase]) return null;
    initTactics(team);
    var st = team.tactics.states[phase];
    var form = tacFormationByName(team, st.formation) || tacFormationList(team)[0];
    var vals = tacTemplateValsOf(team, phase, st.template);
    var xiIds = (st.xi || []).map(function (p) { return p ? p.id : null; });
    return {
      formation: st.formation,
      slots: form && form.slots ? form.slots.map(function (s) {
        return { k: s.k, x: s.x, y: s.y, pk: s.pk || tacDefaultPkOfSlot(s) };
      }) : null,
      template: st.template,
      vals: Object.assign({}, vals),
      xiIds: xiIds
    };
  }

  function tacMatchPlan(team) {
    if (!team) return null;
    initTactics(team);
    return {
      active: team.tactics.active || "bizde",
      bizde: tacPhaseVals(team, "bizde"),
      rakipte: tacPhaseVals(team, "rakipte"),
      custom: tacCustomOf(team)
    };
  }

  function tacBenchIds(team) {
    if (!team) return [];
    initTactics(team);
    /* KULLANICININ KURDUĞU SABİT YUVALAR esas alınır. Boş yuva boş kalır:
       rezervden otomatik doldurma YOK (kullanıcı talebi). İlk 10 yedek
       sahaya gider; hazırlık turnuvasında motor kalan yuvaları da kullanır. */
    var layout = tacBenchLayout(team);
    /* Hazırlık turnuvasında maç köprüsü maxSub=15 verir; ligde 10. */
    var cap = tacBenchVisibleCount();
    var ids = [];
    for (var i = 0; i < layout.slots.length && ids.length < cap; i++) {
      if (layout.slots[i]) ids.push(layout.slots[i].id);
    }
    return ids;
  }

  /* ---------- TAKTİK SİNERJİSİ DAİRESİ (Task 41 — kullanıcı:
     "oyuncuların özelliğine göre taktik sinerjisi olsun numaranın sağında
     bir daire içinde ne kadar uyumluysa o kadar dolu olsun") ----------
     ovrl.js tacticalSynergy: {v, mevki, oz, tak} — v 0-100.
     Daire doluluğu v/100; renk bantları: ≥80 yeşil, ≥60 limon,
     ≥40 amber, altı kırmızı. data-tip ile KIRILIMI açılır. ---------- */
  var SYN_R = 8, SYN_C = (2 * Math.PI * 8);   /* SVG daire çevresi ≈ 50.27 */

  function tacEscAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function tacSynCls(v) {
    return v >= 80 ? "syn-g" : v >= 60 ? "syn-l" : v >= 40 ? "syn-a" : "syn-r";
  }

  function tacSynVerdict(v) {
    return v >= 80 ? "tam uyum"
      : v >= 60 ? "iyi uyum"
      : v >= 40 ? "orta uyum"
      : "zayıf uyum — mevki ya da şablonu değiştirmeyi düşün";
  }

  function tacSynTipHtml(p, posKey, tplName, syn) {
    return 'data-tip="TAKTİK SİNERJİSİ %' + syn.v + '\n' +
      'Mevki uyumu %' + syn.mevki + ' · Özellik uyumu %' + syn.oz + ' · Taktik uyumu %' + syn.tak + '\n' +
      tacEscAttr(posKey) + ' · ' + tacEscAttr(tplName) + " — " + tacSynVerdict(syn.v) + '"';
  }

  function tacSynRingHtml(p, posKey, tplKey, tplName) {
    var syn = tacticalSynergy(p, posKey, tplKey);
    var dash = (syn.v / 100 * SYN_C).toFixed(1);
    return '<span class="tac-syn ' + tacSynCls(syn.v) + '" ' +
      tacSynTipHtml(p, posKey, tplName, syn) +
      ' aria-label="Taktik sinerjisi %' + syn.v + '">' +
      '<svg viewBox="0 0 20 20"><circle class="syn-bg" cx="10" cy="10" r="' + SYN_R + '"></circle>' +
      '<circle class="syn-fg" cx="10" cy="10" r="' + SYN_R + '" stroke-dasharray="' + dash + ' ' + SYN_C.toFixed(2) + '"></circle></svg>' +
      '</span>';
  }

  /* MORAL YÜZÜ — 20 faktörlü değerin 5 kademesi; token ve yedek satırında. */
  function tacMoraleFaceHtml(p, compact) {
    if (!p || !B.moraleInfo) return "";
    var info = B.moraleInfo(p, tacTeam);
    if (!info) return "";
    var tip = B.moraleTip ? B.moraleTip(p, tacTeam) : ("MORAL: " + info.value + "/100 · " + info.label);
    var art = info.moodSvg || ('<img src="' + tacEscAttr(info.mood) + '" alt="' + tacEscAttr(info.label) + '" draggable="false">');
    return '<span class="tac-morale' + (compact ? " tac-morale-sm" : "") + '" style="border-color:' + tacEscAttr(info.color || "#f4d35e") + '" data-tip="' + tacEscAttr(tip) + '">' +
      art + '</span>';
  }

  function tacEnergyVal(p) {
    if (!p) return 100;
    if (tacMatchMode && tacMatchCtx && typeof tacMatchCtx.energyOf === "function") {
      var me = tacMatchCtx.energyOf(p);
      if (typeof me === "number") return Math.max(0, Math.min(100, Math.round(me)));
    }
    var v = (B && typeof B.conditionOf === "function") ? B.conditionOf(p) : (typeof p.condition === "number" ? p.condition : 100);
    return Math.max(0, Math.min(100, Math.round(v)));
  }
  function tacEnergyColor(v) {
    return v >= 75 ? "#2ee07f" : (v >= 50 ? "#fbbf24" : "#ff5a5a");
  }
  function tacEnergyBarHtml(p, compact) {
    var v = tacEnergyVal(p);
    var col = tacEnergyColor(v);
    return '<span class="' + (compact ? "tac-b-energy" : "tac-energy-bar") + '" data-tip="ENERJİ: %' + v + '"><i style="width:' + v + '%;background:' + col + '"></i></span>';
  }
  function tacTokenHtml(p, posKey, tplKey, tplName, editMode, locked) {
    var ovr = tacShownPosOvr(p, posKey);
    /* Task 44: düzenleme modunda rozet MEVKİYİ anlatır — tıkla → döngü */
    var posTip = editMode
      ? 'data-tip="MEVKİ: ' + (TAC_POS_TR[posKey] || posKey) + ' (' + posKey + ')\nTıkla: mevkii değiştir — bu satırda döner\nOVR bu mevkideki ratingdir" '
      : 'data-tip="POZİSYON OVR' + '\nOyuncunun BU mevkideki ratingi — kendi doğal mevkisinde kadro OVR\'ıyla aynı görünür." ';
    return playerPhotoImg(p, "tac-photo") +
      tacMoraleFaceHtml(p) +
      (locked ? '<span class="tac-lock" data-tip="Oyuna girdi — maç içinde çıkarılamaz"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg></span>' : "") +
      '<span class="tac-nmrow">' +
      (B.armbandHtml ? B.armbandHtml(tacTeam, p, true) : "") +
      '<span class="tac-name">' + p.name + '</span>' +
      (B.isLicensed && !B.isLicensed(tacTeam, p) ? '<span class="tac-armband lic" data-tip="Turnuva lisansı yok — lig maçında oynayamaz">L</span>' : "") +
      '<span class="tac-ovr ' + ovrBadgeCls(ovr) +
      '" ' + posTip + '>' + ovr + '</span></span>' +
      '<span class="tac-botrow">' +
      (editMode ? '<span class="tac-role-tag" data-tip="Mevki: ' + (TAC_POS_TR[posKey] || posKey) + ' — tıkla ve değiştir">' + posKey + '</span>' : '') +
      '<span class="tac-num">' + (p.jersey_number || "-") + '</span>' +
      tacEnergyBarHtml(p, false) +
      tacSynRingHtml(p, posKey, tplKey, tplName) + '</span>';
  }

  function tacIsUnavailable(p) {
    if (!p) return false;
    if (tacInjuryBlocked(p) || tacSuspended(p)) return true;
    if (!tacMatchMode || !tacMatchCtx || !tacMatchCtx.live) return false;
    return (tacMatchCtx.unavailableIds || []).some(function (id) { return String(id) === String(p.id); });
  }

  /* SAKAT NEDENLİ ÇIKIŞ — kullanıcı: "oyuncu sakatlanınca yanında çıktı
     yazmasın sakat yazsın". Canlı maç bağlamında sakatlık nedeniyle oyundan
     çıkan oyuncu yedek listesinde "ÇIKTI" yerine "SAKAT" etiketi alır. */
  function tacIsInjuredOff(p) {
    if (!p || !tacMatchMode || !tacMatchCtx || !tacMatchCtx.live) return false;
    return (tacMatchCtx.injuredIds || []).some(function (id) { return String(id) === String(p.id); });
  }

  function tacInjuryTip(p) {
    /* SAKAT 2: hover'da sakatlığın NE olduğu (label) + süre bilgisi */
    if (!p || !p.injury || !(p.injury.daysLeft > 0)) return "Sakatlık nedeniyle oyundan çıktı";
    var lbl = p.injury.label || p.injury.type || "Sakatlık";
    var sev = p.injury.severity === "minor" ? "hafif — oynama riski var" : p.injury.severity === "heavy" ? "ağır" : "orta";
    return lbl + " (" + sev + ") · yaklaşık " + p.injury.daysLeft + " gün";
  }
  function tacBenchRowHtml(p, unavailable) {
    var ovr = ovrShownVal(p);
    var injTag = (p.injury && p.injury.severity)
      ? '<span class="tac-b-tag out" title="' + tacInjuryTip(p).replace(/"/g, "") + '">' + (p.injury.severity === "minor" ? 'RİSKLİ' : 'SAKAT') +
        (p.injury.daysLeft ? ' · ' + p.injury.daysLeft + 'G' : '') + '</span>'
      : '';
    var susTag = tacSuspended(p)
      ? '<span class="tac-b-tag out">CEZALI' + (p.suspension.matches ? ' · ' + p.suspension.matches + 'M' : '') + '</span>'
      : '';
    /* REZERV oyuncu "YENİ" etiketi almaz — bu etiket yalnızca rezerv durumunu
       yansıtıyordu ve transferle gelen oyuncular yanlışlıkla yeni görünüyordu. */
    var newTag = '';
    var licTag = (B.isLicensed && !B.isLicensed(tacTeam, p))
      ? '<span class="tac-b-tag lic" data-tip="Turnuva lisansı yok — lig maçında oynayamaz, hazırlıkta oynar">LİSANSSIZ</span>'
      : '';
    /* SAKAT 2: maç içi sakatlık çıkışı VE maç dışı sakat oyuncu — ikisi de
       'ÇIKTI' değil 'SAKAT' etiketi alır; hover'da sakatlık bilgisi çıkar. */
    var isSakat = tacIsInjuredOff(p) || (!tacSuspended(p) && p.injury && p.injury.daysLeft > 0);
    var offTag = susTag || (isSakat
      ? '<span class="tac-b-tag out" title="' + tacInjuryTip(p).replace(/"/g, "") + '">SAKAT' + (p.injury && p.injury.daysLeft > 0 ? ' · ' + p.injury.daysLeft + 'G' : '') + '</span>'
      : '<span class="tac-b-tag out">ÇIKTI</span>');
    return '<span class="tac-b-photo-wrap">' + playerPhotoImg(p, "tac-photo-sm") + tacMoraleFaceHtml(p, true) + '</span>' +
      '<span class="tac-b-info"><span class="tac-b-name">' +
      (B.armbandHtml ? B.armbandHtml(tacTeam, p, true) : "") + '<span class="tac-b-name-txt">' + p.name + '</span></span>' +
      '<span class="tac-b-meta">' + (p.position_detail || p.position || "-") + ' · ' + (p.age || "-") + ' yaş</span>' + tacEnergyBarHtml(p, true) + '</span>' +
      licTag +
      (unavailable ? offTag : (susTag || injTag || newTag)) +
      '<span class="tac-b-ovr ' + ovrBadgeCls(ovr) + '">' + ovr + '</span>' +
      '<span class="tac-b-num">' + (p.jersey_number || "-") + '</span>';
  }

  /* Kalıcı saha elementleri: 11 ipucu + 11 token SADECE BİR KEZ kurulur.
     Sonraki çizimlerde yalnız konum/icerik güncellenir → CSS geçişi
     tokenları yeni dizilişe YUMUŞAKCA kaydırır (sert geçiş yok). */
  function tacEnsurePitchBits() {
    var pitch = $("tacPitch");
    if (tacTokens.length) return pitch;
    for (var s = 0; s < 11; s++) {
      var hint = document.createElement("div");
      hint.className = "tac-slot-hint";
      pitch.appendChild(hint);
      tacHints.push(hint);
      var tk = document.createElement("div");
      tk.className = "tac-token";
      tk.setAttribute("data-si", s);
      pitch.appendChild(tk);
      tacTokens.push(tk);
    }
    return pitch;
  }

  function renderTactics() {
    if (!tacTeam || !tacMarkupReady) return;
    initTactics(tacTeam);
    tacSyncShared(tacTeam, tacTeam.tactics.active);
    tacSanitizeXI(tacTeam);
    var tac = tacTeam.tactics;
    var st = tacStateOf(tacTeam);
    if (!st) return;
    tacEnsurePitchBits();

    /* ---- Task 40: HER İKİSİNDE — oyuncular iki durumun ORTALAMASINDA ---- */
    if (tacAvgView) { tacRenderAvg(); return; }

    var list = tacFormationList(tacTeam);
    var idx = tacFormationIndexOf(st.formation, list);
    var form = list[idx];
    tacFormIdx = idx;
    if (!tacEditMode) st.formation = form.name;
    if (!st.xi || st.xi.length !== form.slots.length) st.xi = tacRefillXI(tacTeam, form);

    var slots = tacEditMode ? tacEditSlots : form.slots;
    var tpl = tacTemplateOf(st.template);   /* sinerji dairesi + şablon çipi */

    for (var s = 0; s < 11; s++) {
      var slot = slots[s];
      /* Task 40 — ANLIK OVR: düzenleme modunda yuva türü YERLEŞİMDEN canlı
         hesaplanır; oyuncu başka banda sürüklenince rozet HEMEN düşer/yükselir
         (kullanıcı: "özel diziliş yaparken ovr'lar oyuncuların anlık düşmüyor") */
      if (tacEditMode) {
        slot.k = tacKindFromY(slot.y, slot.x);
        tacNormalizeSlotPk(slot); /* Task 44: bant değiştiyse pk yerleşim varsayılanına döner */
      }
      var hint = tacHints[s];
      var tk = tacTokens[s];
      hint.style.left = slot.x + "%";
      hint.style.top = slot.y + "%";
      /* Task 44: düzenleme modunda bölme MEVKİYİ gösterir (CDM/CB/ST…) —
         normal modda bant adı (DF/MF/W/FW/GK) kalır */
      hint.textContent = tacEditMode ? tacPosKeyOfSlot(slot) : slot.k.toUpperCase();
      var p = st.xi[s];
      if (p) {
        hint.classList.add("off"); /* dolu yuvada bölme GİZLENİR */
        /* Task 40: ortalama görünüm kalıntılarını temizle */
        tk.classList.remove("avg");
        tk.removeAttribute("data-avg");
        tk.removeAttribute("data-avgkey");
        tk.removeAttribute("data-avgn");
        tk.style.display = "";
        tk.style.left = slot.x + "%";
        tk.style.top = slot.y + "%";
        tk.setAttribute("data-si", s);
        var pk = tacPosKeyOfSlot(slot);
        var tplKey = st.template;
        var tplName = tpl.name;
        var locked = true;
        if (!tacMatchMode || !tacMatchCtx || !tacMatchCtx.live) locked = false;
        else {
          locked = (tacMatchCtx.lockedIds || []).some(function (id) { return String(id) === String(p.id); });
        }
        tk.classList.toggle("tac-locked", locked);
        /* data-pid (oyuncu) / data-pk (mevki) / data-sk (mevki+şablon) değişirse
           içerik tazelenir — sinerji dairesi şablon değişiminde de canlı kalır */
        var bandKey = (p.id === tacTeam.captainId ? "c" : (p.id === tacTeam.viceCaptainId ? "v" : ""));
        var licKey = (B.isLicensed && !B.isLicensed(tacTeam, p)) ? "u" : "";
        var sk = p.name + "|" + pk + "|" + tplKey + (tacEditMode ? "|e" : "") + (locked ? "|l" : "") + "|" + bandKey + "|" + licKey + "|" + tacEnergyVal(p);
        if (tk.getAttribute("data-pid") !== p.name || tk.getAttribute("data-pk") !== pk || tk.getAttribute("data-sk") !== sk) {
          tk.setAttribute("data-pid", p.name);
          tk.setAttribute("data-pk", pk);
          tk.setAttribute("data-sk", sk);
          tk.innerHTML = tacTokenHtml(p, pk, tplKey, tplName, tacEditMode, locked);
          tacBindDrag(tk, { type: "slot", idx: s });
          tk.classList.remove("pulse");
          void tk.offsetWidth;
          tk.classList.add("pulse");
        }
      } else {
        hint.classList.remove("off");
        tk.style.display = "none";
        tk.classList.remove("tac-locked");
      }
    }

    renderBench(true);

    /* Bar + başlık + dash önizleme */
    $("tacFormBtn").textContent = form.name;
    var tplLabel = tacTemplateLabelOf(tacTeam, tacTeam.tactics.active, st);
    $("tacTemplateBtn").innerHTML = tplLabel.toUpperCase() +
      ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    $("tacHeadPill").textContent = (tacMatchMode ? "MAÇ MODU · " : "") + form.name + " · " + tplLabel.toUpperCase();
    var autoBtn = $("tacAutoXI");
    if (autoBtn) {
      autoBtn.style.display = tacMatchMode ? "none" : "";
      autoBtn.disabled = !!(tacAvgView || tacEditMode);
    }
    renderDashTacticsPreview();
    /* Liste yüksekliği değiştiyse (ör. EN İYİ KADRO sonrası) kaydırma
       ölçüsünü tazele; sürükleme otomatik kaydırması doğru sınırı bilsin. */
    if (tacBenchScrollObj) {
      requestAnimationFrame(function () {
        if (tacBenchScrollObj) tacBenchScrollObj.refresh();
      });
    }
  }

  /* ---------- YEDEK LİSTESİ ÇİZİMİ (normal + ortalama görünüm ortak).
     Task 40: ortalama görünümde sürükleme kapalı → bindDrag=false ---------- */
  function renderBench(bindDrag) {
    var layout = tacBenchLayout(tacTeam);
    var slots = layout.slots;
    var rest = layout.rest;
    var all = layout.all;
    var benchList = $("tacBenchList");
    var resList = $("tacReserveList");
    benchList.innerHTML = "";
    resList.innerHTML = "";
    /* Lig maçında 10, hazırlık turnuvasında 15 yedek yuvası gösterilir.
       Yuvalar SABİTTİR: boşalan yuva BOŞ kalır, alttaki oyuncular yukarı kaymaz. */
    var maxSub = tacBenchVisibleCount();
    var filled = 0;
    var i2, row;
    tacBenchRefs = [];
    for (i2 = 0; i2 < TAC_BENCH_CAP; i2++) tacBenchRefs.push(slots[i2] || null);
    for (i2 = 0; i2 < maxSub; i2++) {
      row = document.createElement("div");
      var p = slots[i2];
      if (!p) {
        row.className = "tac-bench-row tac-empty";
        row.setAttribute("data-bi", i2);
        row.innerHTML = '<span class="tac-empty-label">BOŞ</span>';
        benchList.appendChild(row);
        continue;
      }
      filled++;
      var off = tacIsUnavailable(p);
      row.className = "tac-bench-row" + (off ? " tac-out" : "");
      row.setAttribute("data-bi", i2);
      row.innerHTML = tacBenchRowHtml(p, off);
      benchList.appendChild(row);
      if (bindDrag && !off) tacBindDrag(row, { type: "bench", idx: i2 });
    }
    for (i2 = 0; i2 < rest.length; i2++) {
      row = document.createElement("div");
      var offR = tacIsUnavailable(rest[i2]);
      row.className = "tac-bench-row" + (offR ? " tac-out" : "") + (rest[i2].reserveOnly ? " tac-oos" : "");
      row.setAttribute("data-bi", TAC_BENCH_CAP + i2);
      row.innerHTML = tacBenchRowHtml(rest[i2], offR);
      /* REZERV oyuncu doğrudan YEDEK yuvasına SÜRÜKLENEREK kadroya alınır. */
      resList.appendChild(row);
      if (bindDrag && !offR) tacBindDrag(row, { type: "bench", idx: TAC_BENCH_CAP + i2 });
      tacBenchRefs.push(rest[i2]);
    }
    $("tacReserveHead").style.display = rest.length ? "" : "none";
    var etNote = (tacMatchMode && tacMatchCtx && tacMatchCtx.live && tacMatchCtx.extraTimeSub) ? " · Uzatma +1 hak" : "";
    $("tacBenchCount").textContent = filled + "/" + maxSub + " · " + rest.length + " rezerv" + etNote;
  }

  /* ============================================================
     Task 40 — HER İKİSİNDE (ORTALAMA GÖRÜNÜM)
     kullanıcı: "her ikiside butonu ekle top rakipteyken ve top bizdeyken
     olarak (önizlemede gözükmeyecek) ortalama olarak nerde oldukları
     gözükecek sadece"
     - İki durumun XI'larındaki oyuncular BİRLEŞTİRİLİR; her oyuncunun
       konumu, XI'da bulunduğu DURUMLARIN ortalaması alınarak çizilir
       (yalnız bir durumda ilk 11'se o durumdaki yeri gösterilir).
     - Rozet: oyuncunun durum başına mevki OVR'larının ortalaması.
     - Önizleme bu görünümü İÇERMEZ; sürükleme/düzenleme KAPALIDIR.
     ============================================================ */
  /* Task 43 — ÜST ÜSTE BİNMEYİ AÇ (kullanıcı: "her ikisi de yi seçince üst
     üste binebiliyorlar düzelt yan yana dursunlar"): iki durumun ortalaması
     aynı noktaya düşen oyuncular (örn. A bizde ST rakipte OM, B tersi) ya da
     iki durumun FARKLI kalecileri (ikisi de y=90 x=50) aynı yere biner.
     Çakışanlar YATAY olarak iki yana açılır — pitch sınırına kelepçeli. */
  function tacSpreadEntries(list) {
    var MINX = 8.5, MINY = 11, LO = 4, HI = 96;
    function cl(v) { return Math.max(LO, Math.min(HI, v)); }
    for (var iter = 0; iter < 30; iter++) {
      var moved = false;
      for (var i = 0; i < list.length; i++) {
        for (var j = i + 1; j < list.length; j++) {
          var a = list[i], b = list[j];
          if (Math.abs(a.y - b.y) >= MINY) continue; /* dikeyde ayrı — çakışmaz */
          var dx = b.x - a.x;
          if (Math.abs(dx) >= MINX) continue;        /* zaten yan yana */
          var mid = (a.x + b.x) / 2;
          var half = (MINX - Math.abs(dx)) / 2 + 0.01;
          var aLeft = dx > 0 || (dx === 0 && String(a.p.name) <= String(b.p.name));
          if (aLeft) { a.x = cl(mid - half); b.x = cl(mid + half); }
          else       { a.x = cl(mid + half); b.x = cl(mid - half); }
          moved = true;
        }
      }
      if (!moved) break;
    }
  }

  /* Task 48 — TEMİZLİK: bu fonksiyon AYNI dosyada iki kez tanımlıydı (ikincisi
     birincisini sessizce eziyordu); çift tanım kaldırıldı — tek tanım aşağıdadır. */
  function tacAvgEntries(team) {
    var acc = {}, order = [];
    ["bizde", "rakipte"].forEach(function (key) {
      var s = team.tactics.states[key];
      if (!s || !s.xi) return;
      var form = tacFormationByName(team, s.formation);
      if (!form) return;
      for (var i = 0; i < s.xi.length; i++) {
        var p = s.xi[i];
        if (!p) continue;
        var slot = form.slots[i];
        if (!slot) continue;
        var pk = tacPosKeyOfSlot(slot);
        var ovr = tacShownPosOvr(p, pk);
        var syn = tacticalSynergy(p, pk, s.template);   /* Task 41: durumun sinerjisi */
        var e = acc[p.name];
        if (!e) { e = acc[p.name] = { p: p, x: 0, y: 0, n: 0, ovr: 0, ovrN: 0, syn: 0, mev: 0, oz: 0, tak: 0, synN: 0 }; order.push(e); }
        e.x += slot.x; e.y += slot.y; e.n++;
        if (typeof ovr === "number") { e.ovr += ovr; e.ovrN++; }
        e.syn += syn.v; e.mev += syn.mevki; e.oz += syn.oz; e.tak += syn.tak; e.synN++;
      }
    });
    order.forEach(function (e) {
      e.x = e.x / e.n;
      e.y = e.y / e.n;
      e.avgOvr = e.ovrN ? Math.round(e.ovr / e.ovrN) : "?";
      e.avgSyn = e.synN ? Math.round(e.syn / e.synN) : 50;
      e.avgMev = e.synN ? Math.round(e.mev / e.synN) : 50;
      e.avgOz  = e.synN ? Math.round(e.oz / e.synN) : 50;
      e.avgTak = e.synN ? Math.round(e.tak / e.synN) : 50;
    });
    tacSpreadEntries(order); /* çakışanlar yan yana açılır (Task 43) */
    /* boş tokenlara dağıtım sırası: kaleci en altta başlayıp yukarı */
    order.sort(function (a, b) { return b.y - a.y || (a.p.name < b.p.name ? -1 : 1); });
    return order;
  }

  function tacRenderAvg() {
    var entries = tacAvgEntries(tacTeam);
    for (var h = 0; h < 11; h++) tacHints[h].classList.add("off"); /* ortalama görünümde bölme yok */
    /* Task 43 — KARARLI ATAMA (kullanıcı: "her ikisi de ye basınca birşey
       değişmese bile hareket ediyorlar düzelt"): eski yöntem girişleri
       SIRAYLA tokenlara dağıtıyordu; iki durum aynı dizilişteyken bile
       tokenlar BİRBİRİNİN YERİNE kayıp yer değiştiriyordu. Artık önce
       token zaten kimin fotoğrafını taşıyorsa o oyuncu AYNI tokenda kalır
       (konum ortalaması mevcut konuma eşitse HİÇBİR ŞEY hareket etmez);
       yalnız fazlalık girişler (öteki durumun oyuncuları) boş tokenlara
       y sırasına göre yerleşir. */
    var byName = {}, usedE = {};
    entries.forEach(function (e) { if (!byName[e.p.name]) byName[e.p.name] = e; });
    var assign = [];
    var s;
    for (s = 0; s < 11; s++) assign.push(null);
    for (s = 0; s < 11; s++) {
      var curPid = tacTokens[s].getAttribute("data-pid");
      var e0 = curPid ? byName[curPid] : null;
      if (e0 && !usedE[e0.p.name]) { assign[s] = e0; usedE[e0.p.name] = true; }
    }
    var rest = [];
    entries.forEach(function (e) { if (!usedE[e.p.name]) rest.push(e); });
    var ri = 0;
    for (s = 0; s < 11 && ri < rest.length; s++) {
      if (!assign[s]) assign[s] = rest[ri++];
    }
    for (s = 0; s < 11; s++) {
      var tk = tacTokens[s];
      var e = assign[s];
      if (!e) { tk.style.display = "none"; continue; }
      tk.style.display = "";
      tk.style.left = e.x + "%";
      tk.style.top = e.y + "%";
      tk.setAttribute("data-si", -1);
      tk.setAttribute("data-avg", "1");
      tk.classList.add("avg");
      var ovr = (ovrShownVal(e.p) === "?") ? "?" : e.avgOvr;
      /* Task 41: ortalama görünümde sinerji daireleri İKİ DURUMUN ORTALAMASI */
      var dash = (e.avgSyn / 100 * SYN_C).toFixed(1);
      var tip = 'data-tip="TAKTİK SİNERJİSİ %' + e.avgSyn + '\n' +
        'Mevki uyumu %' + e.avgMev + ' · Özellik uyumu %' + e.avgOz + ' · Taktik uyumu %' + e.avgTak + '\n' +
        'İki top durumunun ORTALAMASI — ' + tacSynVerdict(e.avgSyn) + '"';
      var html = playerPhotoImg(e.p, "tac-photo") +
        '<span class="tac-nmrow"><span class="tac-name">' + e.p.name + '</span>' +
        '<span class="tac-ovr ' + ovrBadgeCls(ovr) +
        '" data-tip="ORT OVR' + '\nOyuncunun iki top durumundaki mevki ratinglerinin ortalaması.">' + ovr + '</span></span>' +
        '<span class="tac-botrow"><span class="tac-num">' + (e.p.jersey_number || "-") + '</span>' +
        '<span class="tac-syn ' + tacSynCls(e.avgSyn) + '" ' + tip +
        ' aria-label="Taktik sinerjisi %' + e.avgSyn + '">' +
        '<svg viewBox="0 0 20 20"><circle class="syn-bg" cx="10" cy="10" r="' + SYN_R + '"></circle>' +
        '<circle class="syn-fg" cx="10" cy="10" r="' + SYN_R + '" stroke-dasharray="' + dash + ' ' + SYN_C.toFixed(2) + '"></circle></svg>' +
        '</span></span>';
      tk.setAttribute("data-pid", e.p.name);
      tk.setAttribute("data-pk", "AVG");
      if (tk.getAttribute("data-avgkey") !== e.p.name || tk.getAttribute("data-avgn") !== String(ovr + ":" + e.avgSyn)) {
        tk.setAttribute("data-avgkey", e.p.name);
        tk.setAttribute("data-avgn", String(ovr + ":" + e.avgSyn));
        tk.innerHTML = html;
        tk.classList.remove("pulse");
        void tk.offsetWidth;
        tk.classList.add("pulse");
      }
    }
    renderBench(false);          /* ortalama görünümde sürükleme YOK */
    $("tacHeadPill").textContent = "HER İKİSİNDE · ORTALAMA";
    renderDashTacticsPreview();  /* önizleme değişmez — HER İKİSİNDE kartı YOK */
  }

  /* ---------- DASH ÖNİZLEME (Task 40 — kullanıcı: "önizlemeyi daha fazla
     doldur"): ÜSTTE iki durum kartı — TOP BİZDEYKEN (yeşil) ve TOP RAKİPTEYKEN
     (camgöbeği), her birinde o durumun dizilişi + şablonu + ORT OVR çipi;
     ALTTA İKİ DURUMUN AYARLARI YAN YANA — 11 hücum + 11 savunma = 22 satır.
     HER İKİSİNDE görünümü önizlemede YOK (kullanıcı isteği). --- */
  var TAC_DASH_PREVIEW_SHORT = {
    bizde: { pas: "Pas", tempo: "Tempo", baski: "Baskı", hat: "Hat", genislik: "Genişlik", kurma: "Kurma", markaj: "Markaj", risk: "Risk", orta: "Orta", sut: "Şut", zaman: "Zaman" },
    rakipte: { hat: "Hat", baski: "Baskı", blok: "Blok", markaj: "Markaj", kontra: "Kontra", faul: "Faul", zaman: "Zaman", kaleci: "Kaleci", donus: "Dönüş", derinlik: "Derinlik", degaj: "Degaj" }
  };

  /* DURUMUN İLK 11 ORTALAMA OVR'I — yuva mevkilerine göre (perdeye uyumlu) */
  function tacAvgXIOvr(team, key) {
    var s = team.tactics.states[key];
    if (!s || !s.xi) return null;
    var form = tacFormationByName(team, s.formation);
    if (!form) return null;
    var sum = 0, n = 0;
    for (var i = 0; i < s.xi.length; i++) {
      var p = s.xi[i];
      if (!p || !form.slots[i]) continue;
      var ovr = tacShownPosOvr(p, tacPosKeyOfSlot(form.slots[i]));
      if (typeof ovr === "number") { sum += ovr; n++; }
    }
    return n ? Math.round(sum / n) : null;
  }

  function tacDashSetList(team, key) {
    var s = team.tactics.states[key];
    if (!s) return "";
    var vals = tacTemplateValsOf(team, key, s.template);
    var defs = TAC_SETTING_DEFS[key];
    var short = TAC_DASH_PREVIEW_SHORT[key];
    var h = "";
    for (var i = 0; i < defs.length; i++) {
      var def = defs[i];
      var v = vals[def.key] || 3;
      if (v < 1) v = 1;
      if (v > 5) v = 5;
      var lvl = def.levels[Math.max(0, Math.min(4, v - 1))];
      h += '<span class="dash-tac-set"><span class="dts-n">' + (short[def.key] || def.key) + '</span>' +
        '<span class="dts-v">' + lvl + '</span></span>';
    }
    return h;
  }

  /* FAZ BAĞIMSIZ DEĞER OKUMA — dash önizlemesi iki durumun ayarlarını aynı
     anda gösterdiğinden aktif durum dışını da okuyabilmeli (yazma YOK) */
  function tacTemplateValsOf(team, key, tplKey) {
    var st = team.tactics.states[key];
    var saved = st.tplSettings && st.tplSettings[tplKey];
    var base = tacTemplateBaseOf(tplKey, key);
    if (!saved) return Object.assign({}, base);
    for (var k in base) {
      if (Object.prototype.hasOwnProperty.call(base, k) && saved[k] == null) saved[k] = base[k];
    }
    return saved;
  }

  function renderDashTacticsPreview() {
    if (tacMatchMode) return; /* maç modunda pano önizlemesi ana takımı okumaz */
    var team = selectedTeam();
    if (!team) return;
    initTactics(team);
    var tac = team.tactics;
    var biz = tac.states.bizde, rak = tac.states.rakipte;
    var f1 = $("tacDashFormBizde"), t1 = $("tacDashTplBizde"), o1 = $("tacDashOvrBizde");
    var f2 = $("tacDashFormRakip"), t2 = $("tacDashTplRakip"), o2 = $("tacDashOvrRakip");
    if (f1) f1.textContent = biz.formation || "4-3-3";
    if (t1) t1.textContent = tacTemplateLabelOf(team, "bizde", biz);
    if (f2) f2.textContent = rak.formation || "4-3-3";
    if (t2) t2.textContent = tacTemplateLabelOf(team, "rakipte", rak);
    var bizOvr = tacAvgXIOvr(team, "bizde"), rakOvr = tacAvgXIOvr(team, "rakipte");
    if (o1) o1.textContent = "ORT OVR " + (bizOvr == null ? "?" : bizOvr);
    if (o2) o2.textContent = "ORT OVR " + (rakOvr == null ? "?" : rakOvr);
    /* İKİ durumun ayarları YAN YANA — hücum 11 + savunma 11 = 22 satır */
    var bBox = $("tacDashSetBizde"), rBox = $("tacDashSetRakip");
    if (bBox) bBox.innerHTML = tacDashSetList(team, "bizde");
    if (rBox) rBox.innerHTML = tacDashSetList(team, "rakipte");
  }

  /* ============================================================
     6) ŞABLON PANELİ — sağ üstte TOP BİZDEYKEN / TOP RAKİPTEYKEN /
        HER İKİSİNDE butonları (Task 39+40), altında 8 şablon çipi +
        seçili şablonun ayarları. TOP BİZDEYKEN'de hücum ayarları,
        TOP RAKİPTEYKEN'de SAVUNMA TALİMATLARI çizilir (Task 40).
        Her şey AKTİF DURUMA göre çizilir; ayarlar scroll.js ile kayar.
     ============================================================ */
  function tacRenderTplPanel() {
    if (!tacTeam) return;
    var tac = tacTeam.tactics;
    var st = tacStateOf(tacTeam);
    if (!st) return;
    /* top durumu butonları (sağ üst) — her çizimde senkron (Task 40: 3 buton) */
    var bBtn = $("tacPosBizde"), rBtn = $("tacPosRakip"), iBtn = $("tacPosIki");
    if (bBtn) bBtn.classList.toggle("on", tac.active !== "rakipte" && !tacAvgView);
    if (rBtn) rBtn.classList.toggle("on", tac.active === "rakipte" && !tacAvgView);
    if (iBtn) iBtn.classList.toggle("on", tacAvgView);
    var MENTS = [
      { k: "cok_savunmaci", l: "Çok Sav." },
      { k: "savunmaci", l: "Savunmacı" },
      { k: "temkinli", l: "Temkinli" },
      { k: "dengeli", l: "Dengeli" },
      { k: "pozitif", l: "Pozitif" },
      { k: "ofansif", l: "Ofansif" },
      { k: "cok_ofansif", l: "Çok Ofansif" }
    ];
    var mBar = $("tacMentalityBar");
    if (mBar) {
      var curM = (tacTeam.tactics && tacTeam.tactics.mentality) || "dengeli";
      mBar.innerHTML = MENTS.map(function (m, idx) {
        return '<button type="button" class="tac-ment-btn m' + idx + (curM === m.k ? " on" : "") + '" data-ment="' + m.k + '" title="Ofansiflik Düzeyi: ' + m.l + '">' + m.l + '</button>';
      }).join("");
      mBar.onclick = function (ev) {
        var b = ev.target.closest ? ev.target.closest("[data-ment]") : null;
        if (!b || !tacTeam || !tacTeam.tactics) return;
        tacTeam.tactics.mentality = b.getAttribute("data-ment") || "dengeli";
        renderTplPanel();
      };
    }
    var list = $("tacTplList");
    var setBox = $("tacSettings");
    var tpl = tacTemplateOf(st.template);
    var custom = tacTemplateIsCustom(tacTeam, tac.active, st);
    var html = "";
    for (var i = 0; i < TAC_TEMPLATES.length; i++) {
      var t = TAC_TEMPLATES[i];
      var on = !custom && t.key === st.template;
      html += '<button type="button" class="tac-tpl-chip' + (on ? " on" : "") + '" data-tpl="' + t.key + '" aria-pressed="' + (on ? "true" : "false") + '">' + t.name + '</button>';
    }
    list.innerHTML = html;
    var vals = tacTemplateVals(tacTeam, st.template);
    var defs = tacSettingDefsOf(tacTeam);
    var sh = "";
    /* HER İKİSİNDE (ortalama) görünümünde üst panel YARISI hücum YARISI savunma
       talimatı gösterir (kullanıcı: "her 2 side seçince üstten sadece top
       rakipteyken talimatları değil yarısı top rakipteyken yarısı top
       bizdeyken çıksın"). Salt okunur — adımlar span olarak çizilir. */
    if (tacAvgView) {
      ["bizde", "rakipte"].forEach(function (ph) {
        var s2 = tacTeam.tactics.states && tacTeam.tactics.states[ph];
        if (!s2) return;
        var t2 = tacTemplateOf(s2.template);
        var c2 = tacTemplateIsCustom(tacTeam, ph, s2);
        sh += '<div class="tac-tpl-phase-head">' + (ph === "bizde" ? "TOP BİZDEYKEN" : "TOP RAKİPTEYKEN") +
          " · " + (c2 ? "ÖZEL" : t2.name.toUpperCase()) + '</div>';
        sh += '<div class="tac-tpl-desc">' + (c2
          ? "ÖZEL TAKTİK — 11 ayar hazır şablondan farklı. Düzenlemek için bu durumu seç."
          : (ph === "rakipte" ? (t2.descDef || t2.desc) : t2.desc)) + '</div>';
        var defs2 = TAC_SETTING_DEFS[ph];
        var vals2 = tacTemplateValsOf(tacTeam, ph, s2.template);
        for (var d2 = 0; d2 < defs2.length; d2++) {
          var def2 = defs2[d2];
          var v2 = vals2[def2.key] || 3;
          if (v2 < 1) v2 = 1;
          if (v2 > 5) v2 = 5;
          sh += '<div class="tac-setting-row tac-setting-ro"><span class="tac-setting-name">' + def2.label + '</span><span class="tac-setting-steps">';
          for (var lv2 = 1; lv2 <= 5; lv2++) {
            sh += '<span class="tac-step' + (lv2 <= v2 ? " on" : "") + '" aria-label="' + def2.levels[lv2 - 1] + '"></span>';
          }
          sh += '</span><span class="tac-setting-lbl">' + def2.levels[v2 - 1] + '</span></div>';
        }
      });
    } else {
      /* şablon açıklaması da faza göre (Task 40): savunmada descDef.
         ÖZEL taktikte hiçbir hazır şablon açıklaması gösterilmez. */
      var desc = custom
        ? "ÖZEL TAKTİK — 11 ayar hazır şablondan farklı. Üstten bir şablon seçersen o şablonun fabrika ayarlarına dönersin."
        : (tac.active === "rakipte" ? (tpl.descDef || tpl.desc) : tpl.desc);
      sh += '<div class="tac-tpl-desc">' + desc + '</div>';
      for (var d = 0; d < defs.length; d++) {
        var def = defs[d];
        var v = vals[def.key] || 3;
        if (v < 1) v = 1;
        if (v > 5) v = 5;
        sh += '<div class="tac-setting-row"><span class="tac-setting-name">' + def.label + '</span><span class="tac-setting-steps">';
        for (var lv = 1; lv <= 5; lv++) {
          sh += '<button type="button" class="tac-step' + (lv <= v ? " on" : "") + '" data-key="' + def.key + '" data-lv="' + lv + '" aria-label="' + def.levels[lv - 1] + '"></button>';
        }
        sh += '</span><span class="tac-setting-lbl">' + def.levels[v - 1] + '</span></div>';
      }
    }
    /* yumuşak içerik değişimi: soldur → yenile → aç (sert geçiş yok).
       Hızlı çip tıklamalarında eski zamanlayıcı iptal edilir — aksi halde
       iki farklı şablonun ayarları üst üste yazılabiliyordu. */
    if (tacSettingsSwapTimer) { clearTimeout(tacSettingsSwapTimer); tacSettingsSwapTimer = 0; }
    setBox.classList.add("swap");
    tacSettingsSwapTimer = setTimeout(function () {
      tacSettingsSwapTimer = 0;
      setBox.innerHTML = sh;
      if (tacSettingsScrollObj) { tacSettingsScrollObj.scrollToTop(); tacSettingsScrollObj.refresh(); }
      setBox.classList.remove("swap");
    }, 130);
  }

  /* ÜST ŞABLON GÖRÜNÜMÜNÜ CANLI TUT — ayar değişince tüm paneli yeniden
     kurmadan yalnız başlık/düğme/çipler tazelenir. ÖZEL durumda hiçbir çip
     seçili kalmaz; aynı anda en fazla BİR çip .on taşır. */
  function tacSyncTemplateChrome() {
    if (!tacTeam) return;
    var tac = tacTeam.tactics, st = tacStateOf(tacTeam);
    if (!st) return;
    var custom = tacTemplateIsCustom(tacTeam, tac.active, st);
    var tpl = tacTemplateOf(st.template);
    var label = custom ? "Özel" : tpl.name;
    var btn = $("tacTemplateBtn");
    if (btn) btn.innerHTML = label.toUpperCase() +
      ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    var form = tacFormationByName(tacTeam, st.formation);
    var pill = $("tacHeadPill");
    if (pill && !tacAvgView) pill.textContent = (tacMatchMode ? "MAÇ MODU · " : "") + (form ? form.name : st.formation) + " · " + label.toUpperCase();
    var list = $("tacTplList");
    if (list) {
      var chips = list.querySelectorAll(".tac-tpl-chip");
      for (var i = 0; i < chips.length; i++) {
        var key = chips[i].getAttribute("data-tpl");
        var on = !custom && key === st.template;
        chips[i].classList.toggle("on", on);
        chips[i].setAttribute("aria-pressed", on ? "true" : "false");
      }
    }
    var descEl = $("tacSettings") && $("tacSettings").querySelector(".tac-tpl-desc");
    /* HER İKİSİNDE görünümünde iki fazın açıklamaları yan yana çizilidir —
       tek açıklamayla EZME (yalnız tek faz görünümünde tazelenir). */
    if (descEl && !tacAvgView) {
      descEl.textContent = custom
        ? "ÖZEL TAKTİK — 11 ayar hazır şablondan farklı. Üstten bir şablon seçersen o şablonun fabrika ayarlarına dönersin."
        : (tac.active === "rakipte" ? (tpl.descDef || tpl.desc) : tpl.desc);
    }
    renderDashTacticsPreview();
  }

  function tacToggleTplPanel(force) {
    tacTplPanelOpen = typeof force === "boolean" ? force : !tacTplPanelOpen;
    if (tacEditMode && tacTplPanelOpen) return; /* düzenleme modunda panel yok */
    $("tacTplPanel").classList.toggle("open", tacTplPanelOpen);
    $("tacTemplateBtn").classList.toggle("open", tacTplPanelOpen);
    if (tacTplPanelOpen) {
      tacRenderTplPanel();
      setTimeout(function () { if (tacSettingsScrollObj) tacSettingsScrollObj.refresh(); }, 240);
    }
  }

  /* TOP DURUMU GEÇİŞİ (Task 39 — kullanıcı: "top bizdeyken ve top rakipteyken
     butonları ... hangi 2 aralıktaysa 2 durumda orada dursun"): her durumun
     dizilişi/xi'i/şablonu/ayarları KENDİNE Aİttır; geçişte hiçbir şey sıfırlanmaz.
     Task 40: durum butonları ortalama görünümünü de kapatır. */
  function tacSetPossession(key) {
    if (!tacTeam || tacEditMode) return;
    if (key !== "bizde" && key !== "rakipte") return;
    var wasAvg = tacAvgView;
    tacAvgView = false;               /* herhangi durum butonu ortalama görünümünü kapatır */
    if (tacTeam.tactics.active === key && !wasAvg) {
      showToast(key === "bizde" ? "Zaten TOP BİZDEYKEN düzenleniyor" : "Zaten TOP RAKİPTEYKEN düzenleniyor");
      return;
    }
    tacSyncShared(tacTeam, tacTeam.tactics.active);
    tacTeam.tactics.active = key;
    renderTactics();          /* tokenlar yeni durumun dizilişine YUMUŞAKCA kayar */
    tacRenderTplPanel();      /* çipler + ayarlar yeni duruma döner */
    showToast(key === "bizde"
      ? "TOP BİZDEYKEN — diziliş ve hücum talimatları faza özel"
      : "TOP RAKİPTEYKEN — diziliş ve savunma talimatları faza özel");
  }

  /* Task 40 — HER İKİSİNDE: iki durumun ORTALAMASINI göster (yalnız görünüm;
     önizlemede yok, sürükleme/düzenleme kapalı) */
  function tacSetAvgView() {
    if (!tacTeam || tacEditMode) return;
    if (tacAvgView) { showToast("Zaten HER İKİSİNDE görünümündesin"); return; }
    tacAvgView = true;
    renderTactics();
    tacRenderTplPanel();
    showToast("HER İKİSİNDE — oyuncular iki durumun ortalamasında gösterilir");
  }

  /* ============================================================
     7) SÜRÜKLE BIRAK — KENDİ MOTORUMUZ (HTML5 draggable KULLANILMAZ;
        kullanıcı: "hazır sürükle bırakını kullanma, html'in kötü durar")
        pointerdown → 6px eşik → hayalet klon pointer'ı izler; hedefler
        mavi çerçeveyle yanar. scroll.js ile çatışma: eşik aşılınca
        pointermove yukarıya stopPropagation ile kapatılır.
        Düzenleme modunda hedefler: .tac-cell (boş hücre) + .tac-token (takas).
     ============================================================ */
  var tacDrag = null;
  var tacLongPressTimer = null;
  var tacLongPressFired = false;
  var tacDragScrollRaf = null;
  var tacDragLastY = 0;

  /* SÜRÜKLERKEN YEDEK/REZERV LİSTESİNİ OTOMATİK KAYDIR:
     rezervlerin en altındaki oyuncuyu yukarı çekerken liste kendiliğinden
     yukarı kaysın; işaretçi alt kenara yaklaşınca aşağı kaysın. */
  function tacStopDragAutoScroll() {
    if (tacDragScrollRaf) { cancelAnimationFrame(tacDragScrollRaf); tacDragScrollRaf = null; }
  }

  function tacDragAutoScrollFrame() {
    tacDragScrollRaf = null;
    if (!tacDrag || !tacDrag.engaged) return;
    var vp = $("tacBenchScroll");
    if (!vp || !tacBenchScrollObj || !tacBenchScrollObj.scrollBy) {
      tacDragScrollRaf = requestAnimationFrame(tacDragAutoScrollFrame);
      return;
    }
    var r = vp.getBoundingClientRect();
    if (!r || r.height <= 0) {
      tacDragScrollRaf = requestAnimationFrame(tacDragAutoScrollFrame);
      return;
    }
    var y = tacDragLastY;
    var zone = Math.min(72, Math.max(34, r.height * 0.22));
    var speed = 0;
    if (y < r.top + zone) {
      speed = -Math.ceil(20 * Math.max(0.2, 1 - Math.max(0, y - r.top) / zone));
    } else if (y > r.bottom - zone) {
      speed = Math.ceil(20 * Math.max(0.2, 1 - Math.max(0, r.bottom - y) / zone));
    }
    if (speed) tacBenchScrollObj.scrollBy(speed);
    tacDragScrollRaf = requestAnimationFrame(tacDragAutoScrollFrame);
  }

  function tacStartDragAutoScroll() {
    tacStopDragAutoScroll();
    tacDragScrollRaf = requestAnimationFrame(tacDragAutoScrollFrame);
  }

  function tacClearLongPress() {
    if (tacLongPressTimer) { clearTimeout(tacLongPressTimer); tacLongPressTimer = null; }
  }

  function tacDropSelector() {
    return tacEditMode ? ".tac-token, .tac-cell" : ".tac-token, .tac-bench-row, #tacReserveList, #tacReserveHead";
  }

  function tacClearDropTargets() {
    document.querySelectorAll(".drop-target").forEach(function (el) { el.classList.remove("drop-target"); });
  }

  function tacBindDrag(el, from) {
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      if (tacAvgView) return; /* Task 40: ortalama görünümde sürükleme YOK */
      if (tacArmbandMode) return; /* pazu bandı seçiminde sürükleme yok */
      tacStopDragAutoScroll();
      tacDrag = {
        from: from, el: el,
        startX: e.clientX, startY: e.clientY,
        startT: Date.now(),
        isTouch: e.pointerType === "touch",
        pid: e.pointerId, ghost: null, engaged: false
      };
      /* TELEFON: UZUN BASINCA OYUNCUNUN ÜZERİNDE MENÜ (kullanıcı:
         "telefonda rezerve koy butonu basılı tutunca çıksın oyuncunun üzerine").
         520 ms basılı kalırsa sağ tık menüsünün aynısı parmağın altında açılır. */
      tacClearLongPress();
      tacLongPressFired = false;
      tacLongPressTimer = setTimeout(function () {
        tacLongPressTimer = null;
        if (!tacDrag || tacDrag.pid !== e.pointerId) return;
        tacLongPressFired = true;
        tacSuppressClick = Date.now() + 650;
        tacOpenContextMenu({
          clientX: e.clientX, clientY: e.clientY,
          preventDefault: function () {}, stopPropagation: function () {}
        }, from);
      }, 520);
      window.addEventListener("pointermove", tacDragMove, true);
      window.addEventListener("pointerup", tacDragEnd, true);
      window.addEventListener("pointercancel", tacDragEnd, true);
      if (!(e.pointerType === "touch" && from.type === "bench")) e.stopPropagation(); /* mobilde yedek listesi kaydırılabilsin */
    });
  }

  function tacDragMove(e) {
    if (!tacDrag || e.pointerId !== tacDrag.pid) return;
    tacDragLastY = e.clientY;
    if (tacLongPressFired) { e.stopPropagation(); e.preventDefault(); return; }
    var dx = e.clientX - tacDrag.startX;
    var dy = e.clientY - tacDrag.startY;
    if (!tacDrag.engaged) {
      if (tacDrag.isTouch && tacDrag.from.type === "bench") {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx) * 1.15 && (Date.now() - tacDrag.startT) < 260) {
          /* Dikey dokunma kaydırması: sürüklemeyi iptal et, liste kaysın */
          window.removeEventListener("pointermove", tacDragMove, true);
          window.removeEventListener("pointerup", tacDragEnd, true);
          window.removeEventListener("pointercancel", tacDragEnd, true);
          tacClearLongPress();
          tacDrag = null;
          return;
        }
        if (Math.hypot(dx, dy) < 10) return;
      } else {
        if (Math.hypot(dx, dy) < 6) return;
      }
      tacClearLongPress(); /* hareket başladı → uzun basma iptal */
      tacDrag.engaged = true;
      var g = tacDrag.el.cloneNode(true);
      g.className += " tac-ghost";
      /* Tuval px'i: getBoundingClientRect cihaz px'i döndürür, zoom'da yanlış. */
      g.style.width = tacDrag.el.offsetWidth + "px";
      (window.UI && window.UI.canvas ? window.UI.canvas() : document.body).appendChild(g);
      tacDrag.ghost = g;
      tacDrag.el.classList.add("dragging");
      tacStartDragAutoScroll();
    }
    e.stopPropagation();
    e.preventDefault();
    var gp = window.UI && window.UI.at ? window.UI.at(e) : { x: e.clientX, y: e.clientY };
    tacDrag.ghost.style.left = gp.x + "px";
    tacDrag.ghost.style.top = gp.y + "px";
    /* hedef vurgusu */
    tacClearDropTargets();
    var under = document.elementFromPoint(e.clientX, e.clientY);
    var t = under && under.closest ? under.closest(tacDropSelector()) : null;
    if (t && t !== tacDrag.el) t.classList.add("drop-target");
    tacDrag.target = t;
  }

  function tacDragEnd(e) {
    window.removeEventListener("pointermove", tacDragMove, true);
    window.removeEventListener("pointerup", tacDragEnd, true);
    window.removeEventListener("pointercancel", tacDragEnd, true);
    tacStopDragAutoScroll();
    tacClearLongPress();
    if (!tacDrag) { tacLongPressFired = false; return; }
    var d = tacDrag;
    tacDrag = null;
    if (d.ghost && d.ghost.parentElement) d.ghost.parentElement.removeChild(d.ghost);
    d.el.classList.remove("dragging");
    tacClearDropTargets();
    if (tacLongPressFired) {
      tacLongPressFired = false;
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    if (!d.engaged) return;
    e.stopPropagation();
    e.preventDefault();
    tacSuppressClick = Date.now() + 350;
    /* Hızlı sürüklemede son pointermove kaçabilir; bırakma noktasını
       yeniden çözerek yanlış/stale yuvaya takası engelle. */
    var under = document.elementFromPoint(e.clientX, e.clientY);
    var t = under && under.closest ? under.closest(tacDropSelector()) : null;
    if (!t) t = d.target;
    if (!t || t === d.el) return;
    var to;
    if (t.id === "tacReserveList" || t.id === "tacReserveHead") {
      to = { type: "reserveEmpty" };
    } else if (t.classList.contains("tac-cell")) {
      to = { type: "cell", x: parseFloat(t.getAttribute("data-cx")), y: parseFloat(t.getAttribute("data-cy")) };
    } else if (t.classList.contains("tac-token")) {
      to = { type: "slot", idx: parseInt(t.getAttribute("data-si"), 10) };
    } else {
      to = { type: "bench", idx: parseInt(t.getAttribute("data-bi"), 10) };
    }
    tacApplyMove(d.from, to);
  }

  var tacSuppressClick = 0;
  document.addEventListener("click", function (e) {
    if (Date.now() < tacSuppressClick) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  /* Task 48 — KALECİ YUVASI KORUMASI (kullanıcı: "en arkaya koyduğunda özel
     dizilişte oyuncular kaleci sayılıyor kalecisiz kalınıyor düzelt"):
     Kaleci yuvasına (k="gk") yalnız GERÇEK kaleci (ctPosKind="gk") girebilir.
     Saha oyuncusu kale bandına (y>=80) taşınamaz, kaleci yuvası başka banda
     taşınamaz; böylece takım ASLA kalecisiz kalmaz. */
  function tacIsGkSlot(slot) { return !!slot && slot.k === "gk"; }
  /* Task 50: kaleci bandı y=92.86 — koruma bantları yeni satıra göre (>=85.7) */
  function tacGkRowClampY(y) { return y >= 85.7 ? TAC_GK_Y : y; }

  function tacApplyMove(from, to) {
    if (!tacTeam) return;
    var tac = tacTeam.tactics;
    var st = tacStateOf(tacTeam);
    if (!st) return;
    if (tacAvgView) { showToast("Ortalama görünümde taşıma yok — TOP BİZDEYKEN ya da TOP RAKİPTEYKEN seç"); return; } /* Task 40 */

    /* ---- DÜZENLEME MODU: yalnız sahadaki oyuncular taşınır ---- */
    if (tacEditMode) {
      if (from.type !== "slot" || !tacEditSlots) return;
      /* Task 48 — KALECİ YUVASI KORUMASI: kaleci yuvası kale bandından
         çıkamaz; başka yuva kale bandına giremez. Izgara snap'i 90'da
         sabitlendiğinden kullanıcı hücreye taşısa da kaleci bandı korunur. */
      var movedSlot = tacEditSlots[from.idx];
      if (movedSlot && tacIsGkSlot(movedSlot) && to.type === "cell" && to.y < 85.7) {
        showToast("Kaleci yuvası kale bandından çıkarılamaz — kalecisiz kalırsın");
        return;
      }
      if (to.type === "cell") {
        /* aynı hücrede başka oyuncu varsa YER DEĞİŞTİR */
        for (var i = 0; i < tacEditSlots.length; i++) {
          if (i !== from.idx && tacEditSlots[i].x === to.x && tacEditSlots[i].y === to.y) {
            var sw = tacEditSlots[from.idx];
            tacEditSlots[from.idx] = tacEditSlots[i];
            tacEditSlots[i] = sw;
            tacRekindEditSlots();
            renderTactics();
            return;
          }
        }
        /* Task 48: kaleci bandına yalnız KALECİ YUVASI girebilir — saha yuvası
           kale bandına bırakılırsa son saha bandına (DF, y=70) kepçelenir */
        if (movedSlot && !tacIsGkSlot(movedSlot) && to.y >= 85.7) {
          to = { type: "cell", x: to.x, y: TAC_DF_Y };
          showToast("Kale bandına yalnız kaleci yuvası konur — yuva defans bandına indirildi");
        }
        movedSlot.x = to.x;
        movedSlot.y = tacGkRowClampY(to.y);
        tacRekindEditSlots();
        renderTactics();
        return;
      }
      if (to.type === "slot") {
        var sw2 = tacEditSlots[from.idx];
        /* Task 48: kaleci yuvası takasla bile kale bandından çıkamaz */
        var targetSlot = tacEditSlots[to.idx];
        if (tacIsGkSlot(sw2) !== tacIsGkSlot(targetSlot)) {
          showToast("Kaleci yuvası yalnız kaleci bandında takas edilebilir");
          return;
        }
        tacEditSlots[from.idx] = tacEditSlots[to.idx];
        tacEditSlots[to.idx] = sw2;
        tacRekindEditSlots();
        renderTactics();
      }
      return; /* bench hedefleri düzenleme modunda geçersiz */
    }

    /* ---- NORMAL MOD: bench ↔ slot ↔ slot (AKTİF DURUMUN XI'ı) ----
       Task 48: kaleci yuvasına yalnız GERÇEK kaleci yerleşebilir —
       forvet/defans kaleye alınırsa takım kalecisiz kalıyordu. */
    function refOf(where) {
      if (where.type === "slot") return st.xi[where.idx] || null;
      return tacBenchRefs[where.idx] || null;
    }
    function slotIsGk(idx) {
      var list = tacFormationList(tacTeam);
      var form = list[tacFormIdx] || list[0];
      var slots = tacEditMode ? tacEditSlots : form.slots;
      return slots && slots[idx] && slots[idx].k === "gk";
    }
    /* CANLI MAÇ KİLİDİ — yalnız OYUNA GİREN oyuncular kilitli.
       Kilitli oyuncu sahadan çıkarılamaz; onun yuvasına yedek alınamaz.
       Slot ↔ slot takası serbesttir (oyuncu sahadaki kalır). */
    function isLockedP(p) {
      if (!tacMatchMode || !tacMatchCtx || !tacMatchCtx.live || !p) return false;
      return (tacMatchCtx.lockedIds || []).some(function (id) { return String(id) === String(p.id); });
    }
    if (tacMatchMode && tacMatchCtx && tacMatchCtx.live) {
      if (from.type === "slot" && to.type === "bench") {
        var lockedOut = st.xi[from.idx];
        if (isLockedP(lockedOut)) {
          showToast(lockedOut.name + " oyuna girdi — maç içinde çıkarılamaz");
          return;
        }
      } else if (from.type === "bench" && to.type === "slot") {
        var lockedIn = st.xi[to.idx];
        if (isLockedP(lockedIn)) {
          showToast(lockedIn.name + " oyuna girdi — yerine yedek alınamaz");
          return;
        }
        var incoming = refOf(from);
        if (tacIsUnavailable(incoming)) {
          showToast(incoming.name + " oyundan çıktı — tekrar giremez");
          return;
        }
        if (tacMatchCtx.subLimit > 0) {
          var usedNow = (tacMatchCtx.lockedIds || []).length;
          if (usedNow >= tacMatchCtx.subLimit) {
            showToast(tacMatchCtx.extraTimeSub
              ? "Uzatma +1 dahil toplam " + tacMatchCtx.subLimit + " oyuncu değişikliği hakkı doldu"
              : "Oyuncu değişikliği hakkı (" + tacMatchCtx.subLimit + ") doldu");
            return;
          }
        }
      }
    }
    function benchSlotArr() {
      if (!Array.isArray(tacTeam.benchSlots)) tacBenchLayout(tacTeam);
      return tacTeam.benchSlots;
    }
    function putBenchSlot(idx, p) {
      if (idx < 0 || idx >= TAC_BENCH_CAP) return;
      benchSlotArr()[idx] = p ? String(p.id) : null;
    }
    function pushBenchOrderEnd(p) {
      if (!p) return;
      var ord = tacBenchOrdered(tacTeam).filter(function (x) { return x !== p; });
      ord.push(p);
      tacTeam.benchOrder = ord.map(function (x) { return x.id; });
    }

    if (from.type === "slot" && to.type === "slot") {
      var a = st.xi[from.idx], b = st.xi[to.idx];
      /* Task 48: takas sonrası kaleci yuvasına GİREN oyuncu kaleci olmalı —
         from yuvasındaki a → to yuvasına, b → from yuvasına geçer */
      if (slotIsGk(to.idx) && a && tacSlotKindOf(a) !== "gk") {
        showToast("Kaleci yuvasına yalnız kaleci girebilir — " + a.name + " kaleci değil");
        return;
      }
      if (slotIsGk(from.idx) && b && tacSlotKindOf(b) !== "gk") {
        showToast("Kaleci yuvasına yalnız kaleci girebilir — " + b.name + " kaleci değil");
        return;
      }
      st.xi[from.idx] = b; st.xi[to.idx] = a;
      if (a) delete a.reserveOnly;
      if (b) delete b.reserveOnly;
    } else if (from.type === "bench" && to.type === "slot") {
      var inc = refOf(from);
      if (!inc) { renderTactics(); return; }
      if (slotIsGk(to.idx) && tacSlotKindOf(inc) !== "gk") {
        showToast("Kaleci yuvasına yalnız kaleci girebilir — " + inc.name + " kaleci değil");
        return;
      }
      var fromSlot = from.idx < TAC_BENCH_CAP ? from.idx : -1;
      var outgoing = st.xi[to.idx] || null;
      st.xi[to.idx] = inc;
      delete inc.reserveOnly;
      if (fromSlot >= 0) {
        /* Yedeği ilk 11'e koyunca boşalan yedek yuvasına SAHADAN ÇIKAN
           oyuncu geçer; böylece yuva boşuna kaybolmaz. */
        if (outgoing) delete outgoing.reserveOnly;
        putBenchSlot(fromSlot, outgoing);
        showToast(inc.name + " ilk 11'e girdi" + (outgoing ? " — " + outgoing.name + " yedeğe geçti" : ""));
      } else if (outgoing) {
        outgoing.reserveOnly = true;
        showToast(inc.name + " ilk 11'e girdi — " + outgoing.name + " rezerve geçti");
      } else {
        showToast(inc.name + " ilk 11'e girdi");
      }
    } else if (from.type === "slot" && to.type === "bench") {
      if (slotIsGk(from.idx)) {
        /* Kaleci yuvadan boşaltılamaz — yerine başka kaleciyi koy, sonra çıkar */
        var outGk = st.xi[from.idx];
        var gkSub = null;
        for (var gbi = 0; gbi < tacBenchRefs.length; gbi++) {
          var gp = tacBenchRefs[gbi];
          if (gp && gp !== outGk && tacSlotKindOf(gp) === "gk") { gkSub = { idx: gbi, p: gp }; break; }
        }
        if (!gkSub) {
          showToast("Kaleci yuvasını boşaltamazsın — yedekte kaleci yok, kalecisiz kalırsın");
          return;
        }
        st.xi[from.idx] = gkSub.p;
        showToast(outGk.name + " yedeğe çekildi — kaleye " + gkSub.p.name + " geçti");
        renderTactics();
        return;
      }
      var outXi = st.xi[from.idx];
      var targetP = refOf(to);
      if (to.idx < TAC_BENCH_CAP) {
        /* Boş yuvaya bırakılırsa yuva dolar, XI boş kalır; dolu yuvaya
           bırakılırsa takas olur (yuvadaki oyuncu XI'a geçer). */
        st.xi[from.idx] = targetP || null;
        if (targetP) delete targetP.reserveOnly;
        if (outXi) { delete outXi.reserveOnly; }
        putBenchSlot(to.idx, outXi);
        showToast(outXi ? (targetP ? outXi.name + " yedeğe geçti — " + targetP.name + " ilk 11'e girdi" : outXi.name + " yedeğe geçti") : "Yuva boşaltıldı");
      } else {
        if (targetP && from.type === "slot") {
          if (slotIsGk(from.idx) && tacSlotKindOf(targetP) !== "gk") {
            showToast("Kaleci yuvasına yalnız kaleci girebilir — " + targetP.name + " kaleci değil");
            return;
          }
          st.xi[from.idx] = targetP;
          delete targetP.reserveOnly;
          if (outXi) { outXi.reserveOnly = true; pushBenchOrderEnd(outXi); }
          showToast(outXi ? (outXi.name + " ile " + targetP.name + " yer değiştirdi") : (targetP.name + " ilk 11'e girdi"));
        } else {
          st.xi[from.idx] = null;
          if (outXi) { outXi.reserveOnly = true; pushBenchOrderEnd(outXi); }
          showToast(outXi ? outXi.name + " rezerve geçti" : "Yuva boşaltıldı");
        }
      }
    } else if (to.type === "reserveEmpty") {
      if (from.type === "slot") {
        if (slotIsGk(from.idx)) {
          showToast("Kaleci yuvasını boşaltamazsın — önce başka kaleciyle değiştir");
          return;
        }
        var outR = st.xi[from.idx];
        st.xi[from.idx] = null;
        if (outR) { outR.reserveOnly = true; pushBenchOrderEnd(outR); }
        showToast(outR ? outR.name + " rezerve geçti" : "Yuva boşaltıldı");
      } else if (from.type === "bench") {
        var draggedR = refOf(from);
        var fromBR = from.idx < TAC_BENCH_CAP ? from.idx : -1;
        if (draggedR && fromBR >= 0) {
          putBenchSlot(fromBR, null);
          draggedR.reserveOnly = true;
          pushBenchOrderEnd(draggedR);
          showToast(draggedR.name + " rezerve geçti");
        }
      }
    } else {
      /* bench → bench (veya REZERV → yedek yuvası / yedek → REZERV).
         SABİT YUVALAR: boşalan yuva BOŞ kalır, kimse otomatik yukarı kaymaz. */
      var dragged = refOf(from);
      if (!dragged) { renderTactics(); return; }
      var fromB = from.idx < TAC_BENCH_CAP ? from.idx : -1;
      if (to.idx < TAC_BENCH_CAP) {
        var targetB = tacBenchRefs[to.idx] || null;
        if (fromB >= 0) {
          putBenchSlot(fromB, targetB);
          putBenchSlot(to.idx, dragged);
          if (targetB) delete targetB.reserveOnly;
        } else {
          putBenchSlot(to.idx, dragged);
          if (targetB) targetB.reserveOnly = true;
        }
        delete dragged.reserveOnly;
        showToast(dragged.name + " yedeğe alındı" + (targetB && fromB >= 0 ? " — " + targetB.name + " onun yuvasına geçti" : ""));
      } else {
        var targetRes = tacBenchRefs[to.idx] || null;
        if (fromB >= 0 && targetRes && targetRes !== dragged) {
          putBenchSlot(fromB, targetRes);
          delete targetRes.reserveOnly;
          dragged.reserveOnly = true;
          pushBenchOrderEnd(dragged);
          showToast(dragged.name + " ile " + targetRes.name + " yer değiştirdi");
        } else {
          if (fromB >= 0) putBenchSlot(fromB, null);
          dragged.reserveOnly = true;
          pushBenchOrderEnd(dragged);
          showToast(dragged.name + " rezerve geçti — yedek yuvası BOŞ kaldı");
        }
      }
    }
    renderTactics();
  }

  /* ============================================================
     8) ÖZEL DİZİLİŞ EDİTÖRÜ — çark butonu
        (kullanıcı: "ayarlar butonuna basınca oyuncuları haritanın
         istediğimiz 11 farklı pozisyonuna sürükleyip koyabilelim")
        8×5 hücre ızgarası serbest konum; dolu hücreye bırakınca takas;
        KAYDET → "Özel Diziliş" < > döngüsüne eklenir.
     ============================================================ */
  var TAC_GRID_COLS = 9;   /* TEK SAYI — tam orta kolon (x=50) var; oyuncu asla iki kolon arasında kalmaz */
  var TAC_GRID_ROWS = 7;   /* Task 50: 7 satır — tanım ve satır merkezleri DOSYANIN
     BAŞINDA (TAC_FORMATIONS üstünde) yapılır; preset'ler aynı sabitleri kullanır */
  /* Task 49 — KALECİ SATIRI TEK YUVA (kullanıcı: "kaleci yerinde 1 yuva bırak"):
     en alt satırda (kale bandı) yalnızca ORTA kolon hücresi üretilir;
     kaleci yuvası saha boyunca dağılamaz, tek bırakma noktası tam ortadır. */
  var TAC_GK_COL = (TAC_GRID_COLS - 1) / 2;   /* 9 kolon → orta kolon 4 (x=50) */

  /* Task 40 — ANLIK OVR: düzenleme sırasında yuva türleri YERLEŞİMDEN
     hesaplanır; her taşıma/takas sonrası çağrılır → oyuncu başka banda
     sürüklenince pozisyon OVR rozeti HEMEN güncellenir (kullanıcı:
     "özel diziliş yaparken ovr'lar oyuncuların anlık düşmüyor düzelt"). */
  function tacRekindEditSlots() {
    if (!tacEditSlots) return;
    for (var i = 0; i < tacEditSlots.length; i++) {
      var slot = tacEditSlots[i];
      var yeniK = tacKindFromY(slot.y, slot.x);
      var yeniDef = tacPosKeyOfSlot({ k: yeniK, x: slot.x, y: slot.y });
      /* Mevki KİLİDİ: yuva başka banda/kanada taşındıysa eski pk taşınmaz.
         Aynı bant içinde kullanıcı seçimi (CDM/CAM gibi) korunur. */
      if (slot._defPk != null && yeniDef !== slot._defPk) slot.pk = null;
      slot.k = yeniK;
      slot._defPk = yeniDef;
      tacNormalizeSlotPk(slot); /* Task 44: pk bantla uyumlu kalsın */
    }
  }

  /* EN YAKIN HÜCRE MERKEZİ — Task 39 (kullanıcı: "pozisyon kutucuklarının
     arasında kalıyor oyuncular ... kareleri baştan konumlandır"): düzenleme
     moduna girerken her oyuncu EN YAKIN hücre merkezine hizalanır; 9×5
     ızgaranın 5 satırı tam mevki bantlarıdır (10=FW · 30=W · 50=MF · 70=DF · 90=GK). */
  function tacSnapToCell(x, y) {
    var c = Math.max(0, Math.min(TAC_GRID_COLS - 1, Math.round(x * TAC_GRID_COLS / 100 - 0.5)));
    var r = Math.max(0, Math.min(TAC_GRID_ROWS - 1, Math.round(y * TAC_GRID_ROWS / 100 - 0.5)));
    /* Task 49: kale satırı TEK yuva — kaleci (veya eski kayıtta dağılmış kale
       yuvası) her zaman tam ortadaki tek hücreye oturur */
    if (r === TAC_GRID_ROWS - 1) c = TAC_GK_COL;
    return { x: (c + 0.5) * 100 / TAC_GRID_COLS, y: (r + 0.5) * 100 / TAC_GRID_ROWS };
  }

  function tacBuildCells() {
    var pitch = $("tacPitch");
    /* HÜCRE BOYUTU SAHAYA GÖRE (Task 38 — kullanıcı: "pozisyon kutucukları çok
       kötü duruyor aralık olarak"): ızgara aralığına oranlı, token ayak izine
       yakın gerçek bırakma yuvaları çizilir. */
    var pw = pitch.clientWidth || 640;
    var ph = pitch.clientHeight || 420;
    /* Tuval sabit: hücre boyutu yalnız sahanın tuval ölçüsüne bağlıdır. */
    var cw = Math.max(8, Math.round((pw / TAC_GRID_COLS) * 0.68));
    var ch = Math.max(8, Math.round((ph / TAC_GRID_ROWS) * 0.58));
    for (var r = 0; r < TAC_GRID_ROWS; r++) {
      for (var c = 0; c < TAC_GRID_COLS; c++) {
        /* Task 49: kaleci satırında TEK yuva — yalnız orta kolon hücresi çizilir */
        if (r === TAC_GRID_ROWS - 1 && c !== TAC_GK_COL) continue;
        var cx = (c + 0.5) * 100 / TAC_GRID_COLS;
        var cy = (r + 0.5) * 100 / TAC_GRID_ROWS;
        var cell = document.createElement("div");
        cell.className = "tac-cell";
        cell.style.left = cx + "%";
        cell.style.top = cy + "%";
        cell.style.width = cw + "px";
        cell.style.height = ch + "px";
        cell.setAttribute("data-cx", cx);
        cell.setAttribute("data-cy", cy);
        pitch.appendChild(cell);
      }
    }
  }

  function tacRemoveCells() {
    Array.prototype.slice.call($("tacPitch").querySelectorAll(".tac-cell")).forEach(function (el) { el.remove(); });
  }

  function tacEnterEdit() {
    if (tacEditMode || !tacTeam) return;
    if (tacAvgView) { showToast("Ortalama görünümde diziliş kurulmaz — TOP BİZDEYKEN ya da TOP RAKİPTEYKEN seç"); return; } /* Task 40 */
    var cur = tacFormationByName(tacTeam, tacStateOf(tacTeam).formation);
    /* Task 39 — HİZALAMA: girşte her oyuncu EN YAKIN hücre merkezine geçer
       (CSS geçişiyle yumuşak kayar) — oyuncu kutular arasında kalmaz. */
    tacEditSlots = cur.slots.map(function (s) {
      var sp = tacSnapToCell(s.x, s.y);
      /* Task 44: pk — özel dizilişte KAYITLI mevki korunur; şablon dizilişinde
         yerleşimden türetilir. Tıklayarak bant içinde dönüştürülür. */
      var slot = { k: tacKindFromY(sp.y, sp.x), x: sp.x, y: sp.y };
      slot.pk = (s.pk && tacCycleListOf(slot).indexOf(s.pk) > -1) ? s.pk
        : tacPosKeyOfSlot({ k: slot.k, x: slot.x, y: slot.y });
      slot._defPk = tacDefaultPkOfSlot(slot);
      return slot;
    });
    tacEditMode = true;
    if (tacTplPanelOpen) tacToggleTplPanel(false);
    $("tacPitch").classList.add("editing");
    tacBuildCells();
    $("tacFormChanger").style.display = "none";
    $("tacTemplateBtn").style.display = "none";
    if ($("tacEditHint")) $("tacEditHint").style.display = "";
    $("tacEditActions").style.display = "flex";
    $("tacGearBtn").classList.add("on");
    renderTactics();
    showToast("Diziliş Modu — sürükle: taşır · tıkla: mevki değiştirir (DM/OS/OOS)");
  }

  function tacExitEdit(save) {
    if (!tacEditMode) return;
    tacEditMode = false;
    tacRemoveCells();
    $("tacPitch").classList.remove("editing");
    $("tacFormChanger").style.display = "";
    $("tacTemplateBtn").style.display = "";
    if ($("tacEditHint")) $("tacEditHint").style.display = "none";
    $("tacEditActions").style.display = "none";
    $("tacGearBtn").classList.remove("on");
    if (save && tacEditSlots) {
      /* Task 39 — ad yerleşimden: "nereye koyduysak ona göre dizilişe bakıp onu yazsın" */
      var newSlots = tacEditSlots.map(function (s) {
        var out = { k: tacKindFromY(s.y, s.x), x: Math.round(s.x * 100) / 100, y: Math.round(s.y * 100) / 100 };
        /* Task 44: seçilen mevki kaydedilir — CM/CDM/CAM ayrımı özel dizilişte yaşar */
        tacNormalizeSlotPk(s);
        if (tacCycleListOf(out).length > 1 || out.k === "gk") out.pk = s.pk;
        return out;
      });
      /* Task 48 — KALECİ YUVASI GARANTİSİ: kayıtta TAM 1 kaleci yuvası olmak ZORUNDA.
         Editör korumasına rağmen (eski kayıt/kenar durum) 0 veya 2+ kaleci yuvası
         varsa burada onarılır: en yakın x'te y=90'a bir yuva çekilir, fazlalar DF
         bandına (y=70) indirilir — takım ASLA kalecisiz dizilişle kaydedilmez.
         Task 49: kale yuvası TEK hücreye (x=50, y=90) normalize edilir. */
      var gkIdxs = [];
      for (var gi = 0; gi < newSlots.length; gi++) {
        if (newSlots[gi].k === "gk" || newSlots[gi].y >= 85.7) gkIdxs.push(gi);
      }
      if (gkIdxs.length === 0) {
        /* En alta yakın yuvayı kale bandına çek (kalecisiz kayıt olmasın) */
        var bestIdx = 0, bestY = -1;
        for (var fi = 0; fi < newSlots.length; fi++) {
          if (newSlots[fi].y > bestY) { bestY = newSlots[fi].y; bestIdx = fi; }
        }
        newSlots[bestIdx].y = TAC_GK_Y;
        newSlots[bestIdx].x = 50;
        newSlots[bestIdx].k = "gk";
        newSlots[bestIdx].pk = "GK";
        showToast("Kaleci yuvası kale bandına geri kondu — kalecisiz diziliş kaydedilmez");
      } else {
        newSlots[gkIdxs[0]].x = 50;
        newSlots[gkIdxs[0]].y = TAC_GK_Y;
        if (gkIdxs.length > 1) {
          for (var xi2 = 1; xi2 < gkIdxs.length; xi2++) {
            var dup = newSlots[gkIdxs[xi2]];
            dup.y = TAC_DF_Y; dup.k = "df"; dup.pk = "CB";
          }
          showToast("Kaleci yuvası teke indirildi — fazladan kaleci yuvaları defans bandına alındı");
        }
      }
      /* Task 49 — YERİŞİM HAZIR DİZİLİŞLE AYNIYSA ÖZEL DİZİLİŞ OLUŞTURMA:
         hiç dokunulmadan kaydedilen 4-3-3 doğrudan hazır "4-3-3"e bağlanır
         (kullanıcı: "özel dizilişe basınca ... 4-5-1 oluyor düzelt"). Yalnız
         mevki seçimi (CM/CDM…) değiştirildiyse özel diziliş yine de kurulur. */
      var preset = tacMatchPreset(newSlots);
      var pkTouched = false;
      if (preset) {
        for (var pi = 0; pi < newSlots.length; pi++) {
          var defPk = tacPosKeyOfSlot({ k: newSlots[pi].k, x: newSlots[pi].x, y: newSlots[pi].y });
          if (newSlots[pi].pk && newSlots[pi].pk !== defPk) { pkTouched = true; break; }
        }
      }
      var stNow = tacStateOf(tacTeam);
      var oldName = tacTeam.tactics.custom ? tacTeam.tactics.custom.name : null;
      if (preset && !pkTouched) {
        tacTeam.tactics.custom = null;
        stNow.formation = preset.name;
        ["bizde", "rakipte"].forEach(function (k) {
          var s2 = tacTeam.tactics.states[k];
          if (s2 && s2 !== stNow && s2.formation === oldName) s2.formation = preset.name;
        });
        showToast('Diziliş kaydedildi: ' + preset.name);
      } else {
        var nm = tacFormationNameFromSlots(newSlots);
        tacTeam.tactics.custom = { name: nm, slots: newSlots };
        stNow.formation = nm;
        ["bizde", "rakipte"].forEach(function (k) {
          var s2 = tacTeam.tactics.states[k];
          if (s2 && s2 !== stNow && s2.formation === oldName) s2.formation = nm;
        });
        showToast('Diziliş kaydedildi: ' + nm + ' — < > ile seçebilirsin');
      }
    }
    tacEditSlots = null;
    renderTactics();
  }

  /* ============================================================
     9) OLAYLAR + KAYDIRMA ÇUBUKLARI (scroll.js CustomScroll)
     ============================================================ */
  /* ---------- TIKLA → PROFİL (Task 42 — kullanıcı: "yedekteki oyuncuların
     profiline giremiyoruz düzelt"): yedek/rezerv satırı VE sahadaki oyuncu
     tıklanınca oyuncunun profili açılır. Sürükleme motoru 6px eşiği aşmadan
     click engellenmediğinden tık normal şekilde buraya düşer; gerçek
     sürüklemelerin click'i tacSuppressClick ile yutulur. ---------- */
  function tacOpenProfileFromRow(row) {
    if (!row || !tacTeam) return;
    var bi = parseInt(row.getAttribute("data-bi"), 10);
    var p = isNaN(bi) ? null : (tacBenchRefs[bi] || null);
    if (p) openPlayerFromBoard(p, tacTeam, { readOnly: tacMatchMode });
  }

  function tacOpenProfileFromToken(tk) {
    var name = tk && tk.getAttribute("data-pid");
    if (!name || !tacTeam) return;
    var list = tacTeam.players || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === name) { openPlayerFromBoard(list[i], tacTeam, { readOnly: tacMatchMode }); return; }
    }
  }

  /* ============================================================
     SAĞ TIK MENÜSÜ — tarayıcının kendi menüsü YERİNE kendi menümüz açılır.
     İLERİDE BÜYÜTÜLECEK (kullanıcı talebi): yeni öğeler için
     tacContextItems() listesine { label, hint?, disabled?, action } eklemek
     yeterli — menü iskeleti ve konumlandırma ortak.
     ============================================================ */
  var tacMenuEl = null;

  function tacCloseContextMenu() {
    if (tacMenuEl) { if (tacMenuEl.parentNode) tacMenuEl.parentNode.removeChild(tacMenuEl); tacMenuEl = null; }
  }

  function demoteBenchToRezerv(p) {
    /* Sabit yuvadan çıkar: yuva BOŞ kalır, alttaki oyuncular yukarı kaymaz. */
    if (Array.isArray(tacTeam.benchSlots)) {
      var sid = String(p.id);
      for (var si = 0; si < tacTeam.benchSlots.length; si++) {
        if (String(tacTeam.benchSlots[si]) === sid) tacTeam.benchSlots[si] = null;
      }
    }
    p.reserveOnly = true;
    var order = tacBenchOrdered(tacTeam).slice();
    var fi = order.indexOf(p);
    if (fi >= 0) order.splice(fi, 1);
    order.push(p); /* rezerv bölümünün SONUNA — yedek sıralaması oynamaz (#N1) */
    tacTeam.benchOrder = order.map(function (q) { return q.id; });
    showToast(p.name + " rezerve geçti — yedek yuvası BOŞ kaldı");
    renderTactics();
  }

  function demoteXItoRezerv(idx, p, incoming) {
    var st = tacStateOf(tacTeam);
    st.xi[idx] = incoming || null;
    if (incoming) {
      delete incoming.reserveOnly;
      if (Array.isArray(tacTeam.benchSlots)) {
        var iid = String(incoming.id);
        for (var si = 0; si < tacTeam.benchSlots.length; si++) {
          if (String(tacTeam.benchSlots[si]) === iid) tacTeam.benchSlots[si] = null;
        }
      }
    }
    var order = tacBenchOrdered(tacTeam).slice();
    var fi = order.indexOf(p);
    if (fi >= 0) order.splice(fi, 1);
    order.push(p);
    tacTeam.benchOrder = order.map(function (q) { return q.id; });
    showToast(p.name + " rezerve geçti" + (incoming ? " — ilk 11'e " + incoming.name + " geldi" : ""));
    renderTactics();
  }

  /* Menü öğeleri — buradan büyütülür */
  function tacContextItems(p, where) {
    var items = [];
    if (where.type === "slot") {
      var st = tacStateOf(tacTeam);
      /* slotIsGk tacApplyMove içinde tanımlıdır — burada oyuncu üzerinden bak */
      var curP = st.xi[where.idx] || null;
      var slotGk = !!(curP && tacSlotKindOf(curP) === "gk");
      if (slotGk) {
        var gk = null;
        for (var gi = 0; gi < tacBenchRefs.length; gi++) {
          var gp = tacBenchRefs[gi];
          if (gp && gp !== p && st.xi.indexOf(gp) < 0 && tacSlotKindOf(gp) === "gk") { gk = gp; break; }
        }
        items.push({ label: "Rezervlere Koy", disabled: !gk, hint: gk ? "kaleye " + gk.name + " geçer" : "yedek/rezervde başka kaleci yok",
          action: function () { demoteXItoRezerv(where.idx, p, gk); } });
      } else {
        var fill = null;
        var order0 = tacBenchOrdered(tacTeam);
        for (var fi = 0; fi < order0.length; fi++) {
          var q = order0[fi];
          if (q && q !== p && st.xi.indexOf(q) < 0 && tacSlotKindOf(q) !== "gk") { fill = q; break; }
        }
        items.push({ label: "Rezervlere Koy", disabled: !fill, hint: fill ? "ilk 11'e " + fill.name + " gelir" : "yedek listesi boş",
          action: function () { demoteXItoRezerv(where.idx, p, fill); } });
      }
    } else {
      var inRezerv = where.idx >= TAC_BENCH_CAP;
      items.push({ label: "Rezervlere Koy", disabled: inRezerv, hint: inRezerv ? "zaten rezervde" : null,
        action: function () { demoteBenchToRezerv(p); } });
    }
    /* Kaptan / 2. kaptan — sağ tık ve uzun basma menüsünden de seçilebilir. */
    var curCap = B.captainOf ? B.captainOf(tacTeam) : null;
    var curVice = B.viceCaptainOf ? B.viceCaptainOf(tacTeam) : null;
    items.push({ label: "Kaptan Yap", hint: curCap && curCap.id === p.id ? "şu an kaptan" : "sarı pazu bandı",
      disabled: !!(curCap && curCap.id === p.id),
      action: function () { B.setCaptain(tacTeam, p, "cap"); renderTactics(); } });
    items.push({ label: "2. Kaptan Yap", hint: curVice && curVice.id === p.id ? "şu an 2. kaptan" : "mavi pazu bandı",
      disabled: !!(curVice && curVice.id === p.id),
      action: function () { B.setCaptain(tacTeam, p, "vice"); renderTactics(); } });
    return items;
  }

  /* ---------- PAZU BANDI SEÇİMİ ---------- */
  function tacArmbandSync() {
    var ab = document.getElementById("tacAuthBadge");
    if (ab && window.OTORITE && window.OTORITE.ensureAuthority) {
      var au = window.OTORITE.ensureAuthority();
      ab.textContent = "Otorite Lv " + au.level + "/8";
      ab.setAttribute("data-tip", "OTORİTE: LV " + au.level + "/8 (" + au.name + ")\nKaptanlık seçimlerinde soyunma odası ağırlığını belirler.");
    }
    var cap = $("tacCapBtn"), vice = $("tacViceBtn"), pitch = $("tacPitch");
    if (cap) cap.classList.toggle("on", tacArmbandMode === "cap");
    if (vice) vice.classList.toggle("on", tacArmbandMode === "vice");
    if (pitch) pitch.classList.toggle("tac-armband-picking", !!tacArmbandMode);
  }

  function tacSetArmbandMode(mode) {
    tacArmbandMode = (tacArmbandMode === mode) ? null : mode;
    tacArmbandSync();
    if (tacArmbandMode) {
      showToast(tacArmbandMode === "cap"
        ? "Kaptan seç: sarı bant takılacak oyuncuya dokun."
        : "2. kaptan seç: mavi bant takılacak oyuncuya dokun.");
    }
  }

  function tacApplyArmband(p) {
    if (!p || !tacArmbandMode) return false;
    var ok = B.setCaptain ? B.setCaptain(tacTeam, p, tacArmbandMode) : false;
    if (ok) {
      tacArmbandMode = null;
      tacArmbandSync();
      renderTactics();
    }
    return ok;
  }

  function tacOpenContextMenu(e, where) {
    var p = null;
    if (where.type === "slot") {
      var st = tacStateOf(tacTeam);
      p = st.xi[where.idx] || null;
    } else {
      p = tacBenchRefs[where.idx] || null;
    }
    if (!p || !tacTeam) return;
    e.preventDefault();
    e.stopPropagation();
    tacCloseContextMenu();
    var items = tacContextItems(p, where);
    var menu = document.createElement("div");
    menu.className = "tac-ctx-menu";
    var head = document.createElement("div");
    head.className = "tac-ctx-head";
    head.textContent = p.name;
    menu.appendChild(head);
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tac-ctx-item" + (it.disabled ? " off" : "");
      b.innerHTML = tacEscAttr(it.label) + (it.hint ? '<span class="tac-ctx-hint">' + tacEscAttr(it.hint) + "</span>" : "");
      if (!it.disabled) {
        b.addEventListener("click", function (ev) {
          ev.stopPropagation();
          tacCloseContextMenu();
          it.action();
        });
      }
      menu.appendChild(b);
    });
    document.body.appendChild(menu);
    /* Menü, oyun tuvalinin (özel ekranın) DIŞINA taşmasın. Kök zoom
       olduğu için clientX/Y ekran px'i; menü left/top ise tuval px'i.
       Bu yüzden konumu tuval dikdörtgenine göre çevirip sınırlıyoruz. */
    var canvas = (window.UI && UI.canvas) ? UI.canvas() : document.querySelector(".game");
    var ratio = (window.UI && UI.measure) ? (UI.measure() || 1) : 1;
    var cr = canvas ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    var pad = 8;
    var cw = cr.width / ratio;
    var ch = cr.height / ratio;
    var mw = menu.offsetWidth || 220;
    var mh = menu.offsetHeight || 160;
    var x = ((e.clientX - cr.left) / ratio);
    var y = ((e.clientY - cr.top) / ratio);
    x = Math.max(pad, Math.min(x, cw - mw - pad));
    y = Math.max(pad, Math.min(y, ch - mh - pad));
    menu.style.left = (cr.left / ratio + x) + "px";
    menu.style.top = (cr.top / ratio + y) + "px";
    tacMenuEl = menu;
  }

  function tacBindEvents() {
    $("tacticsBack").addEventListener("click", function () {
      if (tacEditMode) { tacExitEdit(false); showToast("Diziliş düzenmesi iptal edildi"); }
      if (tacMatchMode) { closeForMatch(); return; }
      var cb = tacReturnCb;
      tacReturnCb = null;
      if (cb) { cb(); return; }
      showScreen("dashboardScreen");
    });

    $("tacGearBtn").addEventListener("click", function () {
      if (tacEditMode) { showToast("Önce KAYDET ya da İPTAL'e bas"); return; }
      tacEnterEdit();
    });
    var autoXI = $("tacAutoXI");
    if (autoXI) autoXI.addEventListener("click", tacAutoSelectBestXI);
    $("tacEditSave").addEventListener("click", function () { tacExitEdit(true); });
    $("tacEditCancel").addEventListener("click", function () { tacExitEdit(false); });

    $("tacFormPrev").addEventListener("click", function () {
      if (tacEditMode) return;
      var list = tacFormationList(tacTeam);
      tacFormIdx = (tacFormIdx - 1 + list.length) % list.length;
      var st = tacStateOf(tacTeam);
      st.formation = list[tacFormIdx].name;
      st.xi = tacFillXIFromSet(tacTeam, list[tacFormIdx], (st.xi || []).filter(Boolean));
      tacSyncXISet(tacTeam, tacTeam.tactics.active);
      renderTactics();
    });

    $("tacFormNext").addEventListener("click", function () {
      if (tacEditMode) return;
      var list = tacFormationList(tacTeam);
      tacFormIdx = (tacFormIdx + 1) % list.length;
      var st = tacStateOf(tacTeam);
      st.formation = list[tacFormIdx].name;
      st.xi = tacFillXIFromSet(tacTeam, list[tacFormIdx], (st.xi || []).filter(Boolean));
      tacSyncXISet(tacTeam, tacTeam.tactics.active);
      renderTactics();
    });

    $("tacFormBtn").addEventListener("click", function () {
      if (tacEditMode) return;
      showToast(tacTeam.tactics.custom
        ? "Özel diziliş dahil < > ile gez — düzenlemek için çarka bas"
        : "Dizilişi < ve > butonlarıyla değiştir");
    });

    $("tacTemplateBtn").addEventListener("click", function () {
      if (tacEditMode) return;
      tacToggleTplPanel();
    });

    /* TOP DURUMU BUTONLARI (Task 39 — panelin sağ üstü; Task 40: HER İKİSİNDE) */
    var posBizde = $("tacPosBizde"), posRakip = $("tacPosRakip"), posIki = $("tacPosIki");
    if (posBizde) posBizde.addEventListener("click", function () { tacSetPossession("bizde"); });
    if (posRakip) posRakip.addEventListener("click", function () { tacSetPossession("rakipte"); });
    if (posIki) posIki.addEventListener("click", tacSetAvgView);

    $("tacTplList").addEventListener("click", function (e) {
      if (tacAvgView) { showToast("Ortalama görünümde şablon seçilmez — TOP BİZDEYKEN ya da TOP RAKİPTEYKEN seç"); return; }
      var chip = e.target && e.target.closest ? e.target.closest(".tac-tpl-chip") : null;
      var st = tacStateOf(tacTeam);
      if (!chip || !st) return;
      var key = chip.getAttribute("data-tpl");
      /* TEK SEÇİM: hangi çipe basılırsa basılsın ötekiler kapanır. Ayrıca
         hazır şablon seçimi ÖZEL durumunu temizler ve o şablonun fabrika
         ayarlarını geri yükler — böylece üstte tek bir şablon görünür. */
      st.template = key;
      st.tplSettings[key] = Object.assign({}, tacTemplateBaseOf(key, tacTeam.tactics.active));
      /* ŞABLON SENKRONU (kullanıcı: "hazır taktiği bir yerde ayarlayınca örn
         gegenpress diğer taraftada hazır gegenpress ayarlarına geçsin"):
         ÖBÜR faz da AYNI hazır şablona geçer ve KENDİ fabrika değerlerini
         alır — hücum fazı vals, savunma fazı defVals. İki fazın ayarı
         sonradan ayrı ayrı değiştirilebilir; ÖZEL durum yine faza özel kalır. */
      var otherPhase = tacTeam.tactics.active === "rakipte" ? "bizde" : "rakipte";
      var otherSt = tacTeam.tactics.states && tacTeam.tactics.states[otherPhase];
      if (otherSt && otherSt !== st) {
        otherSt.template = key;
        otherSt.tplSettings[key] = Object.assign({}, tacTemplateBaseOf(key, otherPhase));
      }
      tacRenderTplPanel();
      renderTactics();
    });

    /* ayar tıklaması: satırı YERİNDE güncelle (panel kaybolmadan) — AKTİF DURUMUN ayarı.
       HER İKİSİNDE (ortalama) görünümde talimatlar salt okunurdur. */
    $("tacSettings").addEventListener("click", function (e) {
      var step = e.target && e.target.closest ? e.target.closest(".tac-step") : null;
      if (!step) return;
      if (tacAvgView) { showToast("Ortalama görünümde ayar değişmez — düzenlemek için TOP BİZDEYKEN ya da TOP RAKİPTEYKEN seç"); return; }
      var row = step.closest(".tac-setting-row");
      var key = step.getAttribute("data-key");
      var lv = parseInt(step.getAttribute("data-lv"), 10);
      var st = tacStateOf(tacTeam);
      if (!st.tplSettings[st.template]) st.tplSettings[st.template] = Object.assign({}, tacTemplateBaseOf(st.template, tacTeam.tactics.active));
      st.tplSettings[st.template][key] = lv;
      var steps = row.querySelectorAll(".tac-step");
      for (var i = 0; i < steps.length; i++) steps[i].classList.toggle("on", (i + 1) <= lv);
      row.querySelector(".tac-setting-lbl").textContent = tacSettingLabelOf(tacTeam, key, lv);
      /* Ayar fabrika değerinden ayrıldıysa üstte ÖZEL yazsın, çiplerin
         hiçbiri seçili kalmasın; değer fabrikaya dönerse etiket de döner. */
      tacSyncTemplateChrome();
    });

    var benchScroll = $("tacBenchScroll");
    tacBenchScrollObj = benchScroll ? new CustomScroll(
      benchScroll,
      benchScroll.querySelector(".scroll-content"),
      $("tacBenchThumb")
    ) : null;

    var setScroll = $("tacSettingsScroll");
    tacSettingsScrollObj = setScroll ? new CustomScroll(
      setScroll,
      $("tacSettings"),
      $("tacSettingsThumb")
    ) : null;

    var dashCard = $("dashTacticsCard");
    if (dashCard) dashCard.addEventListener("click", openTacticsScreen);

    /* Task 42 — TIKLA → PROFİL: yedek + rezerv satırları ve sahadaki oyuncular
       (HEP İKİSİNDE ortalama görünümü dahil) tıklanınca profiline git */
    var benchListEl = $("tacBenchList"), resListEl = $("tacReserveList"), pitchEl = $("tacPitch");
    if (benchListEl) benchListEl.addEventListener("click", function (e) {
      var row = e.target && e.target.closest ? e.target.closest(".tac-bench-row") : null;
      if (!row) return;
      if (tacArmbandMode) {
        var biA = parseInt(row.getAttribute("data-bi"), 10);
        if (!isNaN(biA) && tacBenchRefs[biA]) tacApplyArmband(tacBenchRefs[biA]);
        return;
      }
      tacOpenProfileFromRow(row);
    });
    if (resListEl) resListEl.addEventListener("click", function (e) {
      var row = e.target && e.target.closest ? e.target.closest(".tac-bench-row") : null;
      if (!row) return;
      if (tacArmbandMode) {
        var biR = parseInt(row.getAttribute("data-bi"), 10);
        if (!isNaN(biR) && tacBenchRefs[biR]) tacApplyArmband(tacBenchRefs[biR]);
        return;
      }
      tacOpenProfileFromRow(row);
    });
    if (pitchEl) pitchEl.addEventListener("click", function (e) {
      var tk = e.target && e.target.closest ? e.target.closest(".tac-token") : null;
      if (!tk || tk.style.display === "none") return;
      /* PAZU BANDI MODU: tıkla → kaptan / 2. kaptan ata */
      if (tacArmbandMode) {
        var siA = parseInt(tk.getAttribute("data-si"), 10);
        var stA = tacStateOf(tacTeam);
        if (!isNaN(siA) && stA.xi[siA]) tacApplyArmband(stA.xi[siA]);
        return;
      }
      /* Task 44 — DÜZENLEMEDE TIKLA → MEVKİ: oyuncu taşıma yerine mevki döngüsü
         (CM → CDM → CAM → CM). Normal modda tık profili açar (Task 42). */
      if (tacEditMode) {
        var si = parseInt(tk.getAttribute("data-si"), 10);
        if (!isNaN(si)) tacCycleSlotPos(si);
        return;
      }
      tacOpenProfileFromToken(tk);
    });
    var capBtnEl = $("tacCapBtn"), viceBtnEl = $("tacViceBtn");
    if (capBtnEl) capBtnEl.addEventListener("click", function (e) { e.stopPropagation(); tacSetArmbandMode("cap"); });
    if (viceBtnEl) viceBtnEl.addEventListener("click", function (e) { e.stopPropagation(); tacSetArmbandMode("vice"); });

    /* SAĞ TIK MENÜSÜ — sahadaki oyuncu + yedek/rezerv satırları.
       Tarayıcının kendi menüsü açılmaz (kullanıcı talebi; menü ileride
       büyütülecek — bkz. tacContextItems). */
    if (pitchEl) pitchEl.addEventListener("contextmenu", function (e) {
      var tk = e.target && e.target.closest ? e.target.closest(".tac-token") : null;
      if (!tk || tk.style.display === "none") return;
      var siC = parseInt(tk.getAttribute("data-si"), 10);
      if (isNaN(siC)) { e.preventDefault(); return; }
      tacOpenContextMenu(e, { type: "slot", idx: siC });
    });
    [benchListEl, resListEl].forEach(function (lstEl) {
      if (!lstEl) return;
      lstEl.addEventListener("contextmenu", function (e) {
        var row = e.target && e.target.closest ? e.target.closest(".tac-bench-row") : null;
        if (!row) return;
        e.preventDefault();
        var biC = parseInt(row.getAttribute("data-bi"), 10);
        if (isNaN(biC)) return;
        tacOpenContextMenu(e, { type: "bench", idx: biC });
      });
    });
    document.addEventListener("click", tacCloseContextMenu);
    document.addEventListener("contextmenu", function (e) {
      if (tacMenuEl && tacMenuEl.contains(e.target)) return;
      tacCloseContextMenu();
    });
    document.addEventListener("scroll", tacCloseContextMenu, true);
    window.addEventListener("resize", tacCloseContextMenu);
    tacArmbandSync();
  }

  tacInjectMarkup(function () {
    tacBindEvents();
    tacMarkupReady = true;
    if (tacPendingOpen) {
      tacPendingOpen = false;
      openTacticsScreen();
    }
  });

  /* ============================================================
     10) MODÜL API'Sİ — main.js köprüsüne kaydolunur
     ============================================================ */
  window.TAKTIK_TAHTASI = {
    version: "v12",
    initTactics: initTactics,
    sanitizeXI: tacSanitizeXI,
    syncSharedXI: tacSyncShared,
    setPhaseFormation: tacSetPhaseFormation,
    setPhaseTactics: tacSetPhaseTactics,
    renderDashPreview: renderDashTacticsPreview,
    openScreen: openTacticsScreen,
    render: renderTactics,
    /* Task 44 — YENİ KARİYER: modül içi tüm oturum durumu sıfırlanır
       (eski kariyerin tahtası, düzenleme modu, ortalama görünüm, panel
       taşınmaz — kullanıcı: "her kariyer kuruluşunda önceki kariyerleri ve
       herşeyi ramden at") */
    resetForNewCareer: function () {
      tacTeam = null;
      tacMatchMode = false;
      tacMatchCtx = null;
      tacEditMode = false;
      tacEditSlots = null;
      tacAvgView = false;
      tacTplPanelOpen = false;
      tacMatchHeader(false);
      var panel = $("tacTplPanel"), tplBtn = $("tacTemplateBtn");
      if (panel) panel.classList.remove("open");
      if (tplBtn) tplBtn.classList.remove("open");
      var pitch = $("tacPitch");
      if (pitch) {
        pitch.classList.remove("editing");
        Array.prototype.slice.call(pitch.querySelectorAll(".tac-cell")).forEach(function (el) { el.remove(); });
      }
      var fc = $("tacFormChanger"), tb = $("tacTemplateBtn"), eh = $("tacEditHint"), ea = $("tacEditActions"), gear = $("tacGearBtn");
      if (fc) fc.style.display = "";
      if (tb) tb.style.display = "";
      if (eh) eh.style.display = "none";
      if (ea) ea.style.display = "none";
      if (gear) gear.classList.remove("on");
      var hint = $("tacDragHint");
      if (hint) { hint.textContent = ""; hint.style.display = "none"; }
    },
    /* Task 43 — profilden TAHTAYA dönüş: ekranın son hali korunur (ortalama
       görünüm dahil), yalnız kaydırma çubukları tazelenir */
    refreshAfterBack: function () {
      setTimeout(function () {
        if (tacBenchScrollObj) tacBenchScrollObj.refresh();
        if (tacSettingsScrollObj) tacSettingsScrollObj.refresh();
      }, 60);
      setTimeout(function () {
        if (tacBenchScrollObj) tacBenchScrollObj.refresh();
        if (tacSettingsScrollObj) tacSettingsScrollObj.refresh();
      }, 400);
    },
    state: function () { return tacTeam && tacTeam.tactics; },
    activeState: tacStateOf,
    setPossession: tacSetPossession,
    setAvgView: tacSetAvgView,
    settingDefs: tacSettingDefsOf,
    formations: function () { return TAC_FORMATIONS; },
    templates: function () { return TAC_TEMPLATES; },
    templateVals: tacTemplateVals,
    customNameFromSlots: tacFormationNameFromSlots,
    posKeyOfSlot: tacPosKeyOfSlot,
    tierFromY: tacTierFromY,
    kindFromY: tacKindFromY,
    autoPickXI: tacAutoPickXI,
    benchOf: tacBenchOf,
    benchOrdered: tacBenchOrdered,
    applyMove: tacApplyMove,
    /* MAÇ MODU — mac-taktik/mac-motoru köprüsü */
    openForMatch: openForMatch,
    closeForMatch: closeForMatch,
    isMatchMode: function () { return tacMatchMode; },
    formationList: function (team) { return tacFormationList(team || tacTeam); },
    phaseVals: tacPhaseVals,
    matchPlan: tacMatchPlan,
    benchIds: tacBenchIds
  };

  B.register(window.TAKTIK_TAHTASI);
})();
