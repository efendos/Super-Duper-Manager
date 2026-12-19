/* ============================================================
   BASIN 2.0 — EK SORU HAVUZU (183 YENİ SORU)
   Kaynak: bu dosya (elle bakım) — eski basin-data.js'in ÜZERİNE eklenir
   Mevcut 12 sorunun ÜZERİNE eklenir; eski dosya değiştirilmez.
   Şema: kategori (transfer/izci/genel), konu, soru, kisi[], baglam[],
         takip{ton,konu}, agirlik, cevaplar[5] (2 olumlu + 1 notr + 2 olumsuz)
   Yer tutucular: {KISI}, {KULUP}, {HOCA}
   ============================================================ */
(function () {
  "use strict";
  if (!window.BASIN_SORULARI) window.BASIN_SORULARI = { surum: 1, kategoriler: [], sorular: [] };

  var PERS = ["paragoz", "primManyagi", "formaAvcisi", "kayitsiz", "alcakgonullu", "kibirli", "sadik", "atesli", "bilge", "kariyerist"];

  function a(ton, metin, yanit) { return { ton: ton, metin: metin, yanit: yanit }; }

  var SETS = {
    ucret: [
      a("olumlu", "Rakam yüksek görünebilir ama {KISI} bu parayı sahada fazlasıyla geri ödeyecek. Kulübümüzün her kuruşu planlıdır.", "Gazeteci not aldı: „Planlı harcama… Göreceğiz.”"),
      a("olumlu", "Piyasa bu seviyede; fiyatı biz değil, piyasa belirliyor. {KISI} için ödenen bedel yaşı ve potansiyeliyle uyumlu.", "„Piyasa gerçeği” ifadesi salonda karşılık buldu; gazeteci başını salladı."),
      a("notr", "Bonservis rakamına takılıp kalmamak lazım. {KISI} sahada ne verirse, tartışma orada biter.", "Gazeteci omuz silkti: „Sahada göreceğiz hocam.”"),
      a("olumsuz", "Açıkçası bu rakam beni de zorladı. Ama yönetim istedi; ben de sonuçlarına katlanmayı kabul ettim.", "Salon sessizleşti; gazeteci „yönetim istedi” ifadesinin altını çizdi."),
      a("olumsuz", "Bu para {KISI} için fazla. İlk tercihim değildi; bütçeyi başka bir bölgeye harcamak isterdim.", "Gazeteciler birbirine baktı; akşam manşetleri şimdiden hazır gibi.")
    ],
    transfer: [
      a("olumlu", "{KISI} tam bizim oyunumuza uyan bir oyuncu. Transferin kâğıt üzerinde değil, sahada anlam kazanacağına inanıyorum.", "Gazeteci gülümsedi: „Sahada anlam kazanacak, not aldım.”"),
      a("olumlu", "Kadro planlamamızı baştan sona konuştuk; {KISI} eksik kalan parçayı tamamlıyor. Taraftar da bunu kısa sürede görecek.", "„Eksik parça” benzetmesi salonda olumlu karşılandı."),
      a("notr", "Transferin ilk gününde büyük sözler söylemek doğru değil. {KISI} çalışacak, forma rekabeti karar verecek.", "Gazeteci kalemini bıraktı: „Bekle-gör, anlaşıldı.”"),
      a("olumsuz", "Bu transferde bazı şeyler istediğim gibi gitmedi. Yine de {KISI} burada; artık ona destek olma zamanı.", "Salonda soğuk bir hava oluştu; gazeteci ayrıntı istedi."),
      a("olumsuz", "Kadroda bu kadar hareketlilik doğru mu, emin değilim. Dengeli bir takım kurmak için daha fazla zamana ihtiyacım var.", "Gazeteci not aldı: „Hocam kadro dengesinden endişeli.”")
    ],
    kiralik: [
      a("olumlu", "{KISI} kiralık olarak aramıza katıldı; satın alma opsiyonu da masada. Kulübümüz için doğru bir başlangıç.", "Gazeteci „opsiyon da var” notunu aldı."),
      a("olumlu", "Kiralık formülü iki taraf için de mantıklı. {KISI} kendini gösterirse kalıcı olarak da burada kalır.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Kiralık mı, bonservisli mi; detayları sonra konuşacağız. Şu an oyuncunun sahada ne yapacağına odaklanıyoruz.", "Gazeteci başını salladı: „Sahaya odak.”"),
      a("olumsuz", "Kiralık gelmesi benim ilk tercihim değildi; kalıcı bir transfer isterdim. Ama şartlar bunu gerektirdi.", "Salon soğudu; gazeteci ayrıntı istedi."),
      a("olumsuz", "Opsiyon bedeli yüksek; bu şartlarda kalıcı olması zor görünüyor. Kiralık dönem sonunda ne olacağını zaman gösterecek.", "Gazeteci „opsiyon bedeli” ifadesini manşete taşıyacak.")
    ],
    sozlesme: [
      a("olumlu", "{KISI} ile uzun vadeli bir sözleşme yaptık; bu kulübe bağlılığını gösteriyor. İki taraf da kazandı.", "Gazeteci „uzun vade” vurgusunu olumlu buldu."),
      a("olumlu", "Sözleşme detayları kulüp ile oyuncu arasında; ama şunu söyleyebilirim: {KISI} burada mutlu ve kalmak istiyor.", "„Mutlu ve kalmak istiyor” cümlesi salonda yankılandı."),
      a("notr", "Sözleşme rakamları gizli. {KISI} ile aramızda sorun yok; gerisi muhasebenin işi.", "Gazeteci gülümsedi: „Muhasebe sizin kadar konuşkan değil hocam.”"),
      a("olumsuz", "Sözleşme görüşmeleri beklediğimden uzun sürdü. Bazı maddelerde taraflar birbirini yordu.", "Gazeteci kaşlarını kaldırdı: „Yorucu maddeler hangileriydi?”"),
      a("olumsuz", "Bu sözleşmenin kulübün geleceğini bağladığını düşünüyorum. Umarım {KISI} bu güveni boşa çıkarmaz.", "Salonda kısa bir sessizlik oldu; gazeteci „ağır bir cümle” diye mırıldandı.")
    ],
    yonetim: [
      a("olumlu", "Yönetimimiz transferde net bir vizyon koydu; biz de sahada bunu karşılığını vermeye çalışıyoruz. Uyum içindeyiz.", "Gazeteci „vizyon ve uyum” ifadelerini not etti."),
      a("olumlu", "Başkan ve sportif direktör her adımda yanımızda. {KULUP} için birlikte karar veriyoruz; bu güç birliği sahaya yansıyacak.", "Salonda olumlu bir uğultu oldu."),
      a("notr", "Yönetimle teknik ekip arasında görüş farklılıkları olabilir; bu normal. Önemli olan kulübün çıkarı.", "Gazeteci „normal” kelimesinin altını çizdi."),
      a("olumsuz", "Bazı kararlar masada alınıyor, sahada değil. Bu benim işimi zorlaştırıyor; yine de elimden geleni yapıyorum.", "Salon soğudu; gazeteciler birbirine baktı."),
      a("olumsuz", "Yönetimden transfer konusunda daha fazla destek beklerdim. Şu an elimizdekiyle idare etmeye çalışıyoruz.", "Gazeteci „destek beklerdim” cümlesini manşete taşıyacağını söyledi.")
    ],
    taraftar: [
      a("olumlu", "Taraftarımız bu takımın kalbi. Onların desteğiyle takım da kendini evinde hissedecek; tribünle sahada bir bütün olacağız.", "Gazeteci gülümsedi: „Tribünle bütün olmak… Güzel cümle.”"),
      a("olumlu", "{KULUP} taraftarı zor günde belli olur. Bugün bize inananlara sahada karşılık vermek için sabırsızlanıyoruz.", "Salonda alkış sesleri duyuldu."),
      a("notr", "Taraftarın beklentisini anlıyorum. Konuşmak yerine sahada cevap vermek daha doğru; onları izlemeye davet ediyorum.", "Gazeteci başını salladı: „Sahada cevap, not aldım.”"),
      a("olumsuz", "Taraftarın eleştirisi bazen ölçüyü kaçırıyor. Biz de insanız; bu baskı oyuncuları olumsuz etkiliyor.", "Gazeteci kaşlarını kaldırdı: „Eleştiri hakkı…”"),
      a("olumsuz", "Tribün sabırsız; bunun farkındayım. Ama her maç sonucu bir kriz gibi sunulursa işimiz zorlaşır.", "Salonda kısa bir gerginlik oldu.")
    ],
    sozlesmeGenel: [
      a("olumlu", "Sözleşmesi bitecek oyuncularla görüşmeler sürüyor; kulübün çıkarını koruyan net bir planımız var.", "Gazeteci „net plan” ifadesini not etti."),
      a("olumlu", "Kulübümüz oyuncularına değer verir; yenileme görüşmelerini zamanında ve şeffaf yürütürüz.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Süreç devam ediyor; ayrıntıları kulüp resmi kanallardan açıklayacak.", "Gazeteci başını salladı."),
      a("olumsuz", "Bazı görüşmelerde tıkanma var; her oyuncuyla anlaşmak kolay değil. Mali şartlar belirleyici.", "Gazeteci „tıkanma” kelimesini öne çıkardı."),
      a("olumsuz", "İstediğimiz her oyuncuyu tutamayabiliriz. Bu, kulübün mali gerçekleriyle ilgili bir durum.", "Salonda kısa bir sessizlik oldu.")
    ],
    ekonomi: [
      a("olumlu", "Kulübün mali yapısı sağlam; bu yatırım bütçeyi sarsmaz. Her harcamanın bir karşılığı planlandı.", "Gazeteci „sağlam mali yapı” ifadesini not etti."),
      a("olumlu", "Sponsorlarımız ve yönetimimiz bu projeye inanıyor. {KULUP} büyümesini sürdürülebilir bir zemine oturttu.", "„Sürdürülebilirlik” vurgusu salonda olumlu karşılandı."),
      a("notr", "Mali tabloyu burada konuşmak doğru olmaz. Sahada başarı geldikçe ekonomi de güçlenir.", "Gazeteci kalemini bıraktı: „Sahaya bağladınız.”"),
      a("olumsuz", "Bütçe dar; bu transferde elimiz kolumuz bağlıydı. Daha iyisini yapmak isterdim ama imkânlar sınırlı.", "Gazeteci „imkânlar sınırlı” cümlesini öne çıkardı."),
      a("olumsuz", "Kulüp ekonomik olarak zor bir dönemden geçiyor. Bu şartlarda başarı beklemek kolay değil.", "Salonda hüzünlü bir sessizlik oldu.")
    ],
    rakip: [
      a("olumlu", "Rakiplerimiz de ciddi hazırlanıyor; biz onlardan daha çok çalışıyoruz. Sahada cevap verecek gücümüz var.", "Gazeteci „daha çok çalışıyoruz” sözünü not etti."),
      a("olumlu", "Derbi ve rakip maçları farklı bir atmosfer. {KULUP} camiası bu maçlara herkesten hazır; biz de öyleyiz.", "Salonda heyecan dalgası oluştu."),
      a("notr", "Rakip analizimizi yaptık. Onların da zaafları var; maç günü sahada göreceğiz.", "Gazeteci „zaaflar” kelimesini merakla sordu."),
      a("olumsuz", "Rakiplerimiz bizden daha hazır görünüyor. Bunu kabul etmek zorundayım; farkı kapatmak için çalışacağız.", "Salonda şaşkın bakışlar oluştu."),
      a("olumsuz", "Rakip kulüplerin transfer gücü bizden fazla. Bu rekabette işimiz gerçekten zor.", "Gazeteci „transfer gücü” ifadesini manşete taşıyacak.")
    ],
    medya: [
      a("olumlu", "Basının ilgisi bu camianın büyüklüğünü gösteriyor. Eleştirileri de saygıyla karşılıyoruz; işimize odaklanıyoruz.", "Gazeteci „saygı” vurgusunu olumlu buldu."),
      a("olumlu", "Doğru sorular sorulduğunda cevap vermekten çekinmiyoruz. {KULUP} şeffaf bir kulüp.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Manşetleri biz belirlemiyoruz. Sahada ne olursa, onu konuşuruz.", "Gazeteci gülümsedi: „Manşet bizim işimiz hocam.”"),
      a("olumsuz", "Bazı haberler gerçeği yansıtmıyor. Bu kadar spekülasyon oyuncuları ve camiayı yoruyor.", "Salonda gerginlik arttı."),
      a("olumsuz", "Basın toplantılarından çok sahadaki işimize bakmak istiyoruz. Her cümlemiz manşet oluyor; bu adil değil.", "Gazeteci not aldı: „Adil değil…”")
    ],
    kesif: [
      a("olumlu", "{KISI} uzun süredir izlediğimiz bir isim. İzci ekibimiz onun gelişimini maç maç takip etti; doğru zaman geldi.", "Gazeteci „maç maç takip” ifadesini ilgiyle not etti."),
      a("olumlu", "Keşifte veri ve gözlem birlikte çalışır. {KISI} hem istatistikte hem sahada kendini gösterdi.", "„Veri ve gözlem” vurgusu salonda karşılık buldu."),
      a("notr", "İzcilik sabır işi. Her oyuncu aynı hızda gelişmez; {KISI} için doğru ortamı hazırlamak istiyoruz.", "Gazeteci başını salladı: „Sabır… Anlaşıldı.”"),
      a("olumsuz", "İzci raporları her zaman gerçeği yansıtmıyor. {KISI} için bazı soru işaretlerimiz vardı; hâlâ var.", "Gazeteci kalemini kaldırdı: „Soru işaretleri neler?”"),
      a("olumsuz", "Keşif bütçemiz sınırlı; bu yüzden her adayı istediğimiz gibi izleyemiyoruz. {KISI} bu şartlarda öne çıktı.", "Salonda dikkatli bir sessizlik oldu.")
    ],
    genc: [
      a("olumlu", "{KISI} genç yaşına rağmen olgun bir oyun aklına sahip. Ona güveniyoruz; gelişimi için doğru ortamdayız.", "Gazeteci „olgun oyun aklı” sözünü not etti."),
      a("olumlu", "Gençlere yatırım kulübün geleceğine yatırımdır. {KISI} bu projenin önemli bir parçası.", "Salonda onaylayan baş sallamaları görüldü."),
      a("notr", "Genç oyuncuya acele etmemek lazım. {KISI} çalışacak, süre bulacak ve gelişecek.", "Gazeteci „acele etmemek” ifadesini olumlu buldu."),
      a("olumsuz", "Genç oyuncuya bu kadar yük yüklemek doğru değil. {KISI} daha yolun başında; beklentiler çok yüksek.", "Gazeteci hak verdiğini söyledi."),
      a("olumsuz", "Altyapıdan çıkan oyunculara yeterince süre veremiyoruz. Bunun sorumluluğu sadece bende değil.", "Salonda gergin bir hava oluştu.")
    ],
    form: [
      a("olumlu", "Takımın formu yükseliyor; çalışmaların karşılığını sahada görüyoruz. Takımın tamamı bu yükselişin parçası.", "Gazeteci „yükseliş” kelimesini başlığa uygun buldu."),
      a("olumlu", "Son haftalarda oyun disiplinimiz arttı. Skorlar kadar oyun kalitemiz de önemli; doğru yoldayız.", "„Oyun kalitesi” vurgusu salonda karşılık buldu."),
      a("notr", "Form dalgalı olabilir; önemli olan sürdürülebilirlik. Takım da bu süreçte katkı verecek.", "Gazeteci başını salladı: „Sürdürülebilirlik.”"),
      a("olumsuz", "Formumuz iyi değil; bunu saklamıyorum. Herkesin daha fazla çalışması gerekiyor.", "Salonda soğuk bir rüzgâr esti."),
      a("olumsuz", "Son maçlarda istediğimiz oyunu sahaya yansıtamadık. Baskı arttı; bunun farkındayız.", "Gazeteci „baskı” kelimesinin altını çizdi.")
    ],
    hedef: [
      a("olumlu", "Hedefimiz her maçta kazanmak. {KULUP} camiası büyük; biz de bu büyüklüğe yakışır bir oyun oynamak istiyoruz.", "Gazeteci „büyük camia” vurgusunu not etti."),
      a("olumlu", "Sezon sonunda mutlu olan taraf olmak istiyoruz. Takımdaki her oyuncu bu hedefin parçası.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Hedefleri maç maç konuşmak daha doğru. Bugünün işine bakıyoruz; gerisi gelecek.", "Gazeteci „maç maç” yaklaşımını olumlu buldu."),
      a("olumsuz", "Şu an hedeflerimizin uzağındayız. Bunu kabul etmek ve daha çok çalışmak zorundayız.", "Salonda kısa bir sessizlik oldu."),
      a("olumsuz", "Bazı hedefler bu kadroyla gerçekçi değil. Yönetimle bu konuda farklı düşünüyoruz.", "Gazeteciler birbirine baktı; „farklı düşünüyoruz” manşet olacak.")
    ],
    taktik: [
      a("olumlu", "Taktik planımız oyuncuların özelliklerine göre kuruldu. Takımın her parçası bu plana hizmet ediyor; sahada karşılığını bulacağız.", "Gazeteci „planın parçası” ifadesini ilgiyle not etti."),
      a("olumlu", "Esnek bir oyun yapımız var; rakibe göre değişebiliyoruz. Bu esneklik bizi güçlü kılıyor.", "„Esneklik” vurgusu salonda olumlu karşılandı."),
      a("notr", "Taktik detayları sahada görmek lazım. Kağıt üzerinde her şey güzel görünür; önemli olan uygulama.", "Gazeteci başını salladı: „Uygulama.”"),
      a("olumsuz", "Taktik değişiklikler kafamızı karıştırıyor. Oyuncuların daha net bir plana ihtiyacı var.", "Salon gerginleşti; gazeteci ayrıntı istedi."),
      a("olumsuz", "Rakibin planını bozamadık. Bu benim sorumluluğum; dersimizi çıkaracağız.", "Gazeteci „sorumluluk” kelimesini not etti.")
    ],
    baski: [
      a("olumlu", "Baskı bu işin doğasında var. Ben ve oyuncularım bu baskıyı enerjiye çevirmeyi biliyoruz.", "Gazeteci „enerjiye çevirmek” ifadesini beğendi."),
      a("olumlu", "Camianın beklentisi büyük; bu bizi korkutmuyor, motive ediyor. Sahada cevap vereceğiz.", "Salonda onaylayan sesler duyuldu."),
      a("notr", "Baskıyı konuşmak yerine işimize bakmak daha doğru. Herkes elinden geleni yapıyor.", "Gazeteci kalemini bıraktı: „İşimize bakalım.”"),
      a("olumsuz", "Baskı bazen çok ağır oluyor. Oyuncularım da insan; bu ortamda performans göstermek kolay değil.", "Salonda empatiyle karşılanan bir sessizlik oldu."),
      a("olumsuz", "Üzerimizde gereksiz bir gerginlik var. Bu gerginlik sahaya da yansıyor; açıkçası endişeliyim.", "Gazeteci „endişeliyim” cümlesini öne çıkardı.")
    ],
    derbi: [
      a("olumlu", "Derbi maçları bu kulübün DNA'sında var. {KULUP} taraftarı ve oyuncularımız bu maça hazır; sahada gerekeni yapacağız.", "Gazeteci „DNA” benzetmesini manşete uygun buldu."),
      a("olumlu", "Derbi farklı bir maç; konsantrasyon üst düzeyde olacak. Böyle maçlarda büyüyen oyuncularımız var.", "Salonda heyecan arttı."),
      a("notr", "Derbi de sonuçta bir maç; üç puan için oynanır. Fazla duygusal bakmamak lazım.", "Gazeteci „fazla duygusal” ifadesini not etti."),
      a("olumsuz", "Derbi öncesi kadroda sorunlar var. Bu şartlarda güçlü bir rakip karşısında işimiz zor.", "Salon soğudu; gazeteci ayrıntı istedi."),
      a("olumsuz", "Derbiyi kazanmak zorundayız; aksi halde camiada büyük bir kriz çıkar. Bu baskıyı hissediyoruz.", "Gazeteci „kriz” kelimesini başlığa taşıyacak.")
    ],
    sakatlik: [
      a("olumlu", "Sakat oyuncularımız iyileşiyor; medical ekibimize güveniyorum. Hepsi en kısa sürede aramıza dönecek.", "Gazeteci „medical ekip” vurgusunu not etti."),
      a("olumlu", "Kadro derinliğimiz sakatlıklara rağmen yeterli. Herkes hazır; forma rekabeti bizi güçlü tutuyor.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Sakatlık her takımda olur. Önemli olan oyuncuları doğru yönetmek; acele etmeyeceğiz.", "Gazeteci „acele etmeyeceğiz” sözünü olumlu buldu."),
      a("olumsuz", "Sakatlık listesi canımızı sıkıyor. Bu kadroyla her maça aynı güçte çıkmak mümkün değil.", "Gazeteci not aldı: „Kadro gücü sıkıntısı.”"),
      a("olumsuz", "Oyuncularımızın sağlığını riske atmayacağız. Ama mevcut durumda alternatifimiz az; endişeliyim.", "Salonda kısa bir sessizlik oldu.")
    ],
    kisi: [
      a("olumlu", "{KISI} karakterli bir oyuncu; bu takıma enerji katacak. Onunla çalışmak için sabırsızlanıyorum.", "Gazeteci „karakter” vurgusunu ilgiyle not etti."),
      a("olumlu", "Sadece yetenek değil, karakter de önemli. {KISI} soyunma odasına olumlu katkı yapacak bir isim.", "Salonda onaylayan baş sallamaları görüldü."),
      a("notr", "Her oyuncunun karakteri farklı. {KISI} de zamanla takıma uyum sağlayacaktır.", "Gazeteci başını salladı: „Zamanla…”"),
      a("olumsuz", "{KISI} karakteri konusunda bazı soru işaretlerim var. Umarım burada bunları aşarız.", "Salonda gerginlik arttı; gazeteci ayrıntı istedi."),
      a("olumsuz", "Bu oyuncunun kişiliği takıma uyar mı, emin değilim. Yönetim ısrar etti; sonuçlarını göreceğiz.", "Gazeteci „yönetim ısrar etti” ifadesini manşete taşıyacak.")
    ],
    takip: [
      a("olumlu", "Önceki açıklamalarımızın arkasındayız; bu takım doğru yolda. Sahada bunu göstermeye devam edeceğiz.", "Gazeteci „arkasındayız” ifadesini not etti."),
      a("olumlu", "Söylediklerimiz ile yaptıklarımız arasında fark yok. {KULUP} için çalışmaya devam ediyoruz.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Her cümlemizi madde madde takip edenler var; anlıyorum. Önemli olan sonuç.", "Gazeteci gülümsedi: „Takip ediyoruz hocam.”"),
      a("olumsuz", "Önceki sözlerimizi hatırlatıyorsunuz; haklısınız. Bazı şeyler istediğim gibi gitmedi.", "Salonda dikkatli bir sessizlik oldu."),
      a("olumsuz", "Daha önce söylediklerim bugünkü tabloyla örtüşmüyor olabilir. Şartlar değişti; ben de değiştim.", "Gazeteci „şartlar değişti” cümlesini manşete taşıyacak.")
    ],
    kriz: [
      a("olumlu", "Kriz kelimesini abartılı buluyorum. Takım içinde birlik var; herkes aynı hedefe odaklanmış durumda.", "Gazeteci „abartılı” ifadesine gülümsedi."),
      a("olumlu", "Zor dönemlerde camia kenetlenir. {KULUP} bu tür günleri birlikte aştı; yine aşacak.", "Salonda olumlu bir uğultu oldu."),
      a("notr", "Kriz mi, değil mi; bunu zaman gösterecek. Biz işimize bakıyoruz.", "Gazeteci başını salladı: „Zaman gösterecek.”"),
      a("olumsuz", "Evet, ortada bir kriz var. Bunu saklamanın anlamı yok; çözüm için birlikte çalışmalıyız.", "Salon soğudu; gazeteci cesaret isteyen bir soru sordu."),
      a("olumsuz", "Kulüpte ciddi bir yönetim sıkıntısı var. Bu şartlarda başarı beklemek gerçekçi değil.", "Gazeteci „yönetim sıkıntısı” sözünü manşete taşıyacak.")
    ],
    basari: [
      a("olumlu", "Başarı bir süreç; biz bu sürecin doğru yerindeyiz. {KISI} gibi oyuncular bu yolculuğu ileri taşıyacak.", "Gazeteci „süreç” ifadesini not etti."),
      a("olumlu", "Bu takım kazanmayı hak ediyor. Sahada gösterdiğimiz karakter, başarının en önemli işareti.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Başarıyı konuşmak için erken. Önümüzde daha çok maç var; her maçı ayrı düşünüyoruz.", "Gazeteci „erken” sözünü olumlu buldu."),
      a("olumsuz", "Henüz istediğimiz başarıyı yakalamadık. Tabelaya bakınca tablo ortada; daha çok çalışmalıyız.", "Salonda kısa bir sessizlik oldu."),
      a("olumsuz", "Başarıdan söz etmek için erken; önce istikrarı yakalamalıyız. Şu an o istikrar yok.", "Gazeteci „istikrar” kelimesini not etti.")
    ],
    genel: [
      a("olumlu", "Kulübümüz için doğru adımlar atıyoruz. Sahada ve saha dışında birlik olursak başarı gelecektir.", "Gazeteci not aldı: „Birlik vurgusu.”"),
      a("olumlu", "Camiamızın gücü ortada. {KULUP} bu zorlukları aşacak tecrübeye sahip.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Bugün bazı soruların cevabı sahada olacak. Konuşmak yerine çalışmayı tercih ediyoruz.", "Gazeteci başını salladı."),
      a("olumsuz", "Bazı konularda elimiz kolumuz bağlı. Yine de elimizden geleni yapıyoruz.", "Gazeteci „elimiz kolumuz bağlı” ifadesini not etti."),
      a("olumsuz", "Açık konuşayım: şu an her şey istediğimiz gibi değil. Daha fazla çalışmamız gerekiyor.", "Salonda gergin bir hava oluştu.")
    ]
  };

  var TRANSFER_TOPICS = ["ucret", "transfer", "sozlesme", "yonetim", "taraftar", "ekonomi", "rakip", "medya", "form", "hedef"];
  var SCOUT_TOPICS = ["kesif", "genc", "ekonomi", "yonetim", "medya", "form", "hedef", "rakip", "baski", "taraftar"];
  var GENEL_TOPICS = ["taktik", "form", "hedef", "baski", "derbi", "sakatlik", "taraftar", "medya", "yonetim", "rakip"];

  var TRANSFER_CTX = [["transfer", "ekonomi"], ["transfer", "galibiyet"], ["transfer", "baski"], ["transfer", "taraftar"], ["transfer", "zirve"], ["transfer", "alt"], ["transfer", "maglubiyet"], ["transfer", "derbi"]];
  var SCOUT_CTX = [["kesif", "transfer"], ["kesif", "genc"], ["kesif", "ekonomi"], ["kesif", "baski"], ["kesif", "form"], ["kesif", "taraftar"], ["kesif", "hedef"]];
  var GENEL_CTX = [["form", "galibiyet"], ["form", "maglubiyet"], ["baski", "kriz"], ["derbi", "rakip"], ["zirve", "hedef"], ["alt", "baski"], ["taraftar", "medya"], ["taktik", "form"]];

  var TRANSFER_TEXTS = [
    "Hocam, {KISI} için ödenen {BONSERVIS} bonservis {KULUP} bütçesini zorladı mı?",
    "{KISI} transferiyle ilgili mali rakamlar camiayı endişelendiriyor; ne söyleyeceksiniz?",
    "{KISI} için ödenen para, onun sahada vereceği katkıyla orantılı mı?",
    "Yönetim bu transferi neden onayladı? {HOCA} olarak siz mi istediniz?",
    "{KISI} ilk 11'de mi başlayacak, yoksa rotasyonda mı düşünülüyor?",
    "{KISI} gibi bir oyuncu yedek kalmayı kabul eder mi?",
    "{KISI} takıma uyum sağlayabilecek mi? Soyunma odasında nasıl karşılandı?",
    "Yabancı oyuncu sınırı bu transferi nasıl etkiledi?",
    "{KISI} için rakip kulüpler de ciddi teklif yaptı mı?",
    "{KISI} ile sözleşme kaç yıllık ve hangi maddeler var?",
    "Transferde satış payı veya geri alma maddesi var mı?",
    "{KISI} kiralık mı geldi, yoksa bonservisiyle mi?",
    "{KISI} sağlık kontrolünden geçti mi? Sakatlık geçmişi endişe veriyor mu?",
    "{KISI} takımla ne zaman antrenmana başlayacak?",
    "Transfer dönemi kapanmadan başka takviye düşünüyor musunuz?",
    "Kadro derinliği bu transferle yeterli hale geldi mi?",
    "{KISI} ileride satılabilir mi? Kulübün planında ne var?",
    "Transfer listesindeki oyuncularla ilgili kararınız ne olacak?",
    "Transfer bütçesinden geriye ne kadar kaldı?",
    "Sponsorlar bu transfere katkı sağladı mı?",
    "{KISI} için menajer ücretleri abartılı mıydı?",
    "Kulüp bu transferde banka kredisi kullandı mı?",
    "{KISI} transferi UEFA mali fair play kurallarına uygun mu?",
    "{KISI} için ödenen rakamı açıklamayı düşünüyor musunuz?",
    "Transferde peşin ödeme mi, taksit mi tercih edildi?",
    "{KISI} gibi bir ismi ikna etmek zor oldu mu?",
    "{KISI} transferinde son anda başka bir kulüp devreye girdi mi?",
    "Transferin bitmesine saatler kala neler yaşandı?",
    "{KISI} için taraftarın beklentisi çok yüksek; bu baskıyı nasıl yöneteceksiniz?",
    "{KISI} transferiyle ilgili sosyal medyadaki eleştirileri nasıl karşılıyorsunuz?",
    "Kulübün transfer politikası değişti mi? Artık daha genç oyuncular mı alacaksınız?",
    "{KISI} transferi, takımın oyun sistemini nasıl etkileyecek?",
    "{KISI} transferiyle birlikte formasyon değişecek mi?",
    "{KISI} hangi bölgede oynayacak? Doğal mevkisi dışında kullanılacak mı?",
    "{KISI} transferi, diğer oyuncuların forma şansını azaltır mı?",
    "{KISI} transferiyle ilgili yönetimle fikir ayrılığı yaşadınız mı?",
    "{KISI} transferini siz mi istediniz, yönetim mi dayattı?",
    "{KISI} için ödenen bonservis, kulübün diğer hedeflerini engeller mi?",
    "Transfer döneminde başka hangi bölgelere takviye yapılacak?",
    "{KISI} transferiyle kadroda kimlerle yollar ayrılacak?",
    "{KISI} transferi, altyapıdan gelen gençlerin önünü keser mi?",
    "{KISI} transferiyle ilgili rakip kulüplerin tepkisi ne oldu?",
    "{KISI} transferi, ligdeki güç dengesini değiştirir mi?",
    "{KISI} transferiyle ilgili taraftar grupları ne düşünüyor?",
    "{KISI} transferinin maliyeti kulübün borç yapısını etkiler mi?",
    "{KISI} transferinde oyuncuya imza parası ödendi mi?",
    "{KISI} transferinde menajerlik ücreti ne kadar?",
    "{KISI} transferi, kulübün sponsorluk anlaşmalarını etkiledi mi?",
    "{KISI} transferiyle ilgili gizli kalması gereken bir madde var mı?",
    "{KISI} transferinin açıklanması neden bu kadar uzun sürdü?",
    "{KISI} transferinde taraftarın tepkisini önceden hesapladınız mı?",
    "{KISI} transferiyle ilgili basına sızan bilgiler doğru mu?",
    "{KISI} transferi, kulübün gelecek sezon planlamasını nasıl etkiliyor?",
    "{KISI} transferiyle birlikte takımın yaş ortalaması düştü; bu bir tercih mi?",
    "{KISI} transferinin ardından kaptanlık değişecek mi?",
    "{KISI} transferiyle ilgili oyuncunun ailesiyle görüşmeler oldu mu?",
    "{KISI} transferi, kulübün marka değerine katkı sağlar mı?",
    "{KISI} transferinden sonra başka bir yıldız alınacak mı?",
    "{KISI} transferiyle ilgili sözleşmede özel bir çıkış maddesi var mı?",
    "{KISI} transferi, takım içindeki ücret dengesini bozar mı?",
    "{KISI} transferini geçmişte istediğiniz başka bir oyuncuya benzetiyor musunuz?",
    "{KISI} transferi için kulis yapan menajerler oldu mu?",
    "{KISI} transferinde kulübün önceliği sportif başarı mı, mali denge miydi?",
    "{KISI} transferi, kulübün uzun vadeli projesinin parçası mı?"
  ];

  var SCOUT_TEXTS = [
    "İzci raporunuz {KISI} için ne diyor? Bize kısaca anlatır mısınız?",
    "{KISI} nasıl keşfedildi? Hangi maçta dikkatinizi çekti?",
    "İzci ekibinizin bu transferdeki rolü neydi?",
    "{KISI} için veri analizi mi, gözlem mi daha belirleyici oldu?",
    "Genç oyuncuları keşfederken hangi kriterlere bakıyorsunuz?",
    "Yurt dışındaki genç yetenekleri takip ediyor musunuz?",
    "Alt liglerden oyuncu alma politikasını anlatır mısınız?",
    "İzci sayısını artırmayı düşünüyor musunuz?",
    "{KISI} için başka kulüplerin izcileri de devrede miydi?",
    "İzci maliyetleri kulübün bütçesini zorluyor mu?",
    "{KISI} gibi bir oyuncunun gelişimini nasıl takip edeceksiniz?",
    "İzci raporlarınızda en çok hangi ülkeler öne çıkıyor?",
    "Türkiye'de genç yetenek keşfi yeterince gelişti mi?",
    "İzcilikte teknolojiyi ne kadar kullanıyorsunuz?",
    "{KISI} için hazırlanan rapor kaç sayfa? Bize özetini verir misiniz?",
    "İzci ekibinizle teknik ekip arasında nasıl bir iletişim var?",
    "{KISI} transferinde izci raporu belirleyici miydi?",
    "İzcilik bütçesini artırma planınız var mı?",
    "Genç oyuncuları kiralık göndermek gelişim için doğru mu?",
    "Altyapıdan çıkan oyuncularla izci transferleri arasında denge nasıl?",
    "{KISI} için yapılan keşif çalışması ne kadar sürdü?",
    "İzci ekibinizin en büyük başarısı hangi transferdi?",
    "İzcilikte yanlış karar vermemek için hangi kontroller var?",
    "{KISI} gibi genç oyunculara verilen süre yeterli mi?",
    "İzci ekibinin raporları bazen yanıltıcı olmuyor mu?",
    "{KISI} için hazırlanan videoları kim izledi?",
    "İzci ağınızı Avrupa dışına taşımayı düşünüyor musunuz?",
    "Genç oyuncuların aileleriyle görüşmeleri kim yürütüyor?",
    "{KISI} için yapılan analizde en çok hangi özelliği öne çıktı?",
    "İzci ekibinizde kaç kişi çalışıyor? Yeterli mi?",
    "İzcilikte veri tabanı kullanıyor musunuz?",
    "{KISI} için başka bir izci raporu daha var mıydı?",
    "İzci ekibinin transferdeki sorumluluğu nedir?",
    "{KISI} gibi oyuncuları ikna etmek için hangi argümanları kullanıyorsunuz?",
    "İzci ekibiniz oyuncunun karakterini de araştırıyor mu?",
    "Genç oyuncu keşfinde en çok hangi bölgeye odaklanıyorsunuz?",
    "{KISI} transferi için izci ekibine ekstra prim verildi mi?",
    "İzci raporlarının gizliliği nasıl korunuyor?",
    "{KISI} için yapılan keşifte hangi maçlar izlendi?",
    "İzcilikte başarısızlık oranınız ne kadar?",
    "Genç oyunculara verilen süre konusunda taraftar sabırsız; ne diyorsunuz?",
    "{KISI} gibi oyuncuları başka kulüpler neden kaçırdı?",
    "İzci ekibiniz ile altyapı antrenörleri arasında koordinasyon var mı?",
    "{KISI} transferinde izci raporunun maliyeti ne oldu?",
    "İzci ekibinin en zayıf noktası sizce ne?",
    "{KISI} için alternatif oyuncular da izlendi mi?",
    "İzcilikte etik kurallar nasıl uygulanıyor?",
    "Genç oyuncu transferlerinde aile faktörü ne kadar önemli?",
    "{KISI} transferi, izci ekibinin gücünü kanıtlar mı?",
    "İzci ekibiniz için yeni bir yapılanma düşünüyor musunuz?",
    "{KISI} gibi oyuncuların gelişimini hangi verilerle ölçüyorsunuz?",
    "İzcilik bütçesi kesilirse ne yaparsınız?",
    "Genç oyuncuları keşfederken sosyal medyayı kullanıyor musunuz?",
    "{KISI} transferi için izci raporunu kim imzaladı?",
    "İzci ekibinizde eski futbolcular var mı?",
    "{KISI} gibi bir yeteneği kaçırma riski sizi korkutuyor mu?",
    "İzcilik çalışmalarınızda taraftar beklentilerini dikkate alıyor musunuz?",
    "{KISI} transferi, izci ekibinizin en büyük kumarı mı?",
    "İzci ekibiniz için yeni bir ülke pazarı açacak mısınız?"
  ];

  var GENEL_TEXTS = [
    "Son maçın ardından takımın oyununu nasıl değerlendiriyorsunuz?",
    "Takımın form grafiği sizce yeterli mi?",
    "Taraftarın son dönemdeki tepkisini nasıl karşılıyorsunuz?",
    "Yönetimden gelen baskıyı hissediyor musunuz?",
    "Bu sezon şampiyonluk hedefi hâlâ geçerli mi?",
    "Avrupa kupalarına katılım hedefi konusunda ne düşünüyorsunuz?",
    "Derbi hazırlıkları nasıl gidiyor?",
    "Sakat oyuncuların durumu takımı nasıl etkiliyor?",
    "Hakem kararları son dönemde tartışılıyor; ne söyleyeceksiniz?",
    "Taktik değişikliklerin takımın oyununa etkisi ne oldu?",
    "Genç oyunculara yeterince şans veriyor musunuz?",
    "Takımın liderlik yapısından memnun musunuz?",
    "Soyunma odasında bir sorun var mı?",
    "Kadroda devre arası takviye gerekli mi?",
    "Mali fair play kuralları transfer planınızı kısıtlıyor mu?",
    "Kulübün altyapı yatırımlarını yeterli buluyor musunuz?",
    "Taraftarla oyuncular arasındaki bağ nasıl?",
    "Takımın ev sahibi performansını nasıl değerlendiriyorsunuz?",
    "Deplasman maçlarındaki performans düşüklüğünün sebebi ne?",
    "Rakip analizlerinde hangi detaylara odaklanıyorsunuz?",
    "Hakemlerle ilgili şikâyetleriniz var mı?",
    "VAR kararları sizi nasıl etkiliyor?",
    "Ligdeki rekabet seviyesi bu sezon daha mı zorlu?",
    "Takımın gol yollarındaki verimliliği yeterli mi?",
    "Savunma performansından memnun musunuz?",
    "Orta saha kurgusunda değişiklik düşünüyor musunuz?",
    "Kaleci performansı sizce yeterli mi?",
    "Yedek kulübesinin katkısını nasıl buluyorsunuz?",
    "Takımın fiziksel kondisyonu yeterli mi?",
    "Maç öncesi hazırlık sürecinde neler yapıyorsunuz?",
    "Rakip taraftarının baskısı oyuncuları etkiliyor mu?",
    "Hakem atamaları konusunda endişeleriniz var mı?",
    "Lig yönetiminin kararlarını nasıl değerlendiriyorsunuz?",
    "Kulübün sosyal medya kullanımını doğru buluyor musunuz?",
    "Taraftar gruplarının talepleriyle aranız nasıl?",
    "Takımın hedefleriyle taraftarın beklentisi örtüşüyor mu?",
    "Sezon sonu sözleşmesi bitecek oyuncularla görüşmeler başladı mı?",
    "Kaptanlık konusunda bir değişiklik olacak mı?",
    "Takım içindeki rekabet ortamını nasıl değerlendiriyorsunuz?",
    "Genç oyuncuların gelişimi için kiralık planları var mı?",
    "Kulübün tesis yatırımları yeterli mi?",
    "Antrenman programınızın yoğunluğu oyuncuları zorluyor mu?",
    "Sportif direktörle ilişkiniz nasıl?",
    "Başkanla aranızda bir sorun var mı?",
    "Takımın oyun kimliğini nasıl tanımlarsınız?",
    "Taraftarın en çok eleştirdiği konu sizce ne?",
    "Kulübün borç yapısı sizi endişelendiriyor mu?",
    "Yeni sponsorluk anlaşmaları sportif başarıyı etkiler mi?",
    "Takımın sahadaki liderlik eksikliği var mı?",
    "Rakip kulüplerin harcamalarını nasıl karşılıyorsunuz?",
    "Ligin hakem performansını genel olarak nasıl buluyorsunuz?",
    "Taraftarın maç atmosferine katkısını nasıl değerlendiriyorsunuz?",
    "Kulübün medya politikası eleştiriliyor; ne diyorsunuz?",
    "Takımın gelecek sezon planlaması şimdiden başladı mı?",
    "Kadroda yaş ortalamasını düşürme planınız var mı?",
    "Kulübün marka değerini artırmak için neler yapıyorsunuz?",
    "Taraftarla yönetim arasındaki gerginliği nasıl çözeceksiniz?",
    "Takımın istikrarını artırmak için ne gerekiyor?",
    "Bu sezonun en büyük hayal kırıklığı sizce ne oldu?",
    "Takımın en büyük gücü sizce hangi bölge?",
    "Rakip takımların sizi nasıl analiz ettiğini düşünüyorsunuz?",
    "Kulüp içinde bir hesap verebilirlik kültürü var mı?",
    "Taraftarın sabrını nasıl koruyorsunuz?",
    "Takımın oyun temposu sizce yeterli mi?",
    "Maç sonu açıklamalarınızda hakemleri eleştirmeniz doğru mu?",
    "Kulübün uzun vadeli vizyonu nedir?",
    "Takımın sahadaki disiplinini nasıl değerlendiriyorsunuz?",
    "Kulübün kadın futbol ve altyapı yatırımları yeterli mi?",
    "Taraftar dernekleriyle ilişkileriniz nasıl?",
    "Kulübün sponsorluk gelirleri artıyor mu?",
    "Takımın psikolojik dayanıklılığı yeterli mi?",
    "Rakip kulüplerle transfer ilişkileriniz nasıl?",
    "Kulübün stadyum projesi hakkında ne söyleyeceksiniz?",
    "Takımın taraftar desteğini sahaya yansıtması için ne gerekiyor?",
    "Kulübün geleceği için en önemli adım ne?",
    "Takımın oyun planında esneklik var mı?",
    "Rakip taraftarlarının provokasyonlarına nasıl hazırlanıyorsunuz?",
    "Kulübün sosyal sorumluluk projeleri yeterli mi?",
    "Takımın sahadaki lider oyuncuları kimler?",
    "Kulübün mali disiplini sportif başarıyı engelliyor mu?",
    "Taraftarın maç günü atmosferini nasıl buluyorsunuz?",
    "Kulübün gençlik akademisine yatırımı artacak mı?",
    "Takımın sezon sonu hedefleri net mi?",
    "Kulübün yönetim yapısında değişiklik olacak mı?",
    "Takımın oyun temposunu artırmak için ne yapıyorsunuz?",
    "Kulübün transfer politikası taraftarı memnun ediyor mu?",
    "Takımın sahadaki mücadele gücünü nasıl artırabilirsiniz?",
    "Kulübün altyapısından çıkan oyuncular yeterince destekleniyor mu?",
    "Takımın geleceği için en büyük risk ne?",
    "Kulübün taraftarla iletişimini nasıl güçlendireceksiniz?"
  ];

  /* Soru metnine göre CEVAP SETİ ve KİŞİLİK seç — cevaplar soruyla uyumlu olsun */
  function inferSet(cat, txt) {
    var t = String(txt || "").toLowerCase();
    if (cat === "transfer") {
      if (/kiralık|opsiyon/.test(t)) return "kiralik";
      if (/kadro derinliği|rotasyon|yedek/.test(t)) return "transfer";
      if (/bonservis|para|bütçe|mali|ücret|ödeme|kasa|sponsor|borç|fair play|maaş|prim|maliyet/.test(t)) return "ucret";
      if (/sözleşme|madde|satış payı|geri alma|çıkış|kiralık|opsiyon/.test(t)) return "sozlesme";
      if (/taraftar|tribün|camia/.test(t)) return "taraftar";
      if (/yönetim|başkan|sportif direktör/.test(t)) return "yonetim";
      if (/rakip|kulüp/.test(t)) return "rakip";
      if (/basın|medya|manşet|haber|sosyal medya/.test(t)) return "medya";
      if (/genç|altyapı/.test(t)) return "genc";
      if (/hedef|şampiyon|avrupa/.test(t)) return "hedef";
      if (/uyum|soyunma|karakter|kişilik/.test(t)) return "kisi";
      if (/form|kondisyon|performans/.test(t)) return "form";
      if (/taktik|formasyon|ilk 11|rotasyon|mevki|kadro|oyun plan|oyun sistemi/.test(t)) return "taktik";
      return "transfer";
    }
    if (cat === "izci") {
      if (/genç|altyapı|gelişim/.test(t)) return "genc";
      if (/maliyet|bütçe|para|ücret|mali/.test(t)) return "ekonomi";
      if (/yönetim|kulüp|başkan/.test(t)) return "yonetim";
      if (/medya|basın|sosyal/.test(t)) return "medya";
      if (/hedef|başarı/.test(t)) return "hedef";
      if (/rakip/.test(t)) return "rakip";
      if (/form|oyun|performans/.test(t)) return "form";
      return "kesif";
    }
    if (/sakat|sakatlık|ceza/.test(t)) return "sakatlik";
    if (/derbi/.test(t)) return "derbi";
    if (/taraftar|tribün|camia/.test(t)) return "taraftar";
    if (/lig yönetimi|hakem|var/.test(t)) return "genel";
    if (/sözleşme/.test(t)) return "sozlesmeGenel";
    if (/kadro derinliği/.test(t)) return "genel";
    if (/yönetim|başkan|sportif direktör|borç|mali|sponsor|fair play/.test(t)) return "yonetim";
    if (/rakip/.test(t)) return "rakip";
    if (/hedef|şampiyon|avrupa/.test(t)) return "hedef";
    if (/form|performans|kondisyon|fizik|antrenman|yedek|rotasyon|kulübe/.test(t)) return "form";
    if (/taktik|formasyon|oyun plan|oyun sistemi|savunma|hücum|gol|kaleci|orta saha|kadro/.test(t)) return "taktik";
    if (/basın|medya|sosyal/.test(t)) return "medya";
    return "genel";
  }
  function inferPers(txt, i) {
    var t = String(txt || "").toLowerCase();
    if (/prim|maaş|bonus/.test(t)) return "primManyagi";
    if (/bonservis|ücret|kasa|maliyet/.test(t)) return "paragoz";
    if (/form|çalış|antrenman/.test(t)) return "formaAvcisi";
    if (/motivasyon|umursamaz|kayıtsız/.test(t)) return "kayitsiz";
    if (/takım|grup|mütevazı/.test(t)) return "alcakgonullu";
    if (/yıldız|kibir/.test(t)) return "kibirli";
    if (/sadakat|taraftar/.test(t)) return "sadik";
    if (/agresif|kavga|tartışma|sert/.test(t)) return "atesli";
    if (/taktik|analiz|karar/.test(t)) return "bilge";
    if (/kariyer|hedef/.test(t)) return "kariyerist";
    return PERS[i % PERS.length];
  }
  function inferCtx(cat, txt, fallback) {
    var t = String(txt || "").toLowerCase(), out = [];
    if (/transfer|bonservis|kadro/.test(t)) out.push("transfer");
    if (/genç|altyapı/.test(t)) out.push("genc");
    if (/taraftar|tribün|camia/.test(t)) out.push("taraftar");
    if (/mali|bütçe|para|ücret|maliyet/.test(t)) out.push("ekonomi");
    if (/rakip|derbi/.test(t)) out.push(/derbi/.test(t) ? "derbi" : "rakip");
    if (/form|oyun|performans/.test(t)) out.push("form");
    if (/sakat/.test(t)) out.push("sakatlik");
    return out.length ? out : fallback;
  }

  var Q = [];
  function add(prefix, cat, texts, topics, ctxs, personTags) {
    texts.forEach(function (txt, i) {
      var setKey = inferSet(cat, txt);
      var pers = personTags ? [inferPers(txt, i)] : [];
      var follow = (i % 4 === 0) ? { ton: ["olumsuz"] } : (i % 4 === 1) ? { ton: ["olumlu"] } : (i % 4 === 2) ? { ton: ["notr"] } : null;
      Q.push({
        id: prefix + (i + 1),
        kategori: cat,
        konu: setKey,
        soru: txt,
        kisi: pers,
        baglam: inferCtx(cat, txt, ctxs[i % ctxs.length]),
        takip: follow,
        agirlik: 0.9 + (i % 4) * 0.1,
        cevaplar: SETS[setKey] || SETS.genel
      });
    });
  }
  /* Tam 175 yeni soru: 60 transfer + 55 izci + 60 genel */
  add("v2_tr_", "transfer", TRANSFER_TEXTS.slice(0, 60), TRANSFER_TOPICS, TRANSFER_CTX, true);
  add("v2_iz_", "izci", SCOUT_TEXTS.slice(0, 55), SCOUT_TOPICS, SCOUT_CTX, true);
  add("v2_gen_", "genel", GENEL_TEXTS.slice(0, 60), GENEL_TOPICS, GENEL_CTX, false);

  /* SATIŞ BASINI — kullanıcı oyuncu satınca sorulacak, cevapları satışa özel sorular. */
  Q.push({
    id: "v2_sat_1", kategori: "transfer", konu: "satis",
    soru: "{KISI}'yi sattınız. Bu kararın arkasında ne var?",
    kisi: [], baglam: ["satis", "transfer", "ekonomi"],
    takip: { ton: ["olumsuz"] }, agirlik: 1.5,
    cevaplar: [
      a("olumlu", "{KISI} burada önemli bir sayfa yazdı; kulübün geleceği için doğru zamanda ayrılık. Gelen kaynağı sahaya yatıracağız.", "Gazeteci „doğru zaman” ifadesini not aldı."),
      a("olumlu", "Planımızın parçasıydı. {KISI} yeni bir meydan okuma istedi, biz de kulübün çıkarını düşündük. İki taraf için de hayırlısı.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Bugünden büyük sözler söylemek erken. {KISI} profesyonel bir oyuncu; biz de kulübüz. Sonucu saha ve kasa gösterecek.", "Gazeteci omuz silkti: „Bekleyip göreceğiz.”"),
      a("olumsuz", "İlk tercihim değildi. Kadroda kalmasını isterdim ama ekonomik gerçekler bizi bu karara zorladı.", "Salon sessizleşti; gazeteci ayrıntı istedi."),
      a("olumsuz", "Taraftar haklı olarak üzgün. {KISI}'yi kaybetmek kolay değil; yerini doldurmak zorundayız.", "„Yerini doldurmak” ifadesi manşetlere taşınacak.")
    ]
  });
  Q.push({
    id: "v2_sat_2", kategori: "transfer", konu: "satis",
    soru: "{KISI}'den gelen bonservis ne için kullanılacak? Yerine takviye gelecek mi?",
    kisi: [], baglam: ["satis", "transfer", "ekonomi", "kadro"],
    takip: { ton: ["olumlu"] }, agirlik: 1.4,
    cevaplar: [
      a("olumlu", "Kaynağın tamamı sahaya dönecek. Birkaç bölgede kadroyu güçlendireceğiz; planımız hazır.", "Gazeteci „plan hazır” sözünü öne çıkardı."),
      a("olumlu", "Önce mevcut kadroyu koruyup doğru isimleri ekleyeceğiz. {KISI}'nin boşluğunu birlikte dolduracağız.", "Salonda onaylayan başlar sallandı."),
      a("notr", "Piyasa koşullarına bakacağız; acele etmeyiz. Kaynak kulübün uzun vadeli planına gidecek.", "Gazeteci „uzun vadeli plan” notunu aldı."),
      a("olumsuz", "Bonservisin büyük bölümü mevcut açıkları kapatacak. Elimizde sihirli bir kasa yok.", "Salon soğudu; gazeteci bütçe ayrıntısı istedi."),
      a("olumsuz", "Yerine hemen isim almak kolay değil. {KISI} gibi bir oyuncuyu kaybetmek kadroyu zayıflatır.", "„Kadro zayıflar” ifadesi akşam manşetlerinde yer alabilir.")
    ]
  });
  Q.push({
    id: "v2_sat_3", kategori: "transfer", konu: "satis",
    soru: "Taraftar {KISI}'nin satışına tepkili. Tribünü nasıl ikna edeceksiniz?",
    kisi: [], baglam: ["satis", "taraftar", "transfer"],
    takip: { ton: ["olumsuz"] }, agirlik: 1.3,
    cevaplar: [
      a("olumlu", "Taraftarımız kulübün bekası için doğru karar verildiğini görecek. Sahada mücadele eden bir takım izleyecekler.", "Gazeteci „beka” vurgusunu not aldı."),
      a("olumlu", "Onlara hak veriyorum; {KISI}'yi sevdiler. Ama bu kulüp her zaman önce gelir, birlikte ayağa kalkacağız.", "Salonda olumlu bir tepki oluştu."),
      a("notr", "Tepkiyi anlıyorum. Konuşmak yerine sahada cevap vereceğiz; sabır isterim.", "Gazeteci „sahada cevap” ifadesini yazdı."),
      a("olumsuz", "Taraftarın tepkisi sonuna kadar haklı. {KISI}'yi satmak kolay bir karar değildi; sonuçlarına katlanacağız.", "Salon sessizleşti; gazeteci başını salladı."),
      a("olumsuz", "Bu satışı kimse istemedi; ekonomik tablo bizi buna zorladı. Tribünün güvenini yeniden kazanmak zorundayız.", "„Ekonomik tablo” ifadesi manşete aday.")
    ]
  });
  Q.push({
    id: "v2_sat_4", kategori: "transfer", konu: "satis",
    soru: "{KISI}'yi satmak kadronun gücünü düşürmedi mi? Bu transferi neden şimdi yaptınız?",
    kisi: [], baglam: ["satis", "kadro", "transfer", "ekonomi"],
    takip: { ton: ["olumsuz"] }, agirlik: 1.2,
    cevaplar: [
      a("olumlu", "Kadro planlamamız uzun vadeli. {KISI} için doğru teklif geldi ve kulübün önünü açtık; yerini doldurmak için çalışıyoruz.", "Gazeteci „doğru teklif” ifadesini not aldı."),
      a("olumlu", "Bazen doğru karar acı verir. {KISI}'ye kapıyı kapatmadık; ama bu kulübün sürdürülebilirliği için bu adım gerekliydi.", "Salonda karışık bir hava oluştu."),
      a("notr", "Kadronun gücünü sahada göreceğiz. {KISI} önemli bir oyuncuydu, bunu inkâr etmiyorum.", "Gazeteci omuz silkti."),
      a("olumsuz", "Kadromuz zayıfladı, bunu saklamıyorum. Elimizdeki kaynakla en iyisini yapmaya çalışacağız.", "„Kadro zayıfladı” sözü salonda yankılandı."),
      a("olumsuz", "Zamanlama ideal değildi. {KISI}'yi sezon ortasında kaybetmek işimizi zorlaştırdı.", "Gazeteci „zamanlama”yı manşete taşıyacak.")
    ]
  });

  /* MAÇ SONRASI BASINI — cevapları maçın oyunu/taktik/moral bağlamına özel. */
  Q.push({
    id: "v2_mat_1", kategori: "genel", konu: "form",
    soru: "Son maçta takımın oyununu nasıl değerlendiriyorsunuz?",
    kisi: [], baglam: ["form", "taktik", "galibiyet", "maglubiyet"],
    takip: { ton: ["olumsuz"] }, agirlik: 1.5,
    cevaplar: [
      a("olumlu", "İstediğimiz oyunu büyük ölçüde sahaya yansıttık. Tempomuz ve mücadelemiz doğruydu; skor da bunu ödüllendirdi.", "Gazeteci „tempo ve mücadele” notunu aldı."),
      a("olumlu", "Özellikle ikinci yarıda oyunun kontrolü bizdeydi. Oyuncular plana sadık kaldı; bu performansı sürdürmeliyiz.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Maçın tamamına bakmak lazım. İyi bölümler kadar geliştirmemiz gereken anlar da vardı.", "Gazeteci başını salladı: „Dengeli yorum.”"),
      a("olumsuz", "İstediğimiz oyunu sahaya yansıtamadık. Tempomuz düştü, basit top kayıpları bizi zorladı.", "Salon sessizleşti; gazeteci ayrıntı istedi."),
      a("olumsuz", "Sonuçtan bağımsız olarak oyun kalitemiz yeterli değildi. Bunu düzeltmek benim işim.", "„Oyun kalitesi” ifadesi manşete aday.")
    ]
  });
  Q.push({
    id: "v2_mat_2", kategori: "genel", konu: "taktik",
    soru: "Maçın kırılma anı sizce neydi?",
    kisi: [], baglam: ["taktik", "form", "rakip"],
    takip: { ton: ["olumlu"] }, agirlik: 1.4,
    cevaplar: [
      a("olumlu", "İkinci yarıdaki tempo artışımız maçı çevirdi. Doğru hamleleri doğru zamanda yaptık.", "Gazeteci „doğru hamle” ifadesini not aldı."),
      a("olumlu", "Savunmada direncimizi koruduğumuz an maç bizim lehimize döndü. Oyuncular birbirine güvendi.", "Salonda onaylayan başlar sallandı."),
      a("notr", "Tek bir ana indirgemek zor. Maçın birçok kırılma noktası vardı; biz önemli olanlarda doğru kaldık.", "Gazeteci „çoklu kırılma” notunu aldı."),
      a("olumsuz", "İlk yarıdaki konsantrasyon kaybımız maçın kırılma anıydı. Rakip bunu iyi cezalandırdı.", "Salon soğudu; gazeteci ayrıntı istedi."),
      a("olumsuz", "Kaçırdığımız net pozisyonlar maçın kaderini belirledi. O anlarda daha soğukkanlı olmalıydık.", "„Kaçan pozisyonlar” akşam manşetlerinde olabilir.")
    ]
  });
  Q.push({
    id: "v2_mat_3", kategori: "genel", konu: "rakip",
    soru: "Rakibin planına karşı taktiksel hamleniz neydi?",
    kisi: [], baglam: ["rakip", "taktik", "baski"],
    takip: { ton: ["olumsuz"] }, agirlik: 1.3,
    cevaplar: [
      a("olumlu", "Rakibin baskısını kırmak için orta sahada sayı üstünlüğü kurduk. Oyuncular uyguladı.", "Gazeteci „orta saha üstünlüğü” notunu aldı."),
      a("olumlu", "Kanatları doğru kullandık; rakibin blok dengesini bozduk. Planımız sahada karşılık buldu.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Rakibin planını maç içinde okumaya çalıştık. Bazı bölümlerde başarılı olduk, bazılarında değil.", "Gazeteci omuz silkti."),
      a("olumsuz", "Rakip beklediğimizden farklı çıktı; buna yeterince hızlı cevap veremedik.", "Salon sessizleşti."),
      a("olumsuz", "Taktiksel olarak istediğimiz üstünlüğü kuramadık. Rakip bizden daha organize göründü.", "„Daha organize rakip” ifadesi manşete aday.")
    ]
  });
  Q.push({
    id: "v2_mat_4", kategori: "genel", konu: "hedef",
    soru: "Bu sonuç takımın moralini nasıl etkiledi?",
    kisi: [], baglam: ["form", "hedef", "taraftar", "galibiyet", "maglubiyet"],
    takip: { ton: ["olumlu"] }, agirlik: 1.3,
    cevaplar: [
      a("olumlu", "Moralimizi yükseltti. Kazanma alışkanlığı önemli; soyunma odasında olumlu bir hava var.", "Gazeteci „kazanma alışkanlığı”nı not aldı."),
      a("olumlu", "Oyuncular birbirine daha çok güveniyor. Bu sonuç önümüzdeki maçlar için güç verdi.", "Salonda olumlu bir hava oluştu."),
      a("notr", "Bir maç fazla konuşmak için erken. Soğukkanlı kalıp önümüzdeki maça bakıyoruz.", "Gazeteci başını salladı."),
      a("olumsuz", "Moralimiz ister istemez bozuldu. Ama futbol bu; cevabı sahada vermeliyiz.", "Salon soğudu; gazeteci ayrıntı istedi."),
      a("olumsuz", "Soyunma odasında hayal kırıklığı var. Bunu toparlamak benim görevim.", "„Hayal kırıklığı” ifadesi manşete aday.")
    ]
  });

  window.BASIN_SORULARI.sorular = (window.BASIN_SORULARI.sorular || []).concat(Q);
  window.BASIN_SORULARI.kategoriler = ["transfer", "izci", "genel"];
  window.BASIN_SORULARI.surum = 2;
  window.BASIN_SORULARI.ekSayi = Q.length;
})();
