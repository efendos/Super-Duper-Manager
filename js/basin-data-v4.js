/* ============================================================
   BASIN 4.0 — DERBİ AĞIRLIKLI HAVUZ BÜYÜTMESİ (kullanıcı:
   "basın datalarını da daha fazla büyüt, derbilerde de önümüze çıksın")
   · Derbi bloğu: konu="derbi", baglam=["derbi"] → derbi basın toplantılarının
     focusTopics süzgecine tam oturur (main.js basınCtx.push("derbi")).
   · Kişilik/oyuncu, transfer, yönetim-kriz, taktik-rakip, sakatlık blokları:
     her sorunun 5 cevabı TEK TEK yazıldı (2 olumlu + 1 nötr + 2 olumsuz).
   · Yer tutucular: {KISI} = oyuncu/izci adı, {KULUP} = kulübümüz, {HOCA} = menajer.
   ============================================================ */
(function () {
  "use strict";
  if (!window.BASIN_SORULARI) return;
  var all = window.BASIN_SORULARI.sorular || [];
  /* v4 tekrar çalıştırılırsa üst üste eklenmesin */
  if (all.some(function (q) { return q && /^v4_/.test(String(q.id || "")); })) return;

  function a(ton, metin, yanit) { return { ton: ton, metin: metin, yanit: yanit }; }
  function q5(id, konu, soru, p1, p2, pn, n1, n2, opts) {
    opts = opts || {};
    return {
      id: id,
      kategori: opts.kategori || "genel",
      konu: konu,
      soru: soru,
      kisi: opts.kisi || [],
      baglam: opts.baglam || [],
      takip: opts.takip || undefined,
      agirlik: opts.agirlik != null ? opts.agirlik : 1.05,
      cevaplar: [a("olumlu", p1[0], p1[1]), a("olumlu", p2[0], p2[1]), a("notr", pn[0], pn[1]), a("olumsuz", n1[0], n1[1]), a("olumsuz", n2[0], n2[1])]
    };
  }

  var Q = [];

  /* ---------- A) DERBİ BLOĞU ---------- */
  Q.push(q5("v4_db1", "derbi", "Derbiye bu kadar yaklaşırken içerideki baskıyı nasıl yönetiyorsunuz?",
    ["Baskıyı bizim ona çevirdiğimizü söyleyebilirim. Kartal gibi çalışıyoruz; tribün bize enerji veriyor, gerisini saha konuşur.", "Salonda mikrofonlar tutuldu; hocanın sakineşliği not alındı."],
    ["Bu maçları sakin kafayla oynayan kazanır. Oyuncularıma tek cümle kurdum: rutinini bozma, işin eğlencesini yaşa.", "„Rutinini bozma” vurgusu gazete köşelerine düştü."],
    ["Baskının tamamen yok demeye dilim varmıyor; profesyonelce idare ediyoruz. İçeride hava normale yakın.", "Gazeteci „normale yakın” ifadesini kaydetti."],
    ["İtirazım yok, evet içeride gerilim var. Herkes derbi konuşuyor, antrenmanda bile. Bunu yönetecek birini arıyorsak ben değilim.", "Salonda kaşlar çatıldı; „gerilim var” cümlesi manşet oldu."],
    ["Bu soruyu beğenmedim açıkçası. Baskıyı siz şişiriyorsunuz, biz oyuncularımızı ezberletiyor sunuz gibi görünüyor. Kusura bakmayın.", "Hocanın tepkisi mikrofonlarda kısa bir sessizlik yarattı."]
  ));
  Q.push(q5("v4_db2", "derbi", "Derbide açık mı oynayacaksınız, kontrollü mi? Planınız nedir?",
    ["Kimliğimiz belli: topa sahip çıkıp oyunu rakip yarıya taşırız. Derbi de farklı oynamaz; biz farklı olmayız.", "„Biz farklı olmayız” cümlesi tribünde alkışlandı."],
    ["Rakibi tanıyoruz; zaafları konuşuldu. Plan: yüksek başlangıç, hızlı ikinci top, kanatlarda fazlalık. Detay masada kalır.", "Gazeteci not defterini kapattı: „detay masada kalır” diyor."],
    ["Maç nasıl giderse ona göre şekillenir. Açık mı kapalı mı sorusunun cevabı ilk 20 dakikada belli olur.", "„İlk 20 dakika” yorumu stüdyoda tartışma açtı."],
    ["Plan diye bir şey kalmadı maalesef; sakatlıklar ve cezalar zorla değiştirdi. Elindeki kartla oynamak zorundasın.", "Kötümser tablo başlığa aday görüldü."],
    ["Sırrını açıklayacak değilim ya… Bunu sormanın yarısı baskı kurmak. Planı saha içinde konuşuruz, sizinle değil.", "Hocanın kapalı yanı sorunun ardından alaycı manşetlere konu oldu."]
  ));
  Q.push(q5("v4_db3", "derbi", "Derbi öncesi hakem seçimleri ve VAR tartışmaları sizde endişe yaratıyor mu?",
    ["Hakemlere güveniyoruz; kurallar herkes için aynı. VAR'ın ofsayt kontrolü gibi net işlerde hiç sorun görmüyorum.", "„Net işlerde sorun yok” çıkışı hakemler kurumunca sessiz karşılandı."],
    ["Tartışmalar medyada büyüyor; biz filtreleyip içeri almıyoruz. Oyuncu duvarı sağlam.", "Salonda takdir görüldü: „oyuncu duvarı sağlam”."],
    ["Her maçta olduğu gibi hakem de derbide değişken. İyi yönetirse sorun yok; yönetemezse hepimiz zorlanırız.", "Gazeteci „değişken” vurgusunu manşet kenarına aldı."],
    ["Dürüst olayım: son derbilerdeki bazı kararlar hâlâ kafamda soru işareti. Konuşmayı hak eden pozisyonlar var.", "„Soru işareti” ifadesi tartışma yarattı."],
    ["VAR'a güveni kaybettiysen iş zor. Geçen haftaki pozisyona kimse açıklama getiremedi; bu böyle giderse ne diyeyim.", "Hocanın serzenişini yakalayan muhabir akşam bültenine taşıdı."]
  ));
  Q.push(q5("v4_db4", "derbi", "Tribünün derbideki rolünü ne kadar önemsiyorsunuz?",
    ["On ikinci oyuncu derbide gerçekten sahaya çıkar. Desteğimizle rakip yarı sahayı kapatırız; kapalı tribün bile bizi durduramaz.", "Hocanın coşkusu mikrofonlarda yankılandı."],
    ["Tribün iyi günümüzde farkı kapatır, kötü günümüzde umudu korur. Bu derbiye de aynı dua ile çıkıyoruz.", "„Aynı dua ile” cümlesi sosyal medyada paylaşıldı."],
    ["Tribün etkisi elbette var ama ona bel bağlayıp plan yapmıyoruz. Sahada 11 kişi oynayacağız.", "Dengeli yorum not edildi."],
    ["Söylemek acı ama tribün artık eskisi gibi omuz vermiyor; sonuç gecikince sabır azalıyor. Bu bizim için ders.", "„Sabır azalıyor” tespiti manşet köşesine kondu."],
    ["Bilet fiyatkarma tartışmasını siz açtınız, ben değil. Taraftar maça soğuk gelirse sorumluluğu kaybeden tarafta aramayın.", "Hocanın sert çıkışı salonu ikiye böldü."]
  ));
  Q.push(q5("v4_db5", "derbi", "Derbinin favorisi kimdir sence? Rakip güçlü mü siz mi?",
    ["Favori kimse değiliz; kimse bizi evinde durduramaz. İlk düdükle kağıt üstü silinir.", "„Kağıt üstü silinir” sözü tribünde slogan gibi yankılandı."],
    ["Derbi denklemleri çizelgeyle bitmez; hazırlık sürenin kalitesi konuşur. Biz iyi hazırız.", "„Hazırlık kalitesi” vurgusu analiz köşelerinde yankı buldu."],
    ["Buna oyuncular gibi ben de kapalıyım; favori söylemek tribüne yük bindirir. Maç oynanacak, sonra konuşuruz.", "Hocanın kapalı yanı anlayışla karşılandı."],
    ["Favori sorusunu sevmiyorum; şu an formumuz rakibin çok altında. Gerçeği söylemek gerekir: deplasmanda işimiz çok zor.", "Karamsar tablo akşam haberlerine düştü."],
    ["Rakip bizi iki maçtır rahat geçiyor; favori ben olsam da siz olsanız fark etmez. Sonuç belli gibi.", "Hocanın ümitsiz tonu basında büyük yankı buldu."]
  ));
  Q.push(q5("v4_db6", "derbi", "Derbi öncesi kadronuzda sakatlık durumu ne alemde?",
    ["Sağlık ekibi gurur kaynağımız; derbi için tam kadroyuz. Herkes formada, rekabet hattı güçlü.", "„Tam kadro” müjdesi salonu rahatlattı."],
    ["İki oyuncumuz takımdan ayrı çalışıyor; perşembe karar veririz. Kimse riske girmez, derbi değil her şeydir.", "„Derbi değil her şeydir” çıkışı takdir topladı."],
    ["Liste uzun ama kayıp kader; derbiyize hazır isimler var. Antrenmanda son röntgen alınır.", "Gazeteci son röntgeni bekleyeceğini yazdı."],
    ["Dürüst olayım: kadro sancılı. Üç isim izli, biri şüpheli. Derbi planı bu tabloya göre kurulacak.", "Kötü haber manşet olmaya aday."],
    ["Sağlık raporu bana bile geç geliyor; bu durumda soruyu ben size sorayım: kadromuza kim dokundu?", "Hocanın örtülü suçlaması kulüp koridorlarında konuşuldu."]
  ));
  Q.push(q5("v4_db7", "derbi", "Derbide yıldız oyuncunuzu bir ara dinlendirmeyi düşünüyor musunuz?",
    ["Derbide dinlenme yok; yıldız maçı yıldız kazanır. {KISI} formada olacak, tartışmayı kapatıyorum.", "„Tartışmayı kapatıyorum” tonu kararlı bulundu."],
    ["Rutin işleri çarpıtırız; {KISI} hatta ilk 20 dakika rotasyonla denenebilir. Kupon perşembe netleşir.", "Gazeteci rotasyon ihtimalini yazdı."],
    ["{KISI} üst üste üç maç oynadı; dakika yönetimi elbette konuşulur. Kararı maç günü veririz.", "Dengeli ton not edildi."],
    ["{KISI}'nin forması geçen üç maçta düştü; derbide aynı hatayı yaparsak suç bende. Açık konuşuyorum.", "„Forması düştü” cümlesi spor forumlarında tartışma açtı."],
    ["{KISI}'nin derbiye yetişip yetişmediğini sağlık ekibinden öğrenen biri olsa görüştüğümüzü söylerdim. Bilgi akışı sıfır.", "Hocanın içeri sızan serzenişini kaynaklar doğruladı."]
  ));
  Q.push(q5("v4_db8", "derbi", "Rakibin son haftalardaki yükselişini nasıl okuyorsunuz?",
    ["Rakip iyi oynuyor evet ama derbi ayrı bir denklemdir; form kağıdı 90 dakikada çöpe gider.", "„Form kağıdı çöpe gider” cümlesi tribünlere konu oldu."],
    ["Rakip analizini ekibim 8 maç üzerinden yaptı; güçlü ve zayıf yanlar masada. Onlara göre plan kuracağız.", "Analiz odaklı yaklaşım takdir edildi."],
    ["Rakibin yükselişi gerçek; inkâr etmenin anlamı yok. Bizim işimiz kendi oyunumuzu sahaya koymak.", "Dengeli yorum kaydedildi."],
    ["Rakip şu an ligimizin en iyi takımı; bunu söylemek kolay değil ama doğru. Derbi favorisi onlar.", "Karamsar değerlendirme manşet adayı."],
    ["Rakip iyi mi? Biz kötüyüz; fark bu. Yönetim transferde kapıyı açmadı, sahada bedelini ödüyoruz.", "Hocanın dolaylı eleştirisi yönetim koridorlarında konuşuldu."]
  ));
  Q.push(q5("v4_db9", "derbi", "Derbide beraberliği kabul mü? Puanı kimseye vermeyeceksiniz herhalde?",
    ["Beraberliği baştan kabul eden derbi kaybeder. Biz üç puan için sahaya çıkarız, başka şey düşünmüyoruz.", "„Baştan kabul eden kaybeder” çıkışı beğeni topladı."],
    ["Maç akışına göre 90. dakikada bir puan da değer kazanabilir. Ama niyetimiz her zaman kazanmak.", "Gazeteci niyet vurgusunu kaydetti."],
    ["Beraberlik kötü sonuç değil ama planlamada hedefimiz üç puan. Saha gösterir.", "Not edildi: „saha gösterir”."],
    ["Açık konuşayım: deplasmanda bir puan bizim için iyi sonuç. Bunu herkes biliyor, ben de saklamıyorum.", "„Bir puan iyi sonuç” çıkışı tribünde tepki topladı."],
    ["Beraberlik mi… Geçen derbide de aynı laflar söylendi, sonra 3-0 yenildik. Söz değil iş lazım.", "Hocanın acı tespiti akşam bülteninde geniş yer buldu."]
  ));
  Q.push(q5("v4_db10", "derbi", "Derbiden sonra hedefiniz ne? Kazanırsanız/kaybederseniz planınız değişir mi?",
    ["Kazanırsak hedefe sıfır mesafe; kaybedersek de yol aynı: kendi oyunumuz. Plan değişmez, karakter değişmez.", "„Karakter değişmez” cümlesi köşe yazılarında kullanıldı."],
    ["Derbi bir hafta, sezon 38 maç. Üç puan alırsak bayram gibi; almazsak pazartesi yeniden çalışırız.", "Hocanın ölçülü tonu stüdyoda beğeni topladı."],
    ["Sonuç tabloya bakalım; hedef konuşmasını maç sonrası yaparım. Şimdi hazırlık var.", "Kapalı yan anlayışla karşılandı."],
    ["Kaybedersek hedefi yeniden yazmak zorunda kalırız; yönetim tabloyu çok yakından izliyor. Bu gerçeği saklamam.", "„Yönetim izliyor” cümlesi manşet oldu."],
    ["Plan mı? Sezon ortasında plan cenderesi bize emanet. Derbiyi de geçemezsek konuşulacak şey çok.", "Hocanın istifaya yakın tonu dedikoduları büyüttü."]
  ));
  Q.push(q5("v4_db11", "derbi", "Derbi öncesi kart sınırındaki oyuncularınızı riske atacak mısınız?",
    ["Kadronun yarısı tek kart geride; korkarak oynayacak kimse yok. Disiplinle çıkıp işimizi yaparız.", "„Korkarak oynayacak kimse yok” tonu kararlı bulundu."],
    ["Riske atmakla korkak olmak arasındaki çizgiyi iyi okuyan bir kadromuz var. Talimat net: geç kalmadan müdahale, gereksiz faul yok.", "Talimat dili gazete analizlerinde övüldü."],
    ["Kart konusu 90 dakika içinde kendiliğinden çözülür; oyuncuyu fikirle zincirlemem.", "Not edildi: „zincirlemem”."],
    ["İki önemli isim tek kart geride ve derbi faul riski yüksek. Bu bizim için gerçek bir sorun.", "Sorun tespiti manşet kenarına düştü."],
    ["Sorun kart değil; hakem derbiyi yönetemezse kart sınırı katil olur. Bunu söyledikten sonra susuyorum.", "Hocanın uyarısı hakem tartışmasını yeniden alevlendirdi."]
  ));
  Q.push(q5("v4_db12", "derbi", "Derbide duran topların rolünü ne kadar önemsiyorsunuz?",
    ["Derbiler duran toplarla biter; bu hafta korner ve frikik çalıştık. Set parçaları kozumuz olacak.", "„Kozumuz olacak” tonu salonda alkışlandı."],
    ["Analiz ekibimiz rakibin hava topu zaaflarını çıkardı; plan hazır. Uygulamayı oyuncu yapar.", "„Plan hazır” çıkışı beğeni topladı."],
    ["Duran top her maçın parçası; derbide payı elbette artar ama tek koz olmaz.", "Dengeli yorum not edildi."],
    ["Duran topta iş işten geçmiş durumda; vazgeçilen çalışmalara dönmemiz gerekiyordu. Şimdi toparlamaya çalışıyoruz.", "Karamsar tablo köşe yazısına konu oldu."],
    ["Korner çalışması mı? Antrenmanda kimin ne çalıştığını takımdan soran olur diye söylemiyorum. Soruyu cevaplamayacağım.", "Hocanın kapalı yanı alaylı manşetlere taşındı."]
  ));
  Q.push(q5("v4_db13", "derbi", "Rakibin yeni teknik direktörü derbiyi değiştirir mi?",
    ["Yeni hocanın etkisi var; rakip artık baskıyla oynuyor. Bunu hazırlığımızda hesapladık, sürpriz olmaz.", "„Sürpriz olmaz” güveni salona yayıldı."],
    ["Yeni TD etkisi ilk üç maçta büyüktür; derbi onun imza maçı olur. Bizim imza maçı olmasın yeter.", "Hocanın esprili tonu mikrofonlarda gülüş topladı."],
    ["Hoca değişimi derbiyi bir parça değiştirir; öz aynıdır. Kadrolar konuşur.", "Dengeli değerlendirme not edildi."],
    ["Rakip hocayla yenilenmiş, biz gerilemişiz; denklem bu. İsterim ki tablo beni yalanlasın.", "Karamsar değerlendirme manşete aday."],
    ["Rakip yeni hocanın taktiği mi? Bize sorulan sorularda bir tutarlılık arıyorum. Konuşmayı kesiyorum.", "Hocanın sert çıkışı basın kuralları tartışmasını yeniden açtı."]
  ));
  Q.push(q5("v4_db14", "derbi", "Derbi haftasında kadro derinliğiniz yeterli mi? Rotasyon riskli mi?",
    ["Derinlik bizim atılım kartı; derbi sonrası haftaya da hesaplı devam ederiz. Her mevkide iki iyi isim var.", "„İki iyi isim” vurgusu analiz köşelerinde övüldü."],
    ["Rotasyonu derbi 11'inde değil, maç içindeki değişkenlikle yaparız. Kadro hazırlığı bitti.", "Gazeteci rotasyon notunu aldı."],
    ["Derinlik yeter mi derken lig gerçeğine bakmak lazım: 14'ümüz formada, gerisi genç. Yeter diyemem.", "„Gerisi genç” tespiti tartışma açtı."],
    ["Kadro bütçesi konuşulmadığı için derinlik konuşuyoruz; konu budur. Derbiye çıkacak kadro bugün açıklandı gibi.", "Hocanın dolaylı eleştirisi yönetimle gerilim yaratıyordu."],
    ["Rotasyon sorusu bana üç haftadır soruluyor; cevabı da değişmedi. Sabrımın sınırını siz zorluyorsunuz.", "Hocanın sabır uyarısı salonu sessizliğe gömdü."]
  ));

  /* ---------- B) KİŞİLİK / OYUNCU YÖNETİMİ ---------- */
  Q.push(q5("v4_k1", "kisi", "{KISI} ile sözleşme görüşmeleri nerede? Kulübe bağlanacak mı?",
    ["{KISI} ile masadayız ve niyetimiz ortak: uzatma. Rakamlar konuşuluyor; kulübe sözü belli.", "„Kulübe sözü belli” çıkışı beğeni topladı."],
    ["{KISI} burada mutlu; ben de onu mutlu etmeyi biliyorum. Süreç doğal akışında.", "Gazeteci mutluluk vurgusunu kaydetti."],
    ["{KISI}'nin durumu görüşme masasında; açıklama yapacak aşamada değiliz.", "Kapalı yan not edildi."],
    ["{KISI}'nin menajeri rakamları şişirdi; tablo zorlaştı. Bu şartlarla masada oturmak kulübümüze yazık.", "Menajer eleştirisi transfer gündemini büyüttü."],
    ["{KISI} ile konuşmak istediğimizde kapılar kapandı; şimdi de haber yapılıyor. Saygı çerçevesinde şaşkınım.", "Hocanın şaşkınlığı söylenti gündemini büyüttü."]
  , { kisi: ["sadik", "kariyerist"] }));
  Q.push(q5("v4_k2", "kisi", "{KISI} forması düşükken onu sahada tutmanın açıklaması nedir?",
    ["{KISI} antrenmanda herkesten çok ter döküyor; forma düşüşü istatistik yanılgısıdır. Güvenim tam.", "„Güvenim tam” çıkışı tribünde destek buldu."],
    ["{KISI}'nin rolü sadece gol değil; presden itibaren takımı taşıyor. Skor dışı katkı izlemeyi bilene sorulur.", "„Skor dışı katkı” ifadesi analiz köşelerinde kullanıldı."],
    ["{KISI} için dakika yönetimi yapıyoruz; geçici bir süreç. Forması normale döner.", "Dengeli ton not edildi."],
    ["{KISI} bu formayla sahada kalsa biz kaybederiz; kabul edelim. Alternatifleri denemek zorundayım.", "Kötümser tablo manşet adayı."],
    ["{KISI} konusunda beni sürekli sorgulayanlar sahaya çıkmıyor; kararımın sebebini sizden değil sahadan alıyorum. Konu kapandı.", "Hocanın sert kapanışı tartışmayı büyüttü."]
  , { kisi: ["formaAvcisi", "atesli"] }));
  Q.push(q5("v4_k3", "kisi", "{KISI} kadrodaki yerinden memnun değil diyorlar. Doğru mu?",
    ["{KISI} ile konuştuk; motivasyonu yüksek. Dedikoduların kaynağını merak edenler varsa kapımız açık.", "Hocanın esprili tonu mikrofonlarda gülüş topladı."],
    ["{KISI} oynamak isteyen bir oyuncu; bu bizim için zenginlik. Rotasyonla herkes forma bulacak.", "„Zenginlik” vurgusu takdir edildi."],
    ["{KISI} ile özel konuşmamı burada paylaşmam; iç dinamik içeri sızarsa kulüp zarar görür.", "Kapalı yan anlayışla karşılandı."],
    ["{KISI} memnuniyetsiz; bunu benden önce siz biliyorsunuz gibi. Menajerinin röportajları içeri sızdı.", "„Menajeri röportajları” cümlesi söylentiyi doğruladı."],
    ["{KISI} ile aramızda sorun varsa bunu basin yoluyla çözmeyeceğim. Bu soruyu cevaplamayacağım ve bundan sonra da cevaplamayacağım.", "Hocanın kapanışı gündemi daha da büyüttü."]
  , { kisi: ["kibirli", "kayitsiz"] }));
  Q.push(q5("v4_k4", "kisi", "Genç oyunculara dakika vermeme konusunda taraftar baskısı var. Ne diyorsunuz?",
    ["Altyapıdan çıkacaklar bizim geleceğimiz; {KISI} gibi isimler zaten forma buluyor. Baskı değil plan konuşalım.", "„Baskı değil plan” cümlesi beğeni topladı."],
    ["Genç oyuncu hazır olduğunda oynar; takvim benim elimde değil, performansın eli var. Sabır lazım.", "„Sabır lazım” vurgusu not edildi."],
    ["Dakika dağılımını haftalık antrenman verimi belirler; taraftarın gözüyle değil, veriyle bakıyorum.", "Veri odaklı yaklaşım takdir edildi."],
    ["Gençlerimize yol gösteremediğimiz doğru; ilk 11'de yer bulmak bir takım politikası işi. Bu politikada hata varsa kabul ederim.", "Hocanın kabulü tartışma yarattı."],
    ["Taraftar baskısıyla futbolcu oynatamam; bu böyle giderse altyapıyı kimse taşıyamaz. Sınırlarımı çiziyorum.", "Hocanın sert çıkışı sosyal medyada ikiye böldü."]
  ));
  Q.push(q5("v4_k5", "kisi", "Kaptanın kadro içindeki rolünü nasıl tanımlarsınız?",
    ["Kaptan bizim sahadaki hocamız; soyunma odasının sesi. Bu rollerini derbilerde çok daha net görüyoruz.", "„Soyunma odasının sesi” cümlesi köşe yazılarına taşındı."],
    ["Kaptanlığı tek isme mühürlemem; her hafta saha içinde liderlik konuşur. Kaptan bandı sorumluluktur.", "„Sorumluluktur” vurgusu takdir edildi."],
    ["Kaptan konusunu içeride konuşuruz; dışarıya sızan her satır oyuncuyu yorar.", "Kapalı yan not edildi."],
    ["Kaptan seçiminde hata yaptık derken rolünü zorlamıyoruz; iletişim kopukluğu var. Yeni değerlendirme gelebilir.", "„Yeni değerlendirme” cümlesi gündem yarattı."],
    ["Kaptan mı… Kaptanlık bize söylenen bir ünvan, sahada kimse ses çıkarmıyor. Sorun buysa açıkça söylerim.", "Hocanın acı tespiti salonu sessizliğe gömdü."]
  ));

  /* ---------- C) TRANSFER / TAKİP / SÖZLEŞME ---------- */
  Q.push(q5("v4_t1", "transfer", "Devre arası için kasadan ne kadar çıkacak? Bir tavan var mı?",
    ["Yönetim bize taahhüt verdi: ihtiyaç olan mevkide kaynağımız var. Rakamları papaz mı yapayız?", "Hocanın esprili tonu mikrofonlarda gülüş topladı."],
    ["Bütçe planı baştan beri belli; transferde kasa zarar etmez. Doğru isim doğru fiyata gelirse kapı açık.", "„Doğru isim doğru fiyat” çıkışı beğeni topladı."],
    ["Rakamları kulüp yönetimiyle birlikte açıklarız; bugün için konuşulacak şey hazırlık.", "Kapalı yan not edildi."],
    ["Kasada gördüğüm tablo beni rahatsız ediyor; vaat ile kaynak arasında fark var. Bu farkı konuşmak zorundayım.", "„Vaat ile kaynak farkı” cümlesi manşete aday."],
    ["Kasa mı? Ben_transfer istiyorum, yönetim_excel istiyor. Bu tabloda oyuncu alınmaz, hesap yapılır.", "Hocanın alaycısı stüdyoda tartışma yarattı."]
  ));
  Q.push(q5("v4_t2", "transfer", "{KISI} için teklifler konuşuluyor mu? Satışa açık mısınız?",
    ["{KISI} satılık oyuncu değil; biz kariyerine {KULUP}'te devam ediyor. Teklifler kapıdan geri çevrilir.", "„Kapıdan geri çevrilir” tonu kararlı bulundu."],
    ["{KISI} için gelen her ilgiyi sahibiyle konuşup değerlendiririz; ama taban rakamımız belli. Altında kapı kapalı.", "„Taban rakam belli” vurgusu not edildi."],
    ["{KISI} ile ilgili teklif veya teklif yok; konuşulanlar havada. Sezon sonuna kadar kadroda.", "Gazeteci „havada” ifadesini manşet kenarına aldı."],
    ["{KISI}'nin menajeri her ay bir kulüple görüşüyormuş gibi haber yapıyor; bu oyuncunun kafasını bozuyor. Dürüst olayım, bu tablo sürdürülemez.", "Hocanın serzenişi söylenti gündemini büyüttü."],
    ["{KISI} satışını yönetim istiyorsa bunu benim yüzüme söylesin. Bugüne kadar konuşulmadı; sızıntıya dayanamıyorum.", "Hocanın yönetim eleştirisi koridorlarda geniş yer buldu."]
  , { kisi: ["sadik", "kariyerist"] }));
  Q.push(q5("v4_t3", "takip", "İzci raporlarınız hangi bölgeye yöneldi bu kez? Yeni keşif var mı?",
    ["İki kıtayı taramış durumdayız; rapor masamda üç isim var. Sürpriz olursa o da bizden sorulur.", "Hocanın esprili tonu mikrofonlarda gülüş topladı."],
    ["Veri tabanımız bölgeye değil profillere çalışır; ihtiyaç mevki için 40 oyuncu sıralandı. İlk üçü masada.", "Veri odaklı yaklaşım takdir edildi."],
    ["Keşif süreci gizli; isim verirsem pahalanırız. Sabırlı olun.", "Kapalı yan not edildi."],
    ["İzci ağı zayıfladı; bölgelerde temsilcimiz yok. Keşif dediğin bu şartlarda hayal.", "Karamsar tablo manşet adayı."],
    ["Rapor diye bir şey bize ayda bir e-posta ile geliyor; bu şartlarda yeni keşif bekleyen hayalperest olur.", "Hocanın alaycısı salonda gerilim yarattı."]
  ));
  Q.push(q5("v4_t4", "sozlesme", "Kadrodaki sözleşme biten oyuncular için süreç nasıl yürüyor?",
    ["Biten sözleşmelerin çoğuyla uzatma görüşmesi tamam; kalan iki isimle masadayız. Tablo iyi.", "„Tablo iyi” müjdesi salonda rahatlama yarattı."],
    ["Sözleşme işleri takvime bağlı; her oyuncuyla kariyer planı içinde konuşuyoruz. Aceleye getirmeyiz.", "Gazeteci takvim vurgusunu kaydetti."],
    ["İki isimle pazarlık sürüyor; sonuç netleşince açıklarız. Şimdilik konuşulacak bir şey yok.", "Kapalı yan not edildi."],
    ["Sözleşme bitenlerin yarısı menajerlerinin masasında; rakamlar tavan yaptı. Bu şartlarda uzatmak kulübe zarar.", "Menajer eleştirisi gündemi büyüttü."],
    ["Sözleşme biten üç oyuncuyu kaybedeceğimiz söylentisi doğru; gerekçe ise sorulmuyor bile. Şaşkınım.", "Hocanın şaşkınlığı yönetimle gerilimi büyüttü."]
  ));
  Q.push(q5("v4_t5", "kiralik", "Kiralık piyasasında bu dönem planınız ne? Kimi gönderir, kim alır?",
    ["Gelişim için kiralık doğru araç; gençlerimize dakika bulacak kulüpler konuşuldu. Gelen tarafta da iki isim masada.", "„İki isim masada” çıkışı beğeni topladı."],
    ["Kiralık listesi kadro derinliğine göre kuruldu; zorlamıyoruz. Doğru şart yoksa göndermeyiz.", "„Doğru şart yoksa göndermeyiz” vurgusu takdir edildi."],
    ["Kiralık işleri perakende satış gibi; tek tek değerlendiriyoruz. Bugün için konuşulacak somut şey yok.", "Not edildi: „somut şey yok”."],
    ["Kiralık piyasası bize hiç doymadı; oyuncularımızı isteyen kulüp parasız ister oldu. Bu tablo sürdürülemez.", "Karamsar tablo manşet adayı."],
    ["Kiralık mı? Oyuncu isteyen kulüplerle masaya oturduğumuzda şartları onlar koyuyor. Bu işin adı transfer değil iade.", "Hocanın alaycısı stüdyoda tartışma yarattı."]
  ));

  /* ---------- D) YÖNETİM / KRİZ / EKONOMİ / TARAFTAR ---------- */
  Q.push(q5("v4_y1", "yonetim", "Yönetim kuruluyla son görüşmenizde ne konuşuldu?",
    ["Yönetimle tabloyu birlikte okuduk; hedef net, kaynak belli. Aynı sayfadayız.", "„Aynı sayfadayız” çıkışı beğeni topladı."],
    ["Yönetim bana zaman tanıdı; projemiz şampiyonluk planı üzerinde. Destek var.", "Gazeteci destek vurgusunu kaydetti."],
    ["Yönetim toplantıları içeriğimi burada açmam; sonuç sahadan çıkar.", "Kapalı yan anlayışla karşılandı."],
    ["Yönetimle hedef konusunda uzlaşamadık derken taşları oynatmayalım; gerilim var ve bunu saklamam.", "„Gerilim var” cümlesi manşet oldu."],
    ["Yönetimle görüşmek için randevu almak isteyene kadar sorulardı; şimdi ise haber sızıntıları benden önce ulaşıyor. Bu tabloda çalışmak zor.", "Hocanın serzenişini kaynaklar doğruladı."]
  ));
  Q.push(q5("v4_y2", "kriz", "Kriz söylentileri büyüyor; soyunma odasında bir gerginlik var mı?",
    ["Soyunma odası huzur içinde; kriz diye bir şey yok. İki maçı kaybeden takım döner, biz döneriz.", "„Biz döneriz” güveni tribünde destek buldu."],
    ["Gerginlik her takımda olur; önemli olan masaya oturabilme kültürü. Bizim kültürümüz sağlam.", "„Kültür sağlam” vurgusu takdir edildi."],
    ["Soyunma odasını dışarıya açmam; ama felaket tablosu da çizmeyin.", "Kapalı yan not edildi."],
    ["İtiraz yok: kadronun bir bölümü talimatlara itiraz ediyor. Krizi inkâr etmek sorunu büyütür; kabul ediyorum.", "Hocanın kabulü tartışma yarattı."],
    ["Kriz mi… Kriz bizde değil, haber akışında. İçeriden sızan her satır beni oyuncumla konuşulamaz hale getiriyor. Konuyu kapatıyorum.", "Hocanın kapanışı söylenti gündemini büyüttü."]
  ));
  Q.push(q5("v4_y3", "ekonomi", "Kulübün ekonomik tablosu hakkında ne söyleyebilirsiniz?",
    ["Ekonomi yönetimimiz gurur kaynağı; borç azaldı, gelir çeşitlendi. Saha tarafı da bu tabloyu taşıyacak.", "Hocanın destekleyici tonu stüdyoda beğeni topladı."],
    ["Ekonomi ile saha ayrı konular; ben oyuncu işini bilirim, bilanço işini bilenler yapar.", "Not edildi: „ayrı konular”."],
    ["Tablo orta; ne felaket ne mükemmel. Önemli olan harcamanın disiplinli olması.", "Dengeli yorum kaydedildi."],
    ["Ekonomik tablo bize transfer kapılarını kapattı; sahada bedelini ödüyoruz. Bunun adı plan değil piyango.", "Hocanın alaycısı manşete aday."],
    ["Bilanço konuşmak bana düşmez; ama maaş gecikmelerini kim konuşacak? Soruyu size bırakıyorum.", "Hocanın dolaylı suçlaması koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v4_y4", "taraftar", "Taraftarla ilişkilerde ne yapmayı planlıyorsunuz? Kopukluk var mı?",
    ["Taraftar bizim ailemiz; soyunma odası ziyaretleri, imza günleri sürüyor. Kopukluk yok, köprü var.", "„Köprü var” çıkışı tribünde destek buldu."],
    ["Taraftarın serzenişini dinliyoruz; iletişim kanallarımız açık. İstekler öncelik sırasına alındı.", "Gazeteci iletişim vurgusunu kaydetti."],
    ["Taraftar ilişkileri kulübün ortak işi; ben saha tarafını konuşurum.", "Not edildi: „ortak işi”."],
    ["Taraftarla kopukluk gerçek; sonuçlar gecikince mesafe arttı. Bu bizim için acı bir ders.", "Karamsar tablo manşet adayı."],
    ["Kopukluk mu… Taraftar maça gelmiyor, bilet masasında kalıyor. Kimse bunun sebebini sormuyor; ben soruyorum.", "Hocanın sorusu stüdyoda sessizlik yarattı."]
  ));

  /* ---------- E) TAKTİK / RAKİP / FORM / HEDEF ---------- */
  Q.push(q5("v4_ta1", "taktik", "Takımınızın taktiksel kimliği bu sezon değişti mi? Eleştiriler var.",
    ["Kimliğimiz belli: pres, hız, dikey pas. Eleştirileri okuyorum ama kimliği satmayız.", "„Kimliği satmayız” tonu kararlı bulundu."],
    ["Taktik rakibe göre kırılır ama omurga aynı. Değişiklikler maliyet hesabıyla yapılır.", "Analiz köşeleri maliyet vurgusunu övdü."],
    ["Taktik tartışması antrenmanla çözülür; teoride değil saha çalışmasında.", "Not edildi: „saha çalışması”."],
    ["Eleştiriler haklı; kimlik oturmadı. Değişiklik yapıyoruz ve bu da zaman ister.", "Hocanın kabulü tartışma yarattı."],
    ["Taktik mi? Oyuncu istediğim gelmedi, taktik penceresi kapandı. Bu soruyu yönetime sorun.", "Hocanın yönetim eleştirisi gündemi büyüttü."]
  ));
  Q.push(q5("v4_ta2", "rakip", "Rakibin zayıf noktası olarak ne görüyorsunuz? Hazırlığınız nasıl?",
    ["Rakibin geçiş savunması zaaflı; analizi ekibim üç maç üzerinden yaptı. Plan buna göre.", "„Plan buna göre” çıkışı analiz köşelerinde övüldü."],
    ["Rakibi saygıyla izliyoruz; zaaflarını biz seçersek ceza gelir. Odak kendi oyunumuz.", "Hocanın ölçülü tonu not edildi."],
    ["Rakip analizi gizli; kuponu maç günü görürsünüz.", "Kapalı yan esprili karşılandı."],
    ["Rakibin zaafları bizi kurtarmaz; kendi hatalarımız onları büyütüyor. Önce biz düzelmeleiyiz.", "Karamsar tablo manşet adayı."],
    ["Rakip analizi diye bir masada dosya yok bu şartlarda; izci ağı boş. Öyle bir soruyu cevaplamak zor.", "Hocanın serzenişi izci ağı tartışmasını büyüttü."]
  ));
  Q.push(q5("v4_ta3", "form", "Son üç maçta puan kaybı var. Form düşüşünün sebebini ne olarak okuyorsunuz?",
    ["Form dalgalanması normal; iki maçta hakem kararları da işin içinde. Toparlanacağıza inanıyorum.", "Hocanın güveni mikrofonlarda yankılandı."],
    ["Nedenler listesi uzun: sakatlık, rotasyon, yoğun takvim. Her biri üzerinde çalışıyoruz.", "Gazeteci nedenler listesini kaydetti."],
    ["Form geçici bir ölçü; sezon sonu tablosu konuşur. Şimdi iş başa.", "Not edildi: „iş başa”."],
    ["Form düşüşünün sebebini ben de bilmiyorum; antrenman aynı, kadro aynı. Bu beni rahatsız ediyor.", "Hocanın itirafı tartışma yarattı."],
    ["Form mu… Motivasyon söndü, yönetimden söz alamadık. Böyle giderse kayıp büyür.", "Hocanın dolaylı eleştirisi manşet oldu."]
  ));
  Q.push(q5("v4_ta4", "hedef", "Sezon başındaki hedef hâlâ gerçekçi mi? Yönetimle konuştuğunuz takvim ne?",
    ["Hedef değişmez; hedefi değiştirmek karakteri değiştirmektir. Matematiğimiz hâlâ bizim lehine.", "„Matematiğimiz lehine” cümlesi tribünlere konu oldu."],
    ["Hedefi maç rakamlarıyla değil kültürle ölçeriz; ilerlememiz var. Sezon sonu konuşuruz.", "Gazeteci kültür vurgusunu kaydetti."],
    ["Hedef tartışması erken; ligin orta noktası geçmedi bile.", "Not edildi: „erken”."],
    ["Hedef gerçekçiliğini yitirdi derken panik yok; yeni takvim için yönetimle masaya otururuz. Açık konuşmak zorundayım.", "Hocanın kabulü manşete aday."],
    ["Hedef mi… Hedefi ben koydum ama koşulları başka biri değiştirdi. Konuşulacaksa bunu konuşalım.", "Hocanın dolaylı suçlaması yönetim koridorlarında konuşuldu."]
  ));

  /* ---------- F) SAKATLIK / KADRO ---------- */
  Q.push(q5("v4_s1", "sakatlik", "Sakatlık dalgası hakkında sağlık ekibinden ne aldınız? Rapor ne diyor?",
    ["Sağlık ekibimiz çalışıyor; üç isim takıma döndü, iki isim izleniyor. Tablo toparlanıyor.", "„Tablo toparlanıyor” müjdesi salonda rahatlama yarattı."],
    ["Sakatlıkların nedenini takvimde arıyoruz; maç sayısı fazla. Yük yönetimi kurduk.", "Gazeteci yük yönetimini kaydetti."],
    ["Sakatlık raporlarını haftalık veriyoruz; bugün itibarıyla değişiklik yok.", "Not edildi: „değişiklik yok”."],
    ["Sakatlık dalgasının sebebi hazırlık dönemi eksikliği; bunu baştan söyledik. Bedelini şimdi ödüyoruz.", "Karamsar tablo manşet adayı."],
    ["Sağlık ekibiyle yazışmalarımızı basına sızdıran var; bu tabloda kimseye bilgi vermem. Konuyu kapatıyorum.", "Hocanın sızıntı eleştirisi kulüp içinde tartışma yarattı."]
  ));
  Q.push(q5("v4_s2", "kisi", "{KISI} sahaya döndü ama eski enerjisi yok. Ucuzuna mı dönüştü sakatlığı?",
    ["{KISI} döndü ve her maçta artıyor; sakatlık sonrası ritim zaman ister. Sabırlı olun.", "„Ritim zaman ister” cümlesi takdir edildi."],
    ["{KISI}'nin enerjisini yanlış okuyorsunuz; rolü değişti, işi değişti. Skor dışı katkısı yüksek.", "„Rolü değişti” vurgusu not edildi."],
    ["{KISI} için özel bir program uyguluyoruz; dakikalar artarak yükü artıracak.", "Dengeli ton kaydedildi."],
    ["{KISI} eski {KISI} değil; bu gerçeği kabullenmek lazım. Planı ona göre kuracağım.", "Kötümser tablo tartışma yarattı."],
    ["{KISI}'nin dönüş tarihini ben de basından öğrendim. Sağlık süreçlerinde bilgi akışını kim yönetiyor, ben sormak istiyorum.", "Hocanın sorusu kulüp içi iletişimi gündeme taşıdı."]
  , { kisi: ["sadik", "kayitsiz"] }));

  /* ---------- SEÇİM HAVUZUNA EKLE ---------- */
  window.BASIN_SORULARI.sorular = all.concat(Q);
  window.BASIN_SORULARI.ekSayi4 = Q.length;
  window.BASIN_SORULARI.surum = 4;
})();
