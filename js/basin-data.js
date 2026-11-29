/* BASIN SORU-CEVAP HAVUZU — OTOMATİK ÜRETİLMİŞ DOSYA, ELLE DÜZENLEMEYİN.
   Kaynak: veritabani/basin/basin-sorulari.json
   Yeniden üret: python3 scripts/build_basin_js.py
   (Oyun file:// ile de açılabilmesi için JSON fetch ile değil,
    bu JS sarmalı üzerinden yüklenir — içerik birebir aynıdır.) */
window.BASIN_SORULARI = {
  "surum": 1,
  "not": "BASIN SORU-CEVAP HAVUZU — yeni soru eklerken formatı koru: her soruda TAM 5 cevap (2 olumlu + 1 notr + 2 olumsuz). Yer tutucular: {KISI} = transfer edilen oyuncu/izci adı, {KULUP} = kulübümüz, {HOCA} = menajer adı. js/basin-data.js dosyasını scripts/build_basin_js.py ile yeniden üret (file:// uyumu için).",
  "kategoriler": [
    "transfer",
    "izci",
    "genel"
  ],
  "sorular": [
    {
      "id": "tr1",
      "kategori": "transfer",
      "soru": "Hocam, {KISI} transferi için kasa epey eridi. Bu yatırımın karşılığını vereceğine nasıl emin oluyorsunuz?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Rakamlara değil, oyuncunun ayaklarına baktık. {KISI} sahadaki her metreyi koşan, formsuz günde bile ter döken bir isim; bu para yıl sonunda en az iki katını karnemuza yazacak.",
          "yanit": "Hocanın kendinden emin tavrı mikrofonların önünde yankı buldu; basın tribününden alkış koptu."
        },
        {
          "ton": "olumlu",
          "metin": "Scout ekibimizin 14 aylık raporu masada duruyor: {KISI} ligimizin bu yaş bandındaki en verimli oyuncusu. Biz kağıt üzerinde değil, veriyle yatırım yaptık.",
          "yanit": "Veriyle konuşan bir teknik direktörün adresi belli: {KULUP}. Gazeteci not defterini kapatırken 'iyi iş' mırıldandı."
        },
        {
          "ton": "notr",
          "metin": "Transfer bazen tutar, bazen tutmaz. {KISI}'nin kariyerine baktığımızda doğru adım olduğunu düşünüyoruz; gerisini sahada göreceğiz.",
          "yanit": "Gazeteci başını iki yana salladı: 'Diplomatik bir cevap hocam, umarım sahada konuşur.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Doğrusunu isterseniz bütçeyi zorladık. Ama yönetim 'ya şimdi ya hiç' dedi; ben de sorumluluğu üstlendim. Yanılıyorsam hesabını veririm.",
          "yanit": "Salon soğudu; gazeteci kalemini kaldırdı: 'Hocam bunu manşete taşırsak başlıklar fena olmaz.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Açık konuşayım: benim ilk listemde {KISI} yoktu. Yönetimin dayattığı bir transfer; uyum sağlarsa seviniriz, sağlamazsa aramızda konuşuruz.",
          "yanit": "Soyunma odasına kapı açan bir cümleydi bu. Gazeteciler birbirine bakıştı; akşam bültenleri 'iç çatışma' ibaresiyle dolacak."
        }
      ]
    },
    {
      "id": "tr2",
      "kategori": "transfer",
      "soru": "{KISI} geldi ama taraftar 'yine bir yabancı mı' diye soruyor. Tribünle bu transferi nasıl anlatacaksınız?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Taraftarımız maçı izler, pasaportu değil. {KISI} ilk maçta tribünü ayağa kaldırırsa kimse uyruğunu sormaz; ona güveniyorum.",
          "yanit": "Gazeteci gülümsedi: 'Söz sizin, tribünün.' Kısa ve etkili bir cevaptı; sosyal medyada alıntılanacak türden."
        },
        {
          "ton": "olumlu",
          "metin": "{KISI} geldiği gün Türkçe 'Hoş geldin {KULUP}' diye yazdı. Bu kulübe gönül koyan herkes bizim adamımızdır; geri kalan detaydır.",
          "yanit": "Basın salonunda hafif bir kahkaha dalgası geçti. Gazeteci 'kulüp kültürüne vurgu güzel hocam' diye ekledi."
        },
        {
          "ton": "notr",
          "metin": "Taraftarın tereddüdünü anlıyorum. Cevabı antrenman sahasında verecek; izleyip karar verirler.",
          "yanit": "Gazeteci omuz silkti: 'Bekle-gör stratejisi. Yazarız ama manşet olmaz.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Taraftar kimin gelip kimin gitmediğini yönetim biliyor; biz teknik işimize bakıyoruz. Tribün mutlaka buzdolabındaki her şeyi bilmek zorunda değil.",
          "yanit": "Gazeteci kaşlarını kaldırdı: 'Tribünü buzdolabına benzetmek… Hocam, bu cümle forumlarda uzun süre dolaşır.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Ben taraftarın futbol bilgisine güvenmiyorum zaten. {KISI}'yi anlamak için profesyonel göz gerekir; tribün sonucu görünce susar.",
          "yanit": "Salonda tıkırtılar kesildi. 'Susar mı gerçekten?' diye sordu gazeteci; kalem şırıngaları çalışmaya başladı bile."
        }
      ]
    },
    {
      "id": "tr3",
      "kategori": "transfer",
      "soru": "{KISI} ile ilgili rakip kulüplerin de ciddi teklifleri vardı. Bu yarışı kazandınız; sırrınız nedir?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Sır diye bir şey yok; {KULUP}'ün projesi ve samimiyeti vardı. Oyuncuyla ilk görüşmede taktik planı tahtaya çizdim, gözlerinin parladığını gördüm. Gerisi geldi.",
          "yanit": "Gazeteci not aldığı kâğıdın üstüne bir yıldız çizdi: 'Tahta hikâyesi manşetlik hocam, teşekkürler.'"
        },
        {
          "ton": "olumlu",
          "metin": "Rakiplerimiz teklif mektubu yolladı, biz havalimanına uçak kaldırdık. Bu kulüp işini ciddi yapar; {KISI} de bunu görüp imzayı attı.",
          "yanit": "'Uçak mı? O da nereden çıktı!' diyen gazeteci kahkahayı bastıramadı. Ortam ısındı; toplantı lehimize döndü."
        },
        {
          "ton": "notr",
          "metin": "Görüşme süreçlerini açıklamam doğru olmaz. {KISI} artık bizim; geri kalanı geçmişte kaldı.",
          "yanit": "Gazeteci kalemini bıraktı: 'Kapalı kapılar hocam… Yine de tebrikler.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Kazandık kazanmasına da ödediğimiz ücret yüzümüzü kızartıyor. Rakipler 'napıyor bunlar' diye baktı; sezon sonuna kadar haklı çıkmak zorundayız.",
          "yanit": "Gazeteci hesap makinesini çıkardı gibi yaptı: 'Rakamları siz söylediniz hocam, biz yazacağız.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Doğrusu ben de nasıl kazandığımızı anlamadım. Menajeri arayan kulüp sayısı üçtü sanırım; galiba bir kaos anında bizim teklif kapıya öylece kaldı.",
          "yanit": "Salondan ince bir gülüş dalgası geçti. 'Kaosla transfer yapan kulübe başarılar' notu düşüldü deftere."
        }
      ]
    },
    {
      "id": "tr4",
      "kategori": "transfer",
      "soru": "Hocam, {KISI} ilk 11'de oynayacak mı yoksa rotasyonda mı tutacaksınız? Taraftar sabırsız.",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "{KISI} antrenmanlarda herkesin önünde koşuyor; ilk 11 kendi kendini seçer. Kim çalışırsa o oynar, şu an en çalışkanı o.",
          "yanit": "Gazeteci onayladığını başıyla belli etti: 'Merasimetsizlik yok, iş var. Cevap için teşekkürler hocam.'"
        },
        {
          "ton": "olumlu",
          "metin": "Onu bu kadroya alın diye almadık. {KISI} bize kupalar getirecek profilde bir oyuncu; ilk günden itibaren ilk 11'in parçası olacak.",
          "yanit": "'İlk günden ilk 11!' diye tekrarladı gazeteci. 'Taraftar bunu sever, kupon keseriz hemen.'"
        },
        {
          "ton": "notr",
          "metin": "Rakip, oyuncuların kondisyonu ve maçın önemi belirleyecek. {KISI} hazır olduğunda sahada olacak; tarih vermem.",
          "yanit": "Gazeteci not defterini kapattı: 'Klasik hocam. Ama makul.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Sabırsızlık etmeyin; {KISI}'yi ben almadım. Kime sorduğunuzu bilmiyorum ama oynayıp oynamayacağına ben karar veririm, tarife değil.",
          "yanit": "Gazeteci kafasını kaldırdı: 'Kime sorduğunuzu bilmiyorsanız biz kimden öğreneceğiz hocam?' Soğuk bir rüzgâr esti salonda."
        },
        {
          "ton": "olumsuz",
          "metin": "{KISI} şu an ilk 11'e bile giremez; rotasyon derken ben onu 3. hafta düşünüyorum. Acele etmeyin.",
          "yanit": "Sessizlik birkaç saniye sürdü. '3. hafta…' diye yankıladı gazeteci; ekran başındakiler hemen yazışmaya başladı."
        }
      ]
    },
    {
      "id": "tr5",
      "kategori": "transfer",
      "soru": "{KISI} sağlık kontrolünden geçti ama sakatlık geçmişi konuşuluyor. Risk aldığınız söyleniyor, ne dersiniz?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Geçmiş sakatlıklar dosyasında kapandı; sağlık kurulumuz 40 sayfalık rapor verdi. {KISI} bugün daha fit; rakip kulüplerin 'risk' konuşması pazarlık taktiğiydi.",
          "yanit": "Gazeteci raporu işaretleyerek onayladı: '40 sayfa diyorsanız durur yolu yok hocam, iyi olur bu.'"
        },
        {
          "ton": "olumlu",
          "metin": "Her transfer bir risk; sakatlık geçmişi olmayan 20 yaşındaki oyuncu da katlanır, sakatlanır. {KISI}'nin profesyonelliğine güveniyoruz, fizyo ekibimiz en iyisi.",
          "yanit": "'Her transfer risk' cümlesi gazetecinin hoşuna gitti: 'Felsefi ve yerinde. Paylaşım için teşekkürler.'"
        },
        {
          "ton": "notr",
          "metin": "Sağlık kontrolü kulübümüzün yetkisinde; rapor detaylarını açıklamamız mümkün değil. {KISI} kadromuza katıldı, gerisini izleyin.",
          "yanit": "Gazeteci alaycı bir tebessümle 'Gizli rapor, açık transfer…' dedi ve notlarını topladı."
        },
        {
          "ton": "olumsuz",
          "metin": "Evet, risk var; dizini bilmeyen yok. Ama piyasada temiz geçmişli oyuncuya verilecek para bize yok, bu seçenek en gerçekçisiydi.",
          "yanit": "'En gerçekçisiydi' cümlesi köşe yazılarına konu olacak hocam. Gazeteci acı bir gülümsemeyle not aldı."
        },
        {
          "ton": "olumsuz",
          "metin": "Sakatlık geçmişi konusunu ben takip etmiyorum; sağlık kontrolünü yapan doktorlar sorumluluk üstlendi. Bir şey olursa onları suçlarsınız.",
          "yanit": "'Doktorları suçlarsınız…' Gazeteci mırıldandı: 'Sorumluluğu paylaştırmak da bir yönetim sanatı hocam.'"
        }
      ]
    },
    {
      "id": "iz1",
      "kategori": "izci",
      "soru": "Hocam, {KULUP} yıllardır ilk kez yetenek avcısı istihdam ediyor. {KISI} bu göreve neden uygun görüldü?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "{KISI} 20 yıldır bu ligi köy okulundan stadyuma kadar gezen bir adam. Biz 'bilgisayar verisi' değil, 'sahadan gelen göz' istedik; en iyi göz de onun.",
          "yanit": "Gazeteci 'sahadan gelen göz…' diye not aldı. 'Atarı hoşuma gitti hocam, güzel anlatım.'"
        },
        {
          "ton": "olumlu",
          "metin": "Transfer komitemiz {KISI} ile iki saat konuştu; raporlarında hatır gönül işi olmadığını, yıldız verirken kariyer grafiğine baktığını gördük. Tam aradığımız profil.",
          "yanit": "'Profil' kelimesini vurgulayan gazeteci: 'Kulüp ilk kez bu kadar net konuşuyor; övgüye değer.'"
        },
        {
          "ton": "notr",
          "metin": "İzci istihdamı modern futbolun gereği. {KISI} referanslı bir isim; işine odaklanmasına izin verelim, sonuçlar konuşsun.",
          "yanit": "Gazeteci nötrce baş salladı: 'Sonuçları bekleyeceğiz o zaman hocam.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Açıkçası izci tutmak bana da garip geldi ama yönetim 'piyasayı okuyamıyoruz' dedi. {KISI}'nin maaşı bana pahalı geldi; umarım raporları parayı hak eder.",
          "yanit": "'Umarım parayı hak eder' ifadesi manşet adayı hocam. Gazeteci muzip bir gülüşle notunu tamamladı."
        },
        {
          "ton": "olumsuz",
          "metin": "{KISI}'yi ben de tanımıyorum; yönetim getirdi. İzcilik diye bir meslek grubunun işe yaradığını görmedim şu kadar yıl; vakit kaybı olabilir.",
          "yanit": "'Vakit kaybı olabilir…' Gazeteci kalemini kaldırdı: 'Bu cümleyi izciler meslek örgütü üzerinden size sorabilir hocam.'"
        }
      ]
    },
    {
      "id": "iz2",
      "kategori": "izci",
      "soru": "{KISI}'nin raporları artık transfer kararlarınızda söz sahibi olacak mı? Son söz kimde?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "{KISI}'nin raporu masaya gelir, ben de sahada gördüklerimi eklerim; ikisi uyuşursa imza çıkar. Uyuşmazsa benim gözüm kazanır — o da raporun kalitesini artıracaktır.",
          "yanit": "Gazeteci gülümsedi: 'Sağlıklı bir hiyerarşi hocam; rapor da göz de kazanır, kulüp kazanır.'"
        },
        {
          "ton": "olumlu",
          "metin": "Son söz her zaman veriye saygılı olanındır. {KISI} güçlü bir kayıt altyapısıyla geliyor; biz onun raporlarını çöpe atmaz, imza attırırız.",
          "yanit": "'Güçlü kayıt altyapısı' ifadesini beğenen gazeteci: 'İzcilik profesyonelleşiyor; güzel gelişim.'"
        },
        {
          "ton": "notr",
          "metin": "Transfer kararları komite işidir; {KISI}'nin raporu da bir girdi, benim görüşüm de. Sürecin detayını vermemiz doğru olmaz.",
          "yanit": "Gazeteci 'komite işi…' diye not etti ve tek kelime ekledi: 'Klasik.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Son söz tabii ki bende. Ama şunu söyleyeyim: izci raporlarını okumaya bile vaktim yok; bana telefonla 'alın bunu' diyorlar, ben bakıyorum.",
          "yanit": "'Raporları okumaya vaktim yok…' Gazeteci şaşkın bakışlarını saklamaya çalıştı: 'Peki kime bakıyorsunuz hocam?'"
        },
        {
          "ton": "olumsuz",
          "metin": "{KISI}'nin raporuna güvenmek benim tarzım değil; izciler oyuncuyu bir maçta görür, ben onu bir sezon izlerim. Rapor bana süs gibi geldi.",
          "yanit": "'Süs gibi…' Kelime seçimi gazetecinin ilgisini çekti: 'İzci kadromuza süs mü aldırdık hocam? Bunun hesabı sorulacak.'"
        }
      ]
    },
    {
      "id": "iz3",
      "kategori": "izci",
      "soru": "Hocam, izci tutmak para demek. {KULUP}'ün kasası bu masrafı kaldırır mı?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Bir yanlış transferin maliyeti {KISI}'nin on yıllık maaşından fazla. İzci masrafı değil, sigorta primi; en ucuz sigorta da doğru oyuncuyu bulmaktır.",
          "yanit": "'Sigorta primi' benzetmesi gazetecinin defterine altı çizilerek geçti: 'Ekonomi diliyle konuşan teknik direktör az bulunur.'"
        },
        {
          "ton": "olumlu",
          "metin": "Kasamız sağlam ve planlı; {KISI}'nin maaşı bütçenin küçük bir dilimi. Aksine genç oyuncu bulup satarak kasayı büyütecek adamı getirdik.",
          "yanit": "'Kasayı büyütecek adam' ifadesi pozitif karşılandı: 'Yatırım dilini seven bir basın var burada hocam.'"
        },
        {
          "ton": "notr",
          "metin": "Mali rakamları açıklamamız sözleşmemiz gereği mümkün değil. İzci kadrosu kurduk, masrafı plan içinde.",
          "yanit": "Gazeteci 'Plan içinde…' diye tekrarlayıp omuz silkti: 'Rakamları bugün öğrenemedik hocam.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Kaldırır mı bilmiyorum; yönetim 'buluruz' dedi. Ben transfer penceresinde elimi cebime sokup para çıkaramadığım günleri hatırlıyorum; izci maaşı o günlerde aklıma gelecek.",
          "yanit": "'Elimi cebime sokamadığım günler…' Gazeteci acı acı güldü: 'Bunu yazmak serbest mi hocam, çünkü yazacağım.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Kaldırmazsa keseriz; izci de gider. Bu kulüpte kimseye garanti yok, maaşına güvenen işini iyi yapsın.",
          "yanit": "Salon kısa bir sessizliğe gömüldü. 'Kimseye garanti yok…' Gazeteci baş parmağını kaldırıp alaycı onay verdi: 'Cesur bir tehdit hocam.'"
        }
      ]
    },
    {
      "id": "gn1",
      "kategori": "genel",
      "soru": "Hocam, {KULUP}'ün sezon hedefi nedir? Yönetim sizden neler bekliyor?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Hedef açık: şampiyonluk. Bu kadro ve bu tribün, kupa kaldıracak yapıda. {KULUP} her yıl 'katılalım' demek için değil, kazanalım diye sahayı paylaşır.",
          "yanit": "Gazeteci coşkuyla 'Şampiyonluk hedefi manşete gidiyor hocam!' dedi. Salon alkışladı."
        },
        {
          "ton": "olumlu",
          "metin": "Yönetimle oturup net konuştuk: Avrupa kupası bileti ve kupa finali. Ben de 'üstüne bir taş daha koyarız' dedim. {KULUP} iddialı olmak istiyor, biz de bunun için buradayız.",
          "yanit": "'Üstüne bir taş daha…' Gazeteci 'büyüyen hedefler hoşuma gitti' yorumunu yaptı ve notlarını kapattı."
        },
        {
          "ton": "notr",
          "metin": "Hedefimiz sezon içinde konuşulur; bugün ilk antrenman günü. {KULUP} her sezon olduğu gibi üst sıralar için mücadele edecek.",
          "yanit": "Gazeteci 'İlk gün, klasik cevap' diye düşündüğünü yüksek sesle söyledi ve gülüştüler."
        },
        {
          "ton": "olumsuz",
          "metin": "Hedef derken… Yönetim bana bir hedef sayısı vermedi; 'görürüz' dedi. Ben de alıştım, sezonu idare eder geçeriz.",
          "yanit": "'İdare eder geçeriz…' Gazeteci kafasını iki yana salladı: 'Taraftar bu cümleyi sevmez hocam, uyaralım.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Sezon hedefi mi? Ben ilk 11'i bile tam göremiyorum, kadronun yarısı daha imza atmadı. Hedef konuşmak için önce kadro gerek; yönetim acele etsin.",
          "yanit": "'Yarısı imza atmadı…' Gazeteci kalemle havada daire çizdi: 'Yönetimle mesafe var anlaşılan; yarın bu başlıkla görüşürüz.'"
        }
      ]
    },
    {
      "id": "gn2",
      "kategori": "genel",
      "soru": "Hocam, tribünlerde son haftalarda sesler yükseliyor. Taraftarın tepkisini nasıl okuyorsunuz?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Tepki değil, tutku. Tribün bağırdığı sürece {KULUP} yaşıyor; bize düşen bu enerjiyi sahaya yansıtmak. Maç günü tribünü bir kere dinleyin, anlarsınız.",
          "yanit": "'Tepki değil tutku…' Gazeteci tekrarladı: 'Alıntı için teşekkürler hocam, taraftar bunu bayrak yapar.'"
        },
        {
          "ton": "olumlu",
          "metin": "Taraftar haklı olduğu zaman haklıdır; biz de onlara hak verdiğimiz günlerde saha içinde cevap veriyoruz. İletişim kanalımız açık, kapitaları dinliyoruz.",
          "yanit": "'Kapitaları dinliyoruz' cümlesi pozitif karşılandı: 'Dinleyen teknik direktör tribüne söz hakkı tanımış olur, güzel.'"
        },
        {
          "ton": "notr",
          "metin": "Taraftarın her tutumunda bir mesaj var; okumaya çalışıyoruz. Sonuçlar düzeldiğinde bu sesler de değişir.",
          "yanit": "'Sonuçlar düzelince değişir…' Gazeteci başını salladı: 'Yaygın ama doğru bir tespit hocam.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Taraftar futbolu anlamaz ki tepki versin; tribün 90 dakika düşünmez, bağırır. Ben onların duygusallığına katlanmak zorunda değilim.",
          "yanit": "'Düşünmez, bağırır…' Gazeteci kalemle durdu: 'Hocam, bu cümle tribüne sızarsa kupalar ateşlenir. Sorumlusu sensiz.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Tepkileri umursamıyorum; sezon sonunda kim haklıysa görülür. Tribünle kavga etmek yerine sessiz kalıyorum; sessizliğim onları daha çok kızdırıyor zaten.",
          "yanit": "'Sessizliğim kızdırıyor…' Gazeteci şaşkınlıkla 'Bunu bilerek mi söylediniz hocam?' diye sordu; ortam buz kesti."
        }
      ]
    },
    {
      "id": "gn3",
      "kategori": "genel",
      "soru": "Hocam, soyunma odasından sesler sızdığını söylüyorlar. Kadro içi hava nasıl, bir kavgalı gırgırlı durum var mı?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Soyunma odası bizim mutfak; orada tencere kaynar ama yemek lezzetli olur. Kaptanlar grubu güçlü, gençler ağır sanatlardan; hava gayet sağlıklı.",
          "yanit": "'Mutfak benzetmesi' salonda gülümsemeye yol açtı: 'Lezzetli yemekler dileriz hocam, sofra bereketli olsun.'"
        },
        {
          "ton": "olumlu",
          "metin": "Rekabet var, kavga yok. Yerini korumak isteyen oyuncu antrenmanda patlar; bu da bize fayda. {KULUP}'ün soyunma odası çalışma odası gibi.",
          "yanit": "'Çalışma odası gibi' ifadesini onaylayan gazeteci: 'Rekabetçi ama sağlıklı; anladık hocam.'"
        },
        {
          "ton": "notr",
          "metin": "Soyunma odası içeriğini kamuoyuyla paylaşmayız; her kadroda tartışma olur, normaldir. Bize düşen sahada birleşmek.",
          "yanit": "'Her kadroda olur…' Gazeteci klasik cevap kaydını düşürdü: 'Not aldık hocam.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Sesler mi sızdı? Doğrudur; birkaç oyuncu ile sorunumuz var. İnsan yönetimi zor iş, herkesi mutlu edemezsin; mutsuz olanlar zaten belli.",
          "yanit": "'Mutsuz olanlar belli…' Gazeteci isim listesi ister gibi öne eğildi: 'Bellilerse söyleyin hocam, yazalım.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Kavgalı gırgırlı derken… Evet, bir oda arkadaşım var benden hoşlanmayan. Ama futbolda sevgi şart değil; performans şart.",
          "yanit": "Salon karıştı: 'Oda arkadaşı…' Gazeteci gülmeye çalışarak 'Bu da not edilmiştir hocam' dedi."
        }
      ]
    },
    {
      "id": "gn4",
      "kategori": "genel",
      "soru": "Hocam, sizce {KULUP}'ü bu ligde zirvede tutan şey nedir? Bir formülünüz var mı?",
      "cevaplar": [
        {
          "ton": "olumlu",
          "metin": "Formül yok, standart var: her antrenman bir final gibi, her maç bir kupa gibi. {KULUP}'ü ayakta tutan şey bu tekrar disiplini; kariyerimde hiç sürpriz yapıp şampiyon olan takım görmedim, hazırlıklı olanı gördüm.",
          "yanit": "'Her antrenman bir final…' Gazeteci alıntı işareti koyarak not etti: 'Kitap olur bu sözler hocam.'"
        },
        {
          "ton": "olumlu",
          "metin": "Kulübün omurgası: genç kanalı, sabırlı yönetim ve tribün. Biz bu üç ayağı birleştirirsek zirve tesadüf değil, sonuç olur. Formül değil, mühendislik.",
          "yanit": "'Formül değil, mühendislik…' Gazeteci beğeniyle mırıldandı: 'Başlık hazır hocam, teşekkürler.'"
        },
        {
          "ton": "notr",
          "metin": "Futbolda tek formül olmaz; iyi kadro, iyi plan ve biraz şans. {KULUP} bu üçlüyü yakalarsa zirvede olur.",
          "yanit": "'Biraz şans…' Gazeteci onayladı: 'Dürüstlük de güzeldir hocam.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Zirve derken… Bu ligde para konuşuyor; bizim kasamız rakiplerimizin transfer bütçesinin dörtte biri. Formül değil mucize gerekiyor bize.",
          "yanit": "'Mucize gerekiyor…' Gazeteci köşesine not düştü: 'Maliyet açıkçası çok konuşuldu hocam; buna siz de katıldınız.'"
        },
        {
          "ton": "olumsuz",
          "metin": "Sizce mi zirvedeyiz? Ben puan durumunda son kontrolü hiç yapmıyorum; hayal kırıklığı yaşamamak için. Formül arıyorsanız matematiği iyi olan birine sorun.",
          "yanit": "'Puan durumuna bakmıyorum…' Gazeteci gözlerini kısarak baktı: 'Teknik direktörden mi hocam bu kaçış?'"
        }
      ]
    }
  ]
};
