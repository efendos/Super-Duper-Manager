/* ============================================================
   BASIN 5.0 — SORU TÜRLERİ 5X BÜYÜTME (kullanıcı: "basın soru
   türlerini 5'e katla, basın sistemini tamamen yenile")
   · 12 YENİ konu (hucre, baskan, psikoloji, antrenman, kupa, avrupa,
     stat, menajerler, istikrar, ceza, kaptan, bilet) × 5 soru = 60
     el yazımı soru (2 olumlu + 1 nötr + 2 olumsuz).
   · 6 YENİ soru kalıbı (provokatif, tek cümle, kulis, izleyici,
     ironi, kısa-net) — seçilmiş konu havuzuna çerçeve olarak uygulanır.
   · Basın soru SAYISI artık 2–5 arası değişken (main.js pressQuestionCount).
   ============================================================ */
(function () {
  "use strict";
  if (!window.BASIN_SORULARI) return;
  var all = window.BASIN_SORULARI.sorular || [];
  if (all.some(function (q) { return q && /^v5_/.test(String(q.id || "")); })) return;

  function a(ton, metin, yanit) { return { ton: ton, metin: metin, yanit: yanit }; }
  function q5(id, konu, soru, p1, p2, pn, n1, n2, opts) {
    opts = opts || {};
    return {
      id: id, kategori: opts.kategori || "genel", konu: konu, soru: soru,
      kisi: opts.kisi || [], baglam: opts.baglam || [],
      takip: opts.takip || undefined,
      agirlik: opts.agirlik != null ? opts.agirlik : 1.0,
      cevaplar: [a("olumlu", p1[0], p1[1]), a("olumlu", p2[0], p2[1]), a("notr", pn[0], pn[1]), a("olumsuz", n1[0], n1[1]), a("olumsuz", n2[0], n2[1])]
    };
  }

  var Q = [];

  /* ---------- HÜCRE (soyunma odası atmosferi) ---------- */
  Q.push(q5("v5_hu1", "hucre", "Soyunma odasının havası şu an nasıl? Gerçekten birlik var mı?",
    ["Birlik var; hangi saatte girsen sizi birtakım sesler karşılar: top sesi, kahkaha, taktik konuşması. Hava sağlam.", "Soyunma odasının sıcaklığı mikrofonlara yansıdı."],
    ["Her kadroda sürtünme olur; bizimki işimize yarayan cinsten. Rekabeti kavgaya çevirmeyen bir grup var ortada.", "Gazeteci „yarayan sürtünme” ifadesini not etti."],
    ["İçeride konuşulanlar içeride kalır; ama dışarıdan göründüğü kadar kötü olmadığını söyleyebilirim.", "Dengeli bir tablo çizildi."],
    ["Açık konuşmak gerekirse hava eskisi gibi değil; küçük gruplar oluştu ve bunu inkâr etmenin anlamı yok. Yönetmek bize düştü.", "„Küçük gruplar” cümlesi manşet oldu."],
    ["Soyunma odasını siz tribün gibi gezip göremiyorsunuz ya… Ben derim ki: bu soruyu iki maç önce sorsanız farklı cevap verirdim. Şimdi soru işareti var.", "Salonda kısa bir sessizlik oldu."]
  ));
  Q.push(q5("v5_hu2", "hucre", "Kadroda sesi en çok çıkaran oyuncu kim? Yönetimi nasıl sağlıyorsunuz?",
    ["Sesi çıkaran değil, sesi taşıyan adam arıyorum; o da kadroda var. Liderlik konuşulurken isim vermem ama ortada bir omuz var.", "Hocanın güven tonu salona yansıdı."],
    ["Her oyuncunun sesi bize değerli; toplantı kültürümüz kurulu. En gürültücü değil, en çözüm üreten konuşur.", "„Çözüm üreten konuşur” vurgusu beğeni topladı."],
    ["İsim vermeyi sevmem; içeride sağlıklı bir tartışma kültürü var. Yeter.", "Kapalı yan not edildi."],
    ["Bir isim var ve onunla iki kez görüşmek zorunda kaldım; bu konu hâlâ tam kapanmadı. Saklamak istemem.", "„İki kez görüşmek” detayı dedikoduyu büyüttü."],
    ["Ses çıkaran oyuncu mu? Sesini ciğerinden kesen de ben olabilirim. Bu kadarını söyleyeyim, gerisini soyağacı yapmayın.", "Hocanın sert çıkışı alaylı manşetlere taşındı."]
  ));
  Q.push(q5("v5_hu3", "hucre", "Yeni gelen oyuncuların soyunma odasına uyumu nasıl gidiyor?",
    ["Uyum planı baştan kurulu: her yeni gelenin yanına bir yerli omuz koyuyoruz. Süreç hızlı ilerliyor.", "Gazeteci „yerli omuz” ifadesini kaydetti."],
    ["Yeni arkadaşlar dil ve ritim açısından hızlı toparlandı; antrenmanda fark görünmüyor.", "„Ritim toparlandı” müjdesi verildi."],
    ["Uyum zaman alır; üç dört haftalık bir çizelgem var. Şu an çizelgede.", "Not edildi: „çizelgede”."],
    ["Dil bariyeri ve taktik terminoloji işi yavaşlatıyor; çeviriyle çalışıyoruz. Bu sürdürülebilir değil uzun vadede.", "Karamsar tablo köşe yazısına konu oldu."],
    ["Uyum mu… Yeni oyuncu hangi kapıdan giriyor, kim selam veriyor onu öğrenen yok. İnsan kaynağımız bu işi bilmiyor.", "Hocanın dolaylı eleştirisi kulüp koridorlarında konuşuldu."]
  ));
  Q.push(q5("v5_hu4", "hucre", "Soyunma odasında motivasyonu kim tutuyor? Konuşmalarınızdan örnek var mı?",
    ["Motivasyon tek kişiye yüklenmez; ben de konuşurum, kaptan da, su takıcısı da. Örnek mi… Maç içi konuşmalarımız yayınlanmaz ama.", "Hocanın esprili kapanışı mikrofonlarda gülüş topladı."],
    ["Konuşmalarımız kısa ve net; uzun nutuk donuklaştırır. Öğrenmeye açık bir grup var.", "„Kısa ve net” vurgusu takdir edildi."],
    ["Motivasyon çalışması sistemli; spor psikoloğuyla periyodik görüşmeler sürüyor.", "Gazeteci psikolog detayını kaydetti."],
    ["Motivasyonu sürekli ben taşımak zorunda kalıyorum; bu enerji sarsıyor. Benden başka ses duymuyorum bazı günler.", "„Başka ses duymuyorum” cümlesi manşet adayı."],
    ["Motivasyon konuşması mı… Şu an konuşacak özneyi bulmak zor. Sezon ortasında moral bülteni çıkarmak zor.", "Hocanın yorgun tonu stüdyoda tartışma yarattı."]
  ));
  Q.push(q5("v5_hu5", "hucre", "Kadroya yedek kulübesinden gelen tepkiler hakkında ne düşünüyorsunuz?",
    ["Yedek kulübesi bizim ikinci antrenman alanımız; tepkiler yönlendirilmiş, amaca uygun. Sorun yok.", "„İkinci antrenman alanı” ifadesi beğeni topladı."],
    ["Tepkileri enerjiye çeviren bir kulübesi var; bana da faydalı oluyor.", "Gazeteci enerji vurgusunu kaydetti."],
    ["Yedek kulübesi dinamik bir yer; her maç farklı sahne çıkar. Normal.", "Not edildi: „normal”."],
    ["Kulübede gereksiz dram var; bazı tepkiler oyuncunun kendisini yoruyor. Konuşulacak.", "„Gereksiz dram” tespiti manşet kenarına düştü."],
    ["Kulübe tepkisi mi… Ben bile bazen neyi neden bağırıyoruz unutuyorum. Bu tablo uzun sürmez.", "Hocanın alaycısı salonda gerilim yarattı."]
  ));

  /* ---------- BAŞKAN / YÖNETİM İLİŞKİSİ ---------- */
  Q.push(q5("v5_bs1", "baskan", "Başkanla aranızda bir gerginlik olduğu konuşuluyor. Ne dersiniz?",
    ["Başkanla haftada iki konuşuyoruz; gerginlik diye bir şey yok. Farklı görüş olabilir, saygı da var.", "Hocanın rahat tonu stüdyoda beğeni topladı."],
    ["Yönetimle ilişkim profesyonel ve sıcak; projeyi birlikte yürütüyoruz. Kulis dedikodularına kılıf uydurmam.", "„Kılıf uydurmam” çıkışı beğeni topladı."],
    ["Başkanla ilişkim düzeyli; her işi mikrofon önünde konuşmam.", "Kapalı yan anlayışla karşılandı."],
    ["Başkanla bazı konularda aynı sayfada değiliz; bunu saklamak da doğru değil. Masada çözülürse çözülür.", "„Aynı sayfada değiliz” cümlesi manşet oldu."],
    ["Başkanla görüşmek için randevu saatimi beklemek zorunda kalan biriyim; bu tablo hakkında yorum yapmayacağım.", "Hocanın örtülü eleştirisi yönetim koridorlarında geniş yer buldu."]
  ));
  Q.push(q5("v5_bs2", "baskan", "Yönetimin size bir süre tanıdığı konuşuluyor. Süre ne kadar?",
    ["Süre derken takvim demeyin; proje takvimi ortak kuruldu ve o takvimdeyiz. Panik yok.", "„Panik yok” tonu salona güven verdi."],
    ["Yönetimden net bir destek aldım; hedefleri birlikte koyduk. Bana güven var, bende de onlara güven var.", "Gazeteci karşılıklı güven vurgusunu kaydetti."],
    ["Her hocanın bir çizelgesi vardır; benimki de var. Sayı vermeyeyim.", "Kapalı yan not edildi."],
    ["Süre tanındı, evet; rakamlar kulisde dolaşıyor. Bunu inkâr etmenin anlamı yok ama ben çalışmaya devam.", "„Rakamlar kulisde” ifadesi gündem yarattı."],
    ["Süre tanımak bana kalmış değil; sizin haberiniz benim süremi belirliyor bazen. Bu tablo sağlıklı değil.", "Hocanın basın eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_bs3", "baskan", "Yönetim kurulu transfer politikasını nasıl açıklıyor size? Katılıyor musunuz?",
    ["Transfer politikasını birlikte kuruyoruz; veri, bütçe, ihtiyaç üçlüsü masada. Katılmadığım tek madde kalmadı.", "„Tek madde kalmadı” vurgusu takdir edildi."],
    ["Politika belli: genç, satılabilir, ekonomik. Ben de sahada bu politikanın kâğıdını yazıyorum.", "Gazeteci politika tanımını kaydetti."],
    ["Politika yönetimin işi; ben saha taleplerimi iletiyorum. Ortada bir pazarlık var, normal.", "Dengeli ton not edildi."],
    ["Politikayı ben değil onlar koyuyor; saha ihtiyaçları listenin sonuna yazılıyor. Bu sıralama işi zorlaştırıyor.", "„Listenin sonuna” cümlesi manşet adayı."],
    ["Transfer politikası diye bir doküman görmedim ben; teklif gelirse karar veriyorlar. Proje diye bir şeyden bahsedemem.", "Hocanın serzenişi yönetimle gerilimi büyüttü."]
  ));
  Q.push(q5("v5_bs4", "baskan", "Başkan tribünde en çok hangi kararı beğeniyor? İletişiminiz yoğun mu?",
    ["Başkan tribünden de saha içinden de takip ediyor; yoğun iletişim var ama müdahale yok. Sınır belli.", "„Sınır belli” vurgusu beğeni topladı."],
    ["İletişimimiz düzenli; maç sonrası kısa bir görüşme yapıyoruz. Kararlar sahadan çıkıyor.", "Gazeteci düzenli iletişimi kaydetti."],
    ["Başkanın tercihlerini ben bilemem; ben kendi işimi konuşurum.", "Kapalı yan not edildi."],
    ["Yoğun iletişim derken müdahale kastediyorsanız evet, bazı müdahaleler var. Bunu saklamam.", "„Bazı müdahaleler” cümlesi tartışma yarattı."],
    ["Başkan tribünde oturuyor, ben saha kenarında; aradaki mesafe bazen ulaşılamaz oluyor. Bu kadarını söyleyeyim.", "Hocanın ironisi stüdyoda sessizlik yarattı."]
  ));
  Q.push(q5("v5_bs5", "baskan", "Kulüp yönetimiyle sezon hedefi ortak mı? Sizin hedefiniz ile onlarınki çakışıyor mu?",
    ["Hedefi masada birlikte koyduk; çakışma yok. Tablo aynı: bu kulüp yukarı oynar.", "„Yukarı oynar” tonu kararlı bulundu."],
    ["Hedef tartışmasını sezon ortasında yeniden açıyoruz; veriler konuşur. Ortak dil var.", "Gazeteci ortak dil vurgusunu kaydetti."],
    ["Hedefler yakın; kelimeler farklı. İş bu kadar.", "Not edildi: „kelimeler farklı”."],
    ["Yönetimin hedefi ile sahanın gerçeği arasında boşluk var; boşluğu her hafta açıklamak zorundayım.", "„Boşluk” ifadesi manşet oldu."],
    ["Hedef mi… Hedefleri ben koydum, puanı başka biri düşürüyor. Soruyu cevaplayan bulamazsınız.", "Hocanın dolaylı eleştirisi koridorlarda geniş yer buldu."]
  ));

  /* ---------- PSİKOLOJİ / MOTİVASYON ---------- */
  Q.push(q5("v5_ps1", "psikoloji", "Takımın psikolojisi şu an hangi noktada? Yorgunluk mu, motivasyon mu baskın?",
    ["Psikoloji sağlam; yorgunluk fiziksel, biz de onu yönetiyoruz. Motivasyon tarafı yüksek.", "Hocanın güvenli tablosu salona yansıdı."],
    ["Dalgalanma normal; kırılma haftalarını planlı yönetiyoruz. Psikoloji işimiz.", "„Planlı yönetim” vurgusu takdir edildi."],
    ["Psikoloji iyi mi kötü mü derken gri bir noktadayız; kritik maç ona göre konuşur.", "Not edildi: „gri bir nokta”."],
    ["Psikoloji sarsıldı; bunu saklamam. Yenilgiler birikince omuzlar eğiliyor ve bunu düzeltmek iş.", "„Omuzlar eğiliyor” cümlesi manşet oldu."],
    ["Psikoloji mi… Her kaybettiğimizde psikolog arıyorsunuz, her kazandığımızda şans diyorsunuz. Bu tabloda ben ne desem dolduruluş.", "Hocanın basın eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_ps2", "psikoloji", "Kaybedilen maçların ardından oyuncularla nasıl bir konuşma yapıyorsunuz?",
    ["Kayıpta iki cümle konuşuruz: ne kaybettik, ne bulacağız. Analiz perşembesi masada; gerisini saha anlatır.", "Hocanın ölçülü tonu beğeni topladı."],
    ["Konuşma değil çalışma yapıyoruz; film izlenir, düzeltme listesi çıkar. Psikoloji bu düzeltmede.", "„Düzeltme listesi” vurgusu takdir edildi."],
    ["Kayıpta sesimi yükseltmem; kararımı sabah veririm. Normal bir akış.", "Dengeli ton kaydedildi."],
    ["Kayıptan sonra yüzü görmek zor; bazı oyuncular iki gün ses çıkarmadı. Bu tablo sürdürülemez.", "„İki gün ses çıkarmadı” detayı manşet adayı."],
    ["Konuşma mı… Ben konuşayım da kim dinlesin; haber daha salonu terk etmeden sızıyor. Bu düzeni siz bozdunuz.", "Hocanın sızıntı eleştirisi salonda sessizlik yarattı."]
  ));
  Q.push(q5("v5_ps3", "psikoloji", "Serbest kalma gerginliği oyuncuları etkiliyor mu? Kadroda gerilim var mı?",
    ["Sözleşmesi bitenler hariç kimse pazarlık masasında değil; kadroda gerilim yok. Konuşuldu, kapatıldı.", "Hocanın kapatma tonu güven verdi."],
    ["Sözleşme gerilimi her kulüpte olur; biz planlı yönetiyoruz. Oyuncular odakta.", "Gazeteci planlı yönetimi kaydetti."],
    ["Bazı oyuncuları ilgilendiriyor elbette; ama sahada düşüş görmedim.", "Not edildi: „düşüş görmedim”."],
    ["Sözleşmesi biten iki oyuncu antrenmanda farklı çalışıyor; performansı etkilediği tartışılır. Konuşuluyor.", "„Farklı çalışıyor” tespiti dedikoduyu büyüttü."],
    ["Gerilim mi… Sözleşmesinin bitmesine üç ay kalan oyuncunun kulübesine oturmasına bakın, gerilimi siz görün. Konuyu kapatıyorum.", "Hocanın sert kapanışı gündemi büyüttü."]
  ));
  Q.push(q5("v5_ps4", "psikoloji", "Genç oyuncuların başarısızlık korkusuyla oynadığı konuşuluyor. Doğru mu?",
    ["Korkuyla oynayan oyuncuyu antrenmanda tanırım; kadroda onun yerine deneysel oynayanlar var. Korku yok, öğrenme var.", "„Öğrenme var” vurgusu beğeni topladı."],
    ["Hata yaptırım kültürümüz kurulu: kim hata yaparsa düzeltmesi için tekrar şans alır. Bu tablo korkuyu bitirir.", "„Tekrar şans alır” cümlesi takdir edildi."],
    ["Gençlerde gerginlik normaldir; süreç içinde eriyor.", "Not edildi: „süreç içinde”."],
    ["Birkaç genç oyuncu basit pas bile verememeye başladı; baskıyı azaltmak için çalışıyoruz. Dürüst olayım.", "„Basit pas bile verememeye” cümlesi manşet adayı."],
    ["Korku mu… Korkuyu siz yarattınız; her hafta kim gider diye liste yazıyorsunuz. Oyuncu da o listeyi okuyor.", "Hocanın basın eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_ps5", "psikoloji", "Kritik maç öncesi konuşmalarınızda hangi tonu kullanıyorsunuz? Ateşli mi, sakin mi?",
    ["Kritik maçta sakinlik satın alınır; ben sakin tonu seçerim. Kağıt üzerinde plan, saha içinde soğukkanlılık.", "„Sakinlik satın alınır” cümlesi köşe yazılarına taşındı."],
    ["Tona göre; kadro ateşli konuşmayı seven bir grupsa ateşliyim. Esnekim.", "Gazeteci esneklik vurgusunu kaydetti."],
    ["Orta yol: kontrollü bir heyecan.", "Not edildi: „kontrollü heyecan”."],
    ["Ateşli konuştuğumda fazlasını yaptığımı düşünüyorum bazen; sakin konuştuğumda da duymuyorlar. Ton bulmak zorlaştı.", "„Ton bulmak zorlaştı” itirafı tartışma yarattı."],
    ["Ton mu… Oyuncuların kulakları artık telefonlarında; konuşmada ton neyse olsun, işe yarayan uyarı bildirimi. Bu kadar.", "Hocanın ironisi salonda gerilim yarattı."]
  ));

  /* ---------- ANTRENMAN ---------- */
  Q.push(q5("v5_an1", "antrenman", "Antrenman programınız bu hafta nasıl kurgulandı? Yoğunluk ne seviyede?",
    ["Program veriye dayalı: GPS yükleri, maç arası, toparlanma. Bu hafta orta yoğunlukla set parça ağırlıklı.", "Gazeteci veri yaklaşımını kaydetti."],
    ["Yoğunluk iyi ayarlı; oyuncular antrenmandan mutlu çıkıyor. Şikâyet gelen yok.", "„Şikâyet yok” müjdesi verildi."],
    ["Standart bir hafta; sakatlık riskine göre ayarlanır.", "Not edildi: „standart bir hafta”."],
    ["Yoğunluk tartışması var; iki oyuncu aşırı yükten izleme döndü. Programın gözden geçirilmesi lazım.", "„İzleme” detayı manşet adayı."],
    ["Antrenman programını ben yazayım da ne işe yarar; maç günü 44x hızda oynatıyorsunuz, antrenman belirsizliğine karışıyor. Bu soruyu cevaplamayacağım.", "Hocanın ironisi salonda gülüşle karışık sessizlik yarattı."]
  ));
  Q.push(q5("v5_an2", "antrenman", "Duran top çalışmaları antrenmanda ne kadar yer tutuyor? Eski kozlara dönüş var mı?",
    ["Duran top çalışması haftada iki oturum; koz demek için erken ama plan bu yönde.", "Gazeteci oturum sıklığını kaydetti."],
    ["Set parçaları bizim büyüme alanımız; çalışıyoruz, sonuç saha günü gelir.", "„Büyüme alanımız” vurgusu takdir edildi."],
    ["Normal oran; lig takvimine göre ayarlanır.", "Not edildi: „normal oran”."],
    ["Duran top çalışmasına zaman kalmıyor; toparlanma ve taktik oturumlar tabloyu dolduruyor. Bu bir boşluk.", "„Bir boşluk” itirafı tartışma yarattı."],
    ["Duran top mu… Kim çalışıyor, kim çalışmıyor belli oluyor zaten skorboarddan. Soruyu cevaplamayacağım.", "Hocanın kapanışı alaylı manşetlere taşındı."]
  ));
  Q.push(q5("v5_an3", "antrenman", "Oyuncuların antrenmana gelişi ve çalışma disiplini nasıl? Sızma şikâyetleri var mı?",
    ["Disiplin bizim sırt kemiğimiz; gelmeyen sormaz, gelen işini yapar. Şikâyet listesi boş.", "„Şikâyet listesi boş” tonu güven verdi."],
    ["Disiplin yüksek; sadece küçük uyum konuları var ve konuşuldu.", "Gazeteci küçük uyum ifadesini kaydetti."],
    ["Disiplin makul; her kadroda tırmanma yapan olur.", "Not edildi: „makul”."],
    ["İki oyuncunun antrenmana geç gelmesi var; uyarmakla kalmıyorum artık. Disiplin cezası gündemde.", "„Disiplin cezası” cümlesi manşet oldu."],
    ["Sızma mı… Kimin ne zaman gelip gittiğini ben bile tam bilemiyorum; kapıdaki sistem eski. Önce tesis düzelir.", "Hocanın tesis eleştirisi yönetimle gerilim yarattı."]
  ));
  Q.push(q5("v5_an4", "antrenman", "Taktiksel değişiklikleri antrenmanda kaç oturumda oturtuyorsunuz? Zaman yeterli mi?",
    ["Yeni düzeneği iki oturumda oturtuyorum; üçüncüsü maç içi düzeltme. Zaman planlı.", "Hocanın plan tonu beğeni topladı."],
    ["Kadromuz hızlı öğrenen bir grup; bir oturum yeterli olabiliyor. Bu bir avantaj.", "„Bir oturum yeterli” vurgusu takdir edildi."],
    ["Ortalama iki-üç oturum; fikse yok.", "Not edildi: „iki-üç oturum”."],
    ["Zaman hiç yeterli değil; iki günde bir maç oynuyoruz, oturum bulmak lüks. Değişiklikler yarıda kalıyor.", "„Yarıda kalıyor” cümlesi manşet adayı."],
    ["Oturum sayısı mı sayalım; siz benim antrenmanımın fotoğrafını paylaşınca oturum kalmıyor zaten. Bu konuyu geçiyoruz.", "Hocanın sızıntı eleştirisi stüdyoda tartışma yarattı."]
  ));
  Q.push(q5("v5_an5", "antrenman", "Altyapıdan kadroya taşınan oyuncular antrenmanda yetişebiliyor mu? Fark çok mu?",
    ["Fark var ama kapatılabilir; altyapıdan gelen gençle ekstra oturumlar yapıyoruz. İyi örnekler var.", "„Ekstra oturumlar” detayı takdir edildi."],
    ["Altyapı kalitesi iyi; fark antrenmandan çok maç temposunda çıkıyor. Planlı yükleyeceğiz.", "Gazeteci planlı yük vurgusunu kaydetti."],
    ["Fark normal seviyede; her genç antrenmanda iddialı olamıyor.", "Not edildi: „normal seviyede”."],
    ["Fark büyük; altyapıdan gelen antrenmanda topa dokunamıyor. Bu altyapının başarısızlığı demek.", "„Altyapının başarısızlığı” cümlesi manşet oldu."],
    ["Fark mı… Ben farkı antrenmanda değil kadro dışı bırakılmış gençte görüyorum. Sistem çalışmıyor.", "Hocanın sistem eleştirisi koridorlarda geniş yer buldu."]
  ));

  /* ---------- KUPA ---------- */
  Q.push(q5("v5_kp1", "kupa", "Kupa hedefiniz bu sezon ne? Öncelik sırası nasıl?",
    ["Kupa bizim masamızda gerçek bir hedef; rotasyonla iki cephe taşınır. Öncelik lig, kupa büyük ödül.", "Hocanın hedef tonu salona yansıdı."],
    ["Kupa kadro derinliğini test eden turnuvadır; gençlere pencere açarız ve ciddiye alırız.", "Gazeteci pencere vurgusunu kaydetti."],
    ["Maç maça bakarız; kupa da lig de önemli. Takvime göre konuşuruz.", "Not edildi: „takvime göre”."],
    ["Kupayı düşünmeye kadro dahi yok; yedek bankı ince. Öncelik ligde kalmak.", "Karamsar tablo manşet adayı."],
    ["Kupa hedefi mi… Hedef koyduğumda oyuncu bulamıyorum; kupa başka kulüplerin işi bu şartlarda.", "Hocanın alaycısı stüdyoda tartışma yarattı."]
  ));
  Q.push(q5("v5_kp2", "kupa", "Kupada rotasyona gider misiniz? Yıldızları dinlendirir miysiniz?",
    ["Rotasyon planlı olur; yıldız oyuncu da dinlenir ama kupa maçı dinlenme günü değildir. Dengeli kupon kurulur.", "„Planlı rotasyon” vurgusu takdir edildi."],
    ["Kupada gençlere şans veririz; iki üç isim kesin oynar. Derinlik böyle ölçülür.", "Gazeteci genç şansı detayını kaydetti."],
    ["Rakip ve takvime göre karar; formül yok.", "Not edildi: „formül yok”."],
    ["Rotasyon derken kadromuzda dinlenecek adam da yok; kupon zorunlu. Bu iyi bir haber değil.", "Karamsar tablo manşet adayı."],
    ["Rotasyon mu… Rotasyon yaptığım gün kaybediyorum, yapmadığım gün oyuncular yoruluyor. İkisi arasında sıkıştım.", "Hocanın ikilemi salonda gerilim yarattı."]
  ));
  Q.push(q5("v5_kp3", "kupa", "Kupa maçlarında tribünün etkisi değişiyor mu? Özel bir hazırlık var mı?",
    ["Kupa gecesi tribün başka bir enerji taşır; hazırlık buna göre duygusal da kurulur. İyi bir gece olur.", "Hocanın coşkusu mikrofonlarda yankılandı."],
    ["Kupa hazırlığı ayrı klasörde tutulur; rakip analizi ve moral oturumu farklı planlanır.", "Gazeteci klasör detayını kaydetti."],
    ["Tribün her maçta değerlidir; kupa için özel bir formül yok.", "Not edildi: „özel formül yok”."],
    ["Kupa maçlarında tribün daha boş; bilet politikası işi engelliyor. Üzgünüz.", "„Tribün boş” tespiti manşet adayı."],
    ["Özel hazırlık diye bir şey bizde yok; her maça aynı bozuk saatten çıkıyoruz. Bu soru bana ironik geliyor.", "Hocanın ironisi tartışma yarattı."]
  ));
  Q.push(q5("v5_kp4", "kupa", "Kupa elenirse sezon değerlendirmeniz nasıl değişir? Yedek plan var mı?",
    ["Elenirse sezon planı değişmez; lig hedefi ana eksendir. Kupa kaybı öğreticidir, plansa öğretmez.", "„Öğreticidir” vurgusu beğeni topladı."],
    ["Yedek plan zaten belli: kupa giderse gençlere lig penceresi açılır. Panik yok.", "Gazeteci yedek planı kaydetti."],
    ["Sezon sonu konuşulur; şimdi kehanet yok.", "Not edildi: „kehanet yok”."],
    ["Kupa giderse taraftarın sezon algısı bozulur; bunu yönetmek zor. Plansız kalırsak zor gün.", "„Sezon algısı bozulur” cümlesi manşet adayı."],
    ["Yedek plan diye bir doküman yok; plan dediğin şey başkanı toplamak olur. Konuyu geçiyorum.", "Hocanın ironisi koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_kp5", "kupa", "Kupada rakip analizine ligden fazla zaman ayırıyor musunuz?",
    ["Kupa rakipleri tanınmayan ekipler; analiz ekibimiz iki kat çalışır. Zaman ayrılır.", "Hocanın çalışma tonu takdir edildi."],
    ["Kupa analizinde video payı artıyor; bilinmeyen rakip sürprize göre planlanır.", "Gazeteci video payını kaydetti."],
    ["Her maçta benzer özen; kupa için özel bir tabela yok.", "Not edildi: „özel tabela yok”."],
    ["Kupa rakibine ayrı zaman bulmak zor; lig analizi bile yetişmezken. Bu gerçek.", "Karamsar tablo manşet adayı."],
    ["Analiz mi… Rakibin formayı bile geç aldığımız haftalar oluyor. Soruyu cevaplamayacağım.", "Hocanın kapanışı stüdyoda sessizlik yarattı."]
  ));

  /* ---------- AVRUPA ---------- */
  Q.push(q5("v5_av1", "avrupa", "Avrupa hedefi bu sezon gerçekçi mi? Puan tablosu ne diyor?",
    ["Tabloya bakınca hedef gerçekçi; sekiz noktalı bölge uzak değil. İnanıyoruz ve çalışıyoruz.", "Hocanın inanç tonu salona yansıdı."],
    ["Avrupa bir proje değil, sonuçtır; ligde üstünlük kurarsak tablo konuşur. Şimdi işimiz puan.", "Gazeteci „sonuçtır” vurgusunu kaydetti."],
    ["Tablo ortada; mümkün ama zor. Maç maç gideriz.", "Not edildi: „mümkün ama zor”."],
    ["Avrupa hayali için kadro yetersiz; sekizli bölge bu kadroyla hayal. Gerçeği söylemek gerek.", "Karamsar tablo manşet adayı."],
    ["Avrupa mı… Avrupa kupasında ne yapıyoruz bilmiyorum; önce kendi ligimizi kurtaralım. Soru sırası bu.", "Hocanın öncelik eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_av2", "avrupa", "Avrupa yolu için kadroya ekleme düşünüyor musunuz? Bütçe konuşuldu mu?",
    ["Avrupa gelse kadro büyümesi planlı; bütçe senaryoları yönetimle konuşuldu. Hazırız.", "„Senaryolar konuşuldu” müjdesi verildi."],
    ["Avrupa hedefi bütçe planına girdi; rakamlar sezon sonuna göre esnek. Hazırlık sürüyor.", "Gazeteci esnek bütçeyi kaydetti."],
    ["Henüz konuşulmadı; hedef netleşince masaya gelir.", "Not edildi: „netleşince”."],
    ["Avrupa bütçesi diye bir kale yok; yönetim hayali dinliyor, kasada karşılık yok. Bu gerçek.", "„Kasada karşılık yok” cümlesi manşet oldu."],
    ["Bütçe konuşuldu mu? Ben konuşacağım diye yüzüme bakılmıyor bile. Soruyu yönetime sorun.", "Hocanın dolaylı eleştirisi yönetimle gerilim yarattı."]
  ));
  Q.push(q5("v5_av3", "avrupa", "Avrupa kupalarında Türk takımlarının başarısını nasıl görüyorsunuz? Sizden bir gün ne beklenir?",
    ["Türk takımları Avrupa'da boy gösteriyor; biz de o düzeye çıkacak bir proje kuruyoruz. Söz vermiyorum, çalışıyorum.", "Hocanın ölçülü tonu beğeni topladı."],
    ["Avrupa başarısı altyapıdan başlar; bizim projede o kök var. Bir gün orada oluruz.", "Gazeteci kök vurgusunu kaydetti."],
    ["Uzak bir hedef; şimdilik lig konuşalım.", "Not edildi: „uzak hedef”."],
    ["Avrupa düzeyi bizden çok uzak; kadro, tesis, bütçe üçlüsünde fark kocaman. Bunun adı hayal olur.", "Karamsar tablo manşet adayı."],
    ["Avrupa kupalarda ne yaptığımızı hepimiz biliyoruz; ben tek düze konuşmayı sevmem. Bu soruyu geçelim.", "Hocanın kapanışı tartışma yarattı."]
  ));
  Q.push(q5("v5_av4", "avrupa", "Avrupa hedefi oyuncu tutma stratejini nasıl etkiliyor? Yıldızlar kalır mı?",
    ["Avrupa vadi oyuncu tutmanın en iyi kâğıdı; yıldızlara bu vaat veriliyor. Projede bu var.", "„En iyi kâğıdı” ifadesi takdir edildi."],
    ["Yıldız oyuncu projeye bakar; Avrupa hedefi pazarlıkta ciddi bir koz. Kullanacağız.", "Gazeteci pazarlık kozunu kaydetti."],
    ["Etkisi var; kontratlarda öncelik sırası değişebilir.", "Not edildi: „etkisi var”."],
    ["Avrupa vaadi yıldızı tutmaz; yıldız maaş ister. Vaat değil rakam konuşur.", "„Vaat değil rakam” cümlesi manşet adayı."],
    ["Yıldızlar mı… Yıldız kalma listesi uzun; Avrupa sözü yılardır unutulmuş. Bu tablo sürdürülemez.", "Hocanın serzenişi koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_av5", "avrupa", "Avrupa hedefi taraftara nasıl satılıyor? Kampanya var mı?",
    ["Taraftara vaat değil plan satılır; Avrupa yolunu maç maç inşa ederiz. Kampanya değil, yol.", "„Kampanya değil yol” cümlesi beğeni topladı."],
    ["Taraftar Avrupa'nın ne olduğunu iyi bilir; biz onlara tabloyu gösteririz. Güven var.", "Gazeteci tablo vurgusunu kaydetti."],
    ["Hedef iletişimi yönetimin işi; ben saha tarafını konuşurum.", "Not edildi: „yönetimin işi”."],
    ["Taraftara Avrupa satmak zor; her yıl aynı söz geçiyor. Güven azaldı.", "„Güven azaldı” tespiti manşet adayı."],
    ["Satış derken… Taraftar satılan maça girmiyor bile; önce bilet ekonomisi düzelsin. Konuyu geçiyorum.", "Hocanın ironisi salonda gerilim yarattı."]
  ));

  /* ---------- STAT / ALTYAPI / TESİS ---------- */
  Q.push(q5("v5_st1", "stat", "Stadyum ve tesisler hakkında ne söyleyebilirsiniz? Antrenmana uygun mu?",
    ["Tesis çalışmaları sürüyor; antrenmana uygunluk artıyor. İyileşme net görünür.", "Hocanın iyileşme tonu salona yansıdı."],
    ["Stadyum tarafı yönetimin işi; ben tesisin oyuncuya etkisini konuşurum. Toparlanma odası yeni.", "Gazeteci toparlanma odasını kaydetti."],
    ["Ortalama bir tablo; iyi gün kötü gün var.", "Not edildi: „ortalama”."],
    ["Tesisler eski; oyuncu toparlanması bundan yavaş yaşıyor. Bu sahaya yansıyor.", "„Sahaya yansıyor” cümlesi manşet oldu."],
    ["Tesis mi… Çim bile lig ortalamasının altında; top sağdan sola giderken tırmanıyor. Ben bu sahada taktik öğretmeye çalışıyorum.", "Hocanın çim eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_st2", "stat", "Altyapı yatırımı hakkında yönetimin açıklaması ne? Proje var mı?",
    ["Altyapı projesi gündemde; yatırımlar kademeli. Ben projeyi destekleyen tarafım.", "Hocanın destek tonu takdir edildi."],
    ["Altyapı yatırımı sezonda büyüyor; yeni antrenör kadrosu geldi. Sinyal iyi.", "Gazeteci antrenör kadrosunu kaydetti."],
    ["Proje konuşuluyor; takvim belirsiz.", "Not edildi: „takvim belirsiz”."],
    ["Altyapıya yatırım yok; dört antrenör kadrosu eski. Bu tablo sürdürülemez.", "„Dört antrenör eski” detayı manşet adayı."],
    ["Altyapı projesi mi… Proje diye bir klasör göremedim ben; yıllardır aynı dosya. Soruyu cevaplamayacağım.", "Hocanın kapanışı koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_st3", "stat", "Saha koşulları oyununuza nasıl etki ediyor? Uyum sorunu var mı?",
    ["Saha koşullarını plana koyuyoruz; pas oyunu koşula göre ayarlanır. Uyum sorunu yok.", "„Plana koyuyoruz” vurgusu takdir edildi."],
    ["Zor sahalarda ikinci top oyunu öne çıkar; çalışıyoruz. Koşullar bahane olmaz.", "Gazeteci ikinci top vurgusunu kaydetti."],
    ["Saha koşulları herkes için aynı; uyum zamanla.", "Not edildi: „zamanla”."],
    ["Çim kalitesi oyun bozucu; pas oyunumuz saha yüzünden bozuluyor. Şikâyeti yönetime yazdık.", "„Yazdık” detayı tartışma yarattı."],
    ["Uyum mu… Saha bu haliyle basket sahası gibi; top sekiyor. Soruyu cevaplamayacağım.", "Hocanın ironisi stüdyoda sessizlik yarattı."]
  ));
  Q.push(q5("v5_st4", "stat", "Stadyum doluluğu hakkında ne düşünüyorsunuz? Taraftarla bağ kurulabiliyor mu?",
    ["Doluluk artan bir eğri; taraftarla bağ kurma işi sahadan başlar. Biz çalışıyoruz.", "Hocanın eğri tonu beğeni topladı."],
    ["Doluluk ilerledikçe atmosfer güçlenir; bilet politikasıyla birlikte değerlendirilir.", "Gazeteci bilet politikasını kaydetti."],
    ["Doluluk orta; maç gününe göre değişir.", "Not edildi: „orta”."],
    ["Doluluk düşük; taraftar maça soğuk. Sahada sonuç üretmeden bu eğri dönmez.", "Karamsar tablo manşet adayı."],
    ["Doluluk mu… Bilet fiyatı giderek tavan yapıyor; sonra doluluğa soruyorlar. Bu tablo komik değil.", "Hocanın bilet eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_st5", "stat", "Tesis eksiklikleri sakatlık riskini artırıyor mu? Sağlık ekibi ne diyor?",
    ["Tesisle sakatlık arasındaki bağ dikkatli okunmalı; sağlık ekibi riskleri izliyor. Tablo yönetilir.", "Hocanın dikkatli okuma vurgusu takdir edildi."],
    ["Toparlanma altyapısı gelişti; sakatlık riski düşen bir eğride.", "Gazeteci düşen eğriyi kaydetti."],
    ["Bağ var ama sınırlı; takip sürüyor.", "Not edildi: „sınırlı”."],
    ["Tesis eksikliği riski artırıyor; ıslak ve sert sahalarda kas yırtılması arttı. Bunun adı risk.", "„Adı risk” cümlesi manşet oldu."],
    ["Sağlık ekibi mi… Sağlık ekibinin raporu tesisin tabelasına asılıyor; kim okuyor bilmiyorum. Soruyu geçiyorum.", "Hocanın ironisi salonda sessizlik yarattı."]
  ));

  /* ---------- MENAJERLER ---------- */
  Q.push(q5("v5_mn1", "menajerler", "Menajerlerle pazarlıklar bu dönem nasıl geçiyor? Zor mü, adil mi?",
    ["Pazarlıklar profesyonel; adil şartta masada oturur, olmazsa kapı kapanır. Zor ama yönetilebilir.", "Hocanın profesyonel tonu salona yansıdı."],
    ["Menajerlerle ilişkim net: oyuncu iyiliği ortak. Rakam pazarlığını kulüp yürütür.", "Gazeteci rol ayrımını kaydetti."],
    ["Ortalama bir dönem; her masada farklı ton var.", "Not edildi: „farklı ton”."],
    ["Menajerler rakamları şişirdi; masada oturmak zorlaştı. Bu şartlarda transfer yavaşlar.", "„Rakamları şişirdi” cümlesi manşet oldu."],
    ["Menajer mi… Menajerin elinde oyuncudan fazla haber sızıntısı var. Bu tabloya adil demek zor.", "Hocanın sızıntı eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_mn2", "menajerler", "Oyuncu menajerlerinin transfer sürecindeki rolü nasıl olmalı? Sınır nerede?",
    ["Sınır belli: menajer menfaati korur, kulüp projeyi savunur. Proje tarafı bizde kalmalı.", "„Proje tarafı bizde” vurgusu takdir edildi."],
    ["Menajerin rolü köprüdür; köprü sağlamsa geçiş hızlı. Sınır şeffaflıktır.", "Gazeteci köprü vurgusunu kaydetti."],
    ["Rol zaten tanımlı; tartışmaya gerek yok.", "Not edildi: „tartışmaya gerek yok”."],
    ["Sınır bulanık; menajer kadro planına müdahale etmeye çalışıyor. Buna izin vermem.", "„İzin vermem” cümlesi manşet adayı."],
    ["Sınır mı… Sınır menajerin araba sırıtışında bitiyor bazen. Bu kadarını söyleyeyim, gerisini kulisde sor.", "Hocanın ironisi stüdyoda sessizlik yarattı."]
  ));
  Q.push(q5("v5_mn3", "menajerler", "Menajer komisyonları kulübü zorluyor mu? Rakamlar konuşuluyor mu?",
    ["Komisyon tabloları standartlara bağlanmalı; rakamlar kulübe zarar vermezse masada kalır.", "Hocanın standart vurgusu takdir edildi."],
    ["Komisyon pazarlığı kulübün işi; ben oyuncu tarafına bakarım. Zorlanma yok bende.", "Gazeteci rol ayrımını kaydetti."],
    ["Rakamlar normal aralıkta; felaket yok.", "Not edildi: „normal aralıkta”."],
    ["Komisyonlar tavan yaptı; bazı talepler bonservisi geçiyor. Bu pazar sürdürülemez.", "„Bonservisi geçiyor” cümlesi manşet oldu."],
    ["Komisyon mu… Ben komisyon listesini görmediğim için konuşamam; benim göremediğim tablolarda ne olur bilinmez. Konuyu geçiyorum.", "Hocanın şeffaflık eleştirisi koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_mn4", "menajerler", "Menajerlerin genç oyuncuları başka liglere taşıma girişimleri var mı? Risk ne kadar?",
    ["Genç oyuncu taşıma girişimi her dönem olur; projemiz güçlü olduğu için kalmayı seçiyorlar. Risk düşük.", "Hocanın güçlü proje vurgusu beğeni topladı."],
    ["Taşıma çağrıları elbette var; gençle ve aileyle konuşuyoruz. Şeffafız.", "Gazeteci şeffaflığı kaydetti."],
    ["Bilinen bir girişim yok; pazar normal.", "Not edildi: „pazar normal”."],
    ["İki genç oyuncunun menajeri Avrupa kulüpleri kapısını çalıyor; bu işi kaybetmek kolay. Risk gerçek.", "„İki genç” detayı manşet adayı."],
    ["Risk mi… Menajerin telefonu bizim antrenmandan hızlı çalışıyor. Bu tabloya ne dersiniz siz?", "Hocanın ironisi tartışma yarattı."]
  ));
  Q.push(q5("v5_mn5", "menajerler", "Menajer etkisiyle oyuncu davranışı değişiyor mu? Kadroda böyle vakalar var mı?",
    ["Davranış değişimi menajerden değil projeden beslenir; kadroda vakaya ihtiyacım yok.", "Hocanın proje vurgusu takdir edildi."],
    ["Oyuncunun davranışı antrenman verisidir; menajer telefonu bunu değiştirmez. Kadro sağlıklı.", "Gazeteci antrenman verisi vurgusunu kaydetti."],
    ["Etki elbette olur; yönetilebilir düzeyde.", "Not edildi: „yönetilebilir”."],
    ["Bir vaka var ve konuşuldu; menajerin söylemi oyuncunun odakını bozdu. İzleniyor.", "„İzleniyor” detayı manşet adayı."],
    ["Vaka mı… Vakaların adı konursa kadronun yarısı vaka olur. Bu soruyu cevaplamayacağım.", "Hocanın sert kapanışı salonda sessizlik yarattı."]
  ));

  /* ---------- İSTİKRAR / KADRO SÜREKLİLİĞİ ---------- */
  Q.push(q5("v5_is1", "istikrar", "Kadro istikrarı bu sezon nasıl? El değiştirmeler devam edecek mi?",
    ["İstikrar bizim projenin omurgası; çekirdek kadro sabit kalır. El değişimler tamamlandı sayılır.", "Hocanın omurga vurgusu salona yansıdı."],
    ["İstikrar rakamla ölçülür: ilk 11'in değişim yüzdesi düşük. Bu bir başarı.", "Gazeteci yüzdet detayını kaydetti."],
    ["Ortalama bir dönem; gerekirse değişir.", "Not edildi: „gerekirse”."],
    ["İstikrar yok; her transfer dönemi kadro yıkanıyor. Bu plan değil, tesadüf.", "„Kadro yıkanıyor” cümlesi manşet oldu."],
    ["İstikrar mı… İstikrar isteyene önce sabır satarım; bizde sabır stoğu bitmek üzere. Bu kadarını söyleyeyim.", "Hocanın ironisi stüdyoda sessizlik yarattı."]
  ));
  Q.push(q5("v5_is2", "istikrar", "İlk 11'in oturması ne kadar sürdü? Kimyayı buldunuz mu?",
    ["Kimya iki maçta oturdu; dokunuşlar ayakta. İlk 11 artık tanıdık bir akış taşıyor.", "„Kimya oturdu” müjdesi beğeni topladı."],
    ["Kimya antrenmanda günden güne kuruluyor; maç ritmiyle oturacak. Sabır isteyen bir tablo.", "Gazeteci sabır vurgusunu kaydetti."],
    ["Kimya orta düzeyde; belli bölgelerde oturdu.", "Not edildi: „belli bölgelerde”."],
    ["Kimya bulundu derken iş işten geçti; her hafta değişen 11'de kimya aranmaz. Bu tablo zor.", "Karamsar tablo manşet adayı."],
    ["Kimya mı… Ben kimyayı sakatlık listesinde arıyorum; her hafta bir eksikle çıkıyoruz. Soruyu cevaplamayacağım.", "Hocanın kapanışı tartışma yarattı."]
  ));
  Q.push(q5("v5_is3", "istikrar", "Teknik heyet içinde görev değişimi oldu mu? Yardımcılarınız oturdu mu?",
    ["Heyet oturdu; roller net. Antrenör kadrosunda değişiklik gündemde değil.", "Hocanın net tonu takdir edildi."],
    ["Bir yardımcı geldi ve süreç hızlı oturdu; çalışma kültürü ortak.", "Gazeteci hızlı oturmayı kaydetti."],
    ["Heyet istikrarlı; detay çalışması sürüyor.", "Not edildi: „istikrarlı”."],
    ["Heyet içinde iş bölümü belirsiz; bazı dosyalar sahipsiz. Düzeltme gerekiyor.", "„Sahipsiz dosyalar” cümlesi manşet adayı."],
    ["Heyet mi… Heyet kadrosunu ben bile tam konuşamıyorum; bütçe yok, kadro eksik. Soruyu geçiyorum.", "Hocanın ironisi koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_is4", "istikrar", "Oyun felsefeniz sezon boyunca değişebilir mi? İlkeler sarsılır mı?",
    ["Felsefe sabit, form değişkendir; ilkelerimizi rakamaya gerek yok. Biz bu yoldan dönmez.", "„Bu yoldan dönmez” tonu kararlı bulundu."],
    ["Felsefe kadrodan beslenir; kadro değişince vurgular değişir ama omurga sabittir.", "Gazeteci omurga vurgusunu kaydetti."],
    ["Orta yol: esnek ama tanımlı bir felsefe.", "Not edildi: „esnek ama tanımlı”."],
    ["Felsefe dedik ama sahada ne gördüysek onu savunmak zorunda kaldık. İlkeler pratikte bulanıyor.", "„İlkeler bulanıyor” itirafı tartışma yarattı."],
    ["Felsefe mi… Felsefenin fiyatı var; oyuncu bulamayınca felsefe kâğıt kalıyor. Bu soruyu cevaplamayacağım.", "Hocanın kapanışı salonda sessizlik yarattı."]
  ));
  Q.push(q5("v5_is5", "istikrar", "Sezon ortasında kadro bütünlüğünü bozan tek bir transfer bile sakatlık riski taşıyor. Peki doğrusu ne?",
    ["Doğru transfer bütünlüğü bozmaz; ihtiyaç mevkiinde tek doğru isim güç katar. Sakatlık riski kadro derinliğiyle yönetilir.", "Hocanın güç katar vurgusu takdir edildi."],
    ["Doğrusu plan: transfer Ocak'ta değil sezonda ihtiyaç doğduğunda. Panik transferi bütünlüğü bozar.", "Gazeteci panik transferi vurgusunu kaydetti."],
    ["Orta yol: bütünlüğü bozmadan takviye yapılabilir.", "Not edildi: „orta yol”."],
    ["Her ek oyuncu doğal olarak sırayı bozar; oturmaya vakit yok iki günde bir maç varken. Risk gerçek.", "„Vakit yok” cümlesi manşet adayı."],
    ["Doğrusu ne… Doğrusu transfer yaparken bana sorulması; sorulmadan gelen oyuncunun kuponunu ben oynatıyorum. Bu tablo.", "Hocanın eleştirisi koridorlarda geniş yer buldu."]
  ));

  /* ---------- CEZA / DİSİPLİN ---------- */
  Q.push(q5("v5_cz1", "ceza", "Cezalı oyuncularla kadro planınızı nasıl kuruyorsunuz? Boşluğu kim dolduruyor?",
    ["Boşluk kadro derinliğinden doldurulur; ceza hesabı plana baştan girer. Alternatif hazır.", "Hocanın planlı tonu takdir edildi."],
    ["Ceza disiplin dersi; kadroda herkes boşluk doldurabilir. Endişe yok.", "Gazeteci disiplin dersi ifadesini kaydetti."],
    ["Ceza tablosu izleniyor; maç günü kupon kurulur.", "Not edildi: „maç günü kupon”."],
    ["Ceza boşluğunu dolduracak oyuncu yok; kritik mevkiide ceza ağır basıyor. Zor gün.", "„Kritik mevkiide ceza” cümlesi manşet adayı."],
    ["Ceza mı… Cezaların yarısı hakem muamelesinden; boşluğu kim dolduracaksa ben seçemiyorum bile. Konuyu geçiyorum.", "Hocanın hakem eleştirisi tartışma yarattı."]
  ));
  Q.push(q5("v5_cz2", "ceza", "Kart sınırındaki oyunculara özel talimat var mı? Risk yönetimi nasıl?",
    ["Talimat net: gereksiz faul yok, pozisyon disiplini önce. Risk yönetimi antrenmanda çalışıldı.", "Hocanın talimat tonu beğeni topladı."],
    ["Kart riski maç planına girer; oyuncu haberdar. Kararlar saha içinde.", "Gazeteci maç planı detayını kaydetti."],
    ["Oyuncu tecrübesiyle yönetilir; özel talimat listesi yok.", "Not edildi: „özel liste yok”."],
    ["Kart riski ciddi; iki isim kritik maç öncesi ceza sınırında. Bu zorlaştırıyor.", "Karamsar tablo manşet adayı."],
    ["Talimat veriyorum da hakem ne yapacak bilinmez; kart dağıtımı sizin sorununuz değil bizim. Bu kadar.", "Hocanın hakem eleştirisi salonda sessizlik yarattı."]
  ));
  Q.push(q5("v5_cz3", "ceza", "İç disiplin ihlallerinde hangi yöntemi uyguluyorsunuz? Kadrodan çıkarma olur mu?",
    ["İhlal önce konuşulur, sonra düzeltilir; kadrodan çıkarma son seçenektir. Kadro istikrarı önce.", "Hocanın kademeli ton takdir edildi."],
    ["İç disiplin net kurallı; ihlal edilirse sonuç uygulanır. Kimsenin yazılı olmayan hakkı yok.", "Gazeteci net kuralları kaydetti."],
    ["Vaka bazlı davranılır; formül yok.", "Not edildi: „vaka bazlı”."],
    ["Bir ihlal yaşandı ve konuşuldu; tekrarı halinde adımlar sertleşir. Bu gerçeği saklamam.", "„Sertleşir” cümlesi manşet oldu."],
    ["Kadrodan çıkarma mi… Çıkarma diye bir şey için önce kadroya girme sorunu var; kapı zaten dar. Bu soru ironik geliyor.", "Hocanın ironisi stüdyoda sessizlik yarattı."]
  ));
  Q.push(q5("v5_cz4", "ceza", "Taraftarın disiplin çağrıları hakkında ne düşünüyorsunuz? Saha içinde sınırlar net mi?",
    ["Taraftar disiplin çağrısında haklı; saha içinde sınır bizim işimiz. Bu dersi veriyoruz.", "Hocanın haklılık vurgusu beğeni topladı."],
    ["Sınırlar antrenmandan beri net; kart ve faul disiplini çalışılıyor.", "Gazeteci antrenman detayını kaydetti."],
    ["Ortalama bir tablo; konuşulacak büyük bir ihlal yok.", "Not edildi: „büyük ihlal yok”."],
    ["Faul disiplini zayıf; rakip kontra golüyle cezasını aldık haftalar önce. Düzeltilmeli.", "„Ceza aldı” cümlesi manşet adayı."],
    ["Sınırlar mı… Hakem duyduğunda sınırlar çiziliyor bizde. Ben düdük değilim, saha içi disiplini konuşurum.", "Hocanın ironisi tartışma yarattı."]
  ));
  Q.push(q5("v5_cz5", "ceza", "Kurul cezalarına itiraz edecek misiniz? Süreç nasıl işliyor?",
    ["İtiraz dosyası hazır; delil netse süreç hızlı işler. Haklıyız, göstereceğiz.", "Hocanın kararlı tonu takdir edildi."],
    ["İtiraz süreci kulübün işi; ben saha planını buna göre kuruyorum. B planı var.", "Gazeteci b planı detayını kaydetti."],
    ["İtiraz değerlendiriliyor; süreç normal.", "Not edildi: „süreç normal”."],
    ["İtiraz şansı düşük; kurul geçmişte aynı pozisyona ceza verdi. Planı B'ye çevirdik.", "Karamsar tablo manşet adayı."],
    ["İtiraz mı… Kurulun kamera görmemesi hakkında bir açıklama bekliyorum; gördüğünde ceza geri döner. Ben bunu bekliyorum.", "Hocanın kamera eleştirisi tartışma yarattı."]
  ));

  /* ---------- KAPTAN / LİDERLİK ---------- */
  Q.push(q5("v5_kt1", "kaptan", "Kaptan seçiminde kriterleriniz neler? İsim verir misiniz?",
    ["Kriter üçlü: soyunma odasındaki ses, sahadaki örneklik, kulüp kültürüne sadakat. İsim vermem; kriter sabit.", "Hocanın kriter üçlüsü takdir edildi."],
    ["Kaptanlık kulüpte kalıcıdır; oyuncunun karakteri işi taşır. Adayım belli ama açıklamam.", "Gazeteci karakter vurgusunu kaydetti."],
    ["Kaptanlık iç konudur; dışarıdan isim vermem.", "Kapalı yan not edildi."],
    ["Kaptan seçiminde eksiğimiz var; örneklik altyapı kültürüyle kurulu. Bunu zamanla tamamlayacağız.", "„Zamanla tamamlayacağız” cümlesi manşet adayı."],
    ["Kaptan mı… Kaptanlık bandı o şartlarda herkesin kolu için süs olur. Soruyu cevaplamayacağım.", "Hocanın ironisi salonda sessizlik yarattı."]
  ));
  Q.push(q5("v5_kt2", "kaptan", "Kaptanın saha içi liderliğini nasıl tanımlarsınız? Gözünüzde örneği var mı?",
    ["Saha içi liderlik sağlam: kontrada sesi, geride omuzu olan adam. Kadromuzda buna yakın isim var.", "Hocanın tanım tonu beğeni topladı."],
    ["Liderlik örnekliği efsanelerden gelir; bizim kulüpte o kaynak güçlü. Gençlere aktarılıyor.", "Gazeteci efsane kaynağını kaydetti."],
    ["Liderlik maç içi olgunlukla ölçülür; tablo olumlu.", "Not edildi: „tablo olumlu”."],
    ["Saha içi liderlik zayıf; gerileme anında ses çıkaran yok. Bu boşluğu doldurmalıyız.", "„Ses çıkaran yok” cümlesi manşet oldu."],
    ["Örnek mi… Örneği kadroya yerleştirmek lüks; bütçe konuşalım önce. Bu soru ironik geliyor.", "Hocanın ironisi tartışma yarattı."]
  ));
  Q.push(q5("v5_kt3", "kaptan", "Kaptanla teknik heyet arasında iletişim nasıl? Haftalık görüşme var mı?",
    ["Kaptanla haftalık oturum var; kadro nabzı bana oradan gelir. İletişim sağlıklı.", "Hocanın sağlıklı iletişim tonu takdir edildi."],
    ["Kaptan köprüdür; soyunma odası verisi bana sızmadan ulaşır. Bu bir lüks değil, sistem.", "Gazeteci köprü sistemini kaydetti."],
    ["İletişim ihtiyaca göre; sabit takvim yok.", "Not edildi: „sabit takvim yok”."],
    ["Kaptanla iletişim sınırlı; kadro gerçeğini bazen basından öğreniyoruz. Bu düzeltilmeli.", "„Basından öğreniyoruz” cümlesi manşet adayı."],
    ["İletişim mi… Kaptanla konuşmak için telefonumdan hızlı çalışan tek şey haber sızıntısı. Bu tablo.", "Hocanın ironisi koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_kt4", "kaptan", "Kaptanlık bandı değişebilir mi? Sezon ortası kararı verilir mi?",
    ["Bandı kimse taç gibi taşımaz; performans ve örneklik ölçüsü her ay var. Değişiklik mümkün.", "Hocanın ölçü vurgusu takdir edildi."],
    ["Bandı değiştirmek kültür işi; acele karar hata üretir. Sezon ortası bile olur ama gerekçe güçlü olmalı.", "Gazeteci gerekçe vurgusunu kaydetti."],
    ["Şu an değişiklik gündemde değil.", "Not edildi: „gündemde değil”."],
    ["Bandın sahipliği tartışmalı; oyuncu tutumu örneklikten uzak. Değerlendirme sürüyor.", "„Değerlendirme sürüyor” cümlesi manşet oldu."],
    ["Bandı ben takmıyorum; kolu birine saran başkası olabilir. Bu soruyu yönetime sorun.", "Hocanın yönlendirmesi stüdyoda sessizlik yarattı."]
  ));
  Q.push(q5("v5_kt5", "kaptan", "Genç oyunculara liderlik öğretmenin yolu nedir? Mentörlük sistemi var mı?",
    ["Mentörlük sistemi var: her genç deneyimli bir omuza bağlı. Sistem işliyor.", "Hocanın sistem tonu takdir edildi."],
    ["Liderlik yaşamdan öğrenilir; genç antrenmanda görev alır, maç içinde sorumluluk alır. Biz böyle çalışıyoruz.", "Gazeteci görev alması detayını kaydetti."],
    ["Doğal süreç; zorlamayla öğretilmez.", "Not edildi: „doğal süreç”."],
    ["Mentörlük diye bir sistem yok; genç kendi hatalarından öğreniyor. Bu pahalı bir okul.", "„Pahalı bir okul” cümlesi manşet adayı."],
    ["Mentörlük mi… Mentör adaylarını kadro dışına yazıyoruz zaten. Bu soru ironik geliyor, geçiyorum.", "Hocanın ironisi salonda sessizlik yarattı."]
  ));

  /* ---------- BİLET / TARAFTAR EKONOMİSİ ---------- */
  Q.push(q5("v5_bl1", "bilet", "Bilet fiyatları tartışması büyüyor. Kulübün açıklaması ne?",
    ["Bilet fiyatı katmanlı: aile, genç, öğrenci dilimleri var. Açıklama yönetimin işi; biz destekliyoruz.", "Hocanın katmanlı tablo tonu takdir edildi."],
    ["Fiyat tartışmasında taraftarın sesi dinlenmeli; biz öneri iletiyoruz. İletişim kanalı açık.", "Gazeteci öneri iletişimini kaydetti."],
    ["Bilet fiyatı yönetim konusu; saha tarafı konuşmaz.", "Kapalı yan not edildi."],
    ["Fiyatlar yüksek; tribün doluluğu düşüyor ve atmosfer zarar görüyor. Bu tablo düzeltilmeli.", "„Atmosfer zarar görüyor” cümlesi manşet oldu."],
    ["Bilet fiyatı mı… Fiyatı pahalılaştırıp tribünü boşaltan sistemi ben kurmadım. Soruyu yönetime sorun.", "Hocanın yönlendirmesi tartışma yarattı."]
  ));
  Q.push(q5("v5_bl2", "bilet", "Taraftar ekonomisi zayıfken kulüp nasıl ayakta kalıyor? Gelir tablosu ne diyor?",
    ["Gelir tablosu çeşitleniyor; mağaza, yayın, sponsor üçlüsü denge kuruyor. Ayakta kalmanın yolu bu.", "Hocanın denge vurgusu beğeni topladı."],
    ["Taraftar ekonomisi sevdamla ölçülür; katılım arttıkça tablo güçlenir. Biz sahada katkıyı veriyoruz.", "Gazeteci katılım vurgusunu kaydetti."],
    ["Tablo orta; yönetim tabloyu iyi izliyor.", "Not edildi: „tabloyu iyi izliyor”."],
    ["Taraftar ekonomisi zayıf; bilet dışı gelir yok denilebilir. Bu sürdürülemez.", "„Bilet dışı gelir yok” cümlesi manşet adayı."],
    ["Ayakta kalma mı… Kalan tek gelir mağazadaki atkı; giderek o da satılmıyor. Soruyu cevaplamayacağım.", "Hocanın ironisi koridorlarda geniş yer buldu."]
  ));
  Q.push(q5("v5_bl3", "bilet", "Kombine bilet kampanyası başarılı mı? Genç taraftara pencere açıldı mı?",
    ["Kombine kampanyası işe yaradı; genç dilimi ilk kez bu kadar doldu. Pencere açıldı.", "Hocanın pencere müjdesi takdir edildi."],
    ["Kombine satışları artan eğride; genç taraftarla bağ güçleniyor. Kampanya sürmeli.", "Gazeteci artan eğriyi kaydetti."],
    ["Kampanya normal seyrinde; rakam vermem.", "Not edildi: „normal seyrinde”."],
    ["Kombine satışları zayıf; gençler stadyuma gelmiyor. Nedenler listesi uzun.", "Karamsar tablo manşet adayı."],
    ["Kampanya mı… Kampanyanın bütçesini tribünde göremiyorum; ben reklam panolarında görüyorum. Bu tablo.", "Hocanın ironisi tartışma yarattı."]
  ));
  Q.push(q5("v5_bl4", "bilet", "Deplasman seyahatleri taraftar için çok pahalı. Kulüp desteği var mı?",
    ["Deplasman desteği plana alındı; otobüs organizasyonları kulüp eliyle kuruluyor. Destek var.", "Hocanın destek tonu beğeni topladı."],
    ["Deplasman taraftarı gurur kaynağımız; masraf payı düşürme konuşuluyor. Öneri masada.", "Gazeteci masraf payı detayını kaydetti."],
    ["Organizasyon kulübün işi; ben destekliyorum.", "Not edildi: „kulübün işi”."],
    ["Deplasman desteği yok denecek kadar az; taraftar cebinden ödüyor. Bu tablo düzelir.", "„Cebinden ödüyor” cümlesi manşet adayı."],
    ["Destek mi… Deplasmana giden taraftarın bilet kuyruğunda futbolcu gördüm; destek öyle görünmüyor. Bu kadar.", "Hocanın ironisi salonda sessizlik yarattı."]
  ));
  Q.push(q5("v5_bl5", "bilet", "Taraftarla bağın kopmaması için ne yapılıyor? İletişim planı var mı?",
    ["Bağ planla korunur: imza günleri, okul ziyaretleri, açık antrenman. Plan işliyor.", "Hocanın plan işliyor tonu takdir edildi."],
    ["Taraftarla bağ sahadan gelir; biz performansı üretip iletişimi destekliyoruz. İletişim kanalları açık.", "Gazeteci performans vurgusunu kaydetti."],
    ["Bağ zaten var; kopukluk iddialı.", "Not edildi: „kopukluk iddialı”."],
    ["Bağ kopmaya yüz tutmuş; sonuç gecikince mesafe artıyor. İletişim planı yetersiz.", "„Mesafe artıyor” cümlesi manşet oldu."],
    ["Bağ mı… Bağı ben kurduramam; kasa ve tarih kurdurur. Soruyu cevaplamayacağım.", "Hocanın ironisi tartışma yarattı."]
  ));

  /* ---------- YENİ SORU KALIPLARI (6 çerçeve) — seçilmiş konulara uygulanır ---------- */
  if (window.BASIN_SORULARI.__v5FramesApplied) return;
  window.BASIN_SORULARI.__v5FramesApplied = true;
  var FRAMES = [
    { p: "Söyleyin bakalım, ", id: "fk1" },
    { p: "Bir cümleyle cevap verin: ", id: "fk2" },
    { p: "Kulisde konuşulan şu: ", id: "fk3" },
    { p: "İzleyicimizin sorusu geldi — ", id: "fk4" },
    { p: "Geçen sezon sorsam şaka derdiniz. Şimdi soruyorum: ", id: "fk5" },
    { p: "Kısa ve net: ", id: "fk6" }
  ];
  var FRAME_TOPICS = ["derbi", "form", "baski", "transfer", "taktik", "rakip", "kisi", "hedef", "yonetim", "sakatlik", "kiralik", "sozlesme"];
  var basePick = {};
  all.forEach(function (q) {
    if (!q || /^v2_/.test(String(q.id || "")) || /^v5_/.test(String(q.id || ""))) return;
    if (!q.konu || FRAME_TOPICS.indexOf(q.konu) < 0) return;
    if (q.kategori && q.kategori !== "genel" && q.kategori !== "transfer" && q.kategori !== "izci") return;
    if (!q.cevaplar || q.cevaplar.length !== 5) return;
    basePick[q.id] = q;
  });
  var picks = Object.keys(basePick).sort().slice(0, 60);
  picks.forEach(function (qid) {
    var q = basePick[qid];
    FRAMES.forEach(function (f) {
      var soru = String(q.soru || "");
      if (!soru) return;
      var low = soru.charAt(0).toLocaleLowerCase("tr") + soru.slice(1);
      window.BASIN_SORULARI.sorular.push({
        id: "v5" + f.id + "_" + q.id,
        kategori: q.kategori || "genel",
        konu: q.konu || "genel",
        soru: f.p + low,
        kisi: Array.isArray(q.kisi) ? q.kisi.slice() : [],
        baglam: Array.isArray(q.baglam) ? q.baglam.slice() : [],
        takip: q.takip ? { ton: (q.takip.ton || []).slice(), konu: (q.takip.konu || []).slice() } : undefined,
        agirlik: 0.8,
        cevaplar: (q.cevaplar || []).map(function (x) { return { ton: x.ton, metin: x.metin, yanit: x.yanit }; })
      });
    });
  });

  /* ---------- KAYIT ---------- */
  window.BASIN_SORULARI.sorular = all.concat(Q);
  window.BASIN_SORULARI.ekSayi5 = Q.length;
  window.BASIN_SORULARI.surum = 5;
})();
