/* =========================================================
   OTORİTE MOTORU & SOYUNMA ODASI DİYALOG HAVUZU (434 DİYALOG)
   8 seviyeli otorite, gruplaşmalar, devre arası/maç sonu, mentorluk ve kişilik
   ========================================================= */
(function () {
  'use strict';
  window.OTORITE_DATA = {
    LEVELS: [
  {
    "level": 1,
    "min": 0,
    "max": 12,
    "name": "Çaylak Hoca",
    "desc": "Soyunma odasında sözün henüz ağırlık taşımıyor; gruplar seni sınıyor."
  },
  {
    "level": 2,
    "min": 13,
    "max": 24,
    "name": "Sözü Tartışılan",
    "desc": "Bazı oyuncular kararlarını sorguluyor; sert çıkışlar geri tepebilir."
  },
  {
    "level": 3,
    "min": 25,
    "max": 37,
    "name": "Kırılgan Otorite",
    "desc": "Kadro seni tanımaya başladı ama büyük kararlar gruplaşmaları tetikleyebilir."
  },
  {
    "level": 4,
    "min": 38,
    "max": 51,
    "name": "Dengeli Yönetici",
    "desc": "Gruplar arasında denge kurabiliyorsun; diplomasi ve netlik birlikte işliyor."
  },
  {
    "level": 5,
    "min": 52,
    "max": 65,
    "name": "Saygı Gören Lider",
    "desc": "Soyunma odası kararlarına kulak veriyor; kaptanlık ve sözleşmelerde ağırlığın var."
  },
  {
    "level": 6,
    "min": 66,
    "max": 79,
    "name": "Güçlü Otorite",
    "desc": "Zorlu kararlarda bile kadro arkanda duruyor; hizipler kolayca baş kaldıramaz."
  },
  {
    "level": 7,
    "min": 80,
    "max": 91,
    "name": "Soyunma Odası Hakimi",
    "desc": "Tüm gruplar üzerinde yüksek saygınlık; krizleri tek konuşmayla söndürebilirsin."
  },
  {
    "level": 8,
    "min": 92,
    "max": 100,
    "name": "Mutlak Efsane",
    "desc": "Kulüp içinde tartışmasız otorite; her kararın soyunma odasında kanun gibi karşılanır."
  }
],
    DIALOGUES: [
  {
    "id": "OT_GRUPLASMA_001",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p}, antrenman sonrası soyunma odasında {g1} ile {g2} arasında masa düzeni yüzünden soğuk rüzgarlar estiğini söylüyor: \"Hocam, iki grup artık aynı masada bile oturmuyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_002",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, {g1} adına kapını çaldı: \"İdmanlarda pas tercihleri bile gruba göre yapılıyor. {g2} tarafı kendi arasında top çeviriyor, bunu çözmezsek sahaya yansır.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_003",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Yıldız Çekirdek",
    "soru": "{p} gergin bir ifadeyle konuşuyor: \"{g2} oyuncuları WhatsApp grubunu ikiye bölmüş durumda. {g1} olarak bu bölünmeden rahatsızız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_004",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yabancı Ekip",
    "g2": "Yerli Çekirdek",
    "soru": "{p}, maç öncesi ısınmada yaşanan tartışmayı aktarıyor: \"{g1} ile {g2} birbirine pas vermekten kaçınıyor gibi görünüyor. Soyunma odasında bir liderlik boşluğu hissediliyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_005",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Genç ve Açlar",
    "g2": "Kıdemli Liderler",
    "soru": "{p}, yemekhanede yükselen seslerin ardından yanına geldi: \"Hocam, {g2} grubu bizim tempomuzu küçümsüyor. {g1} buna daha fazla sessiz kalmayacak.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_006",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Rotasyon Ekibi",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, taktik analiz toplantısı sonrası seni kenara çekti: \"Toplantıda kimse sesini çıkarmadı ama {g1} ve {g2} koridorda birbirini suçladı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_007",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p} açık sözlü davranıyor: \"Seviyeniz {lv}/8 olsa da soyunma odasındaki şu {g1}-{g2} gerilimini görmezden gelirseniz kontrolü kaybederiz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_008",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, deplasman otobüsündeki oturma düzeninin bile krize dönüştüğünü anlatıyor: \"Ön ve arka koltuklar resmen iki ayrı kulüp gibi davranıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_009",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, fiziksel çalışma sırasında iki grubun birbirine sert girdiğini söyledi: \"İkili mücadeleler kavgaya dönmek üzereydi, araya zor girdik.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_010",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yabancı Ekip",
    "g2": "Yerli Çekirdek",
    "soru": "{p}, medya sızıntılarından şikayetçi: \"Soyunma odasındaki konuşmalar dışarı sızıyorsa bunun sorumlusu {g2} kanadıdır, herkes birbirinden şüpheleniyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_011",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Genç ve Açlar",
    "g2": "Kıdemli Liderler",
    "soru": "{p}, takım içi dayanışmanın zayıfladığını vurguluyor: \"Gol sevincinde bile yarımız koşuyor, yarımız yerinde bekliyor. Bu gruplaşma bizi bitirir.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_012",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Rotasyon Ekibi",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, prim dağılımı söylentilerinin ortalığı karıştırdığını söylüyor: \"{g1} grubu, {g2} oyuncularının ayrıcalık gördüğüne inanıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_013",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p}, soyunma odası müziği ve disiplin kuralları üzerinden çıkan tartışmayı iletti: \"Küçük şeyler bahane ediliyor ama asıl mesele {g1} ile {g2} arasındaki güç savaşı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_014",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, genç oyuncuların tecrübelilere saygı göstermediğini savunuyor: \"Eskiden büyükler konuşunca dinlenirdi, şimdi her kafadan bir ses çıkıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_015",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, tam tersini söylüyor: \"Kıdemliler her hatada gençlerin üzerine yürüyor. Böyle giderse kimse sahada risk almak istemeyecek.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_016",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yabancı Ekip",
    "g2": "Yerli Çekirdek",
    "soru": "{p}, antrenman sonrası ekstra şut çalışmasında yaşanan dışlamayı anlattı: \"Biz kaleye geçince {g1} sahayı terk etti.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_017",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Genç ve Açlar",
    "g2": "Kıdemli Liderler",
    "soru": "{p}, kaptanlık çevresindeki küçük bir klikten yakınıyor: \"Bazı isimler kendini teknik heyetin üstünde görüyor, kadroya karışır oldular.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_018",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Rotasyon Ekibi",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, kulüp tesislerindeki atmosferin ağırlaştığını belirtiyor: \"Sabah tesise gelirken kimse kimseye günaydın demiyor artık.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_019",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p}, maç sonu soyunma odasında yaşanan sessizliği yorumluyor: \"Mağlubiyetten çok kimin kiminle konuştuğu konuşuluyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_020",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, devre arasında yapılan sert uyarıların yalnızca bir gruba yöneltildiğini düşünüyor: \"Hata herkesindi ama fatura hep {g2} tarafına kesiliyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_021",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, ortak takım yemeği fikrine bile tepki geldiğini söyledi: \"{g1} başka mekâna gitmek istedi, {g2} katılmayacağını bildirdi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_022",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yabancı Ekip",
    "g2": "Yerli Çekirdek",
    "soru": "{p}, soyunma odasında iki ayrı liderlik odağı oluştuğunu anlatıyor: \"Bir yanda {g1}, diğer yanda {g2}... İki baş bir kazanda kaynamaz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_023",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Genç ve Açlar",
    "g2": "Kıdemli Liderler",
    "soru": "{p}, taktik tahtasındaki görev paylaşımının hizip yarattığını söylüyor: \"Bazıları sürekli savunma yükünü çekiyor, yıldızlar ise elini taşın altına koymuyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_024",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Rotasyon Ekibi",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, sakatlıktan dönen oyuncuların gruba göre farklı karşılandığını belirtti: \"Bazılarına alkış, bazılarına soğuk bakış var.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_025",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p}, tesis içindeki dedikoduların arttığını söylüyor: \"Kimin gideceği, kimin kalacağı konuşuluyor ve herkes kendi grubunu kolluyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_026",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, kondisyon testleri sonrası kıskançlık çıktığını aktardı: \"İyi çıkanlar övüldü ama {g2} bunu gösteriş olarak gördü.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_027",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, maç günü soyunma odasında müzik ve odaklanma konusunda restleşildiğini söyledi: \"Kimi sessizlik istiyor, kimi gürültü; ortası bulunamıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_028",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yabancı Ekip",
    "g2": "Yerli Çekirdek",
    "soru": "{p}, saha içi uyarılarda el kol hareketlerinin arttığını vurguluyor: \"Hata yapan arkadaşına destek olmak yerine elini kolunu sallayanlar çoğaldı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_029",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Genç ve Açlar",
    "g2": "Kıdemli Liderler",
    "soru": "{p}, sosyal medya paylaşımlarının takımı böldüğünü düşünüyor: \"Galibiyet sonrası bile herkes sadece kendi yakın arkadaşlarını etiketliyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_030",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Rotasyon Ekibi",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, yeni gelen oyuncuların henüz hiçbir gruba alınmadığını söyledi: \"Yeni transferler arada kaldı, iki taraf da kendine çekmeye çalışıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_031",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p}, devre arası kampında oda arkadaşlıklarının bile hizip yarattığını aktardı: \"Kimse konfor alanından çıkmıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_032",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, taraftar önündeki selamlamada bile kopukluk olduğunu söylüyor: \"Tribüne yürürken yarısı orta sahada kaldı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_033",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, antrenör ekibine yakın duran oyuncuların 'ispiyoncu' diye yaftalandığını anlattı: \"Güven ortamı zedeleniyor hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_034",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yabancı Ekip",
    "g2": "Yerli Çekirdek",
    "soru": "{p}, takımda eski-yeni ayrımının keskinleştiğini söylüyor: \"Yeni gelenler maaşlarıyla, eskiler geçmişleriyle övünüyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_035",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Genç ve Açlar",
    "g2": "Kıdemli Liderler",
    "soru": "{p}, maç öncesi motivasyon konuşmasının ciddiye alınmadığını fısıldadı: \"Arka tarafta fısıltılar kesilmiyor, otoritenizi göstermeniz şart.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_036",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Rotasyon Ekibi",
    "g2": "Yıldız Çekirdek",
    "soru": "{p}, soyunma odası kurallarının herkese eşit uygulanmadığını savunuyor: \"Büyük isimler geç kalınca ses çıkmıyor, gençler geç kalınca ceza kesiliyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_037",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Kıdemli Liderler",
    "g2": "Genç ve Açlar",
    "soru": "{p}, haftalık izin günlerinin dağılımı konusunda iki grubun tartıştığını aktardı: \"Herkes kendi programını dayatmaya çalışıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_GRUPLASMA_038",
    "cat": "gruplasma",
    "catLabel": "Soyunma Odası Gruplaşması",
    "g1": "Yıldız Çekirdek",
    "g2": "Rotasyon Ekibi",
    "soru": "{p}, takım içi rekabetin düşmanlığa dönüştüğünü söylüyor: \"Aynı mevkideki iki oyuncu artık birbirinin yüzüne bile bakmıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu soyunma odasında tek bir grup var: o da bu arma. Kim hizip çıkarırsa kadro dışı kalır, nokta."
      },
      {
        "ton": "diplomatik",
        "metin": "İki tarafı da aynı masaya oturtacağım. Herkesin derdini dinleyip ortak bir zemin kuracağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Farklılıklar normal ama birbirimize ihtiyacımız var. Sahada birbiriniz için koşmanızı istiyorum."
      },
      {
        "ton": "taviz",
        "metin": "Şimdilik herkes kendi çalışma grubunda kalsın, yeter ki maç günü sahada sorun çıkmasın."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_039",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanlık pazubandıyla ilgili açıkça konuşuyor: \"Hocam, sahada takımı toparlayacak ağırlık bende var ama kararınız soyunma odasında tartışılıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_040",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, son kaptanlık tercihine tepkili: \"{g1} grubu bu bandın kulübün emeğini taşıyan birine verilmesini bekliyordu.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_041",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, 2. kaptanlık atamasını sorguluyor: \"Saha içinde en çok konuşan benim, neden geri planda kaldığımı anlamak istiyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_042",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptan değişiminin ardından soyunma odasında kırgınlık olduğunu aktarıyor: \"Bandı kaybeden isim sessiz ama etrafındaki grup hiç memnun değil.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_043",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanın hakemle iletişimde yetersiz kaldığını savunuyor: \"Maçın kritik anında hakeme ağırlık koyamıyoruz, başka bir lider profili lazım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_044",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptan seçiminin tamamen teknik karar olmadığını hatırlatıyor: \"Soyunma odasının rızası olmadan verilen bant sahada ağır gelir.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_045",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, genç yaşta kaptanlık verilmesine itiraz ediyor: \"Kıdemliler varken bu sorumluluğun erken verildiğini düşünen çok kişi var.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_046",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, tam tersine değişim istiyor: \"Artık yeni bir yüz, yeni bir enerji gerek. Eski alışkanlıklarla bu takım ileri gitmiyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_047",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanın antrenmanlarda yeterince örnek olmadığını söylüyor: \"Bant takan adam herkesten önce tesise gelmeli.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_048",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, soyunma odasında kaptanın sözünün dinlenmediğini belirtti: \"Otoriteniz Lv {lv}/8 seviyesindeyken kaptanın da arkası sağlam durmalı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_049",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, yeni transferin hemen kaptanlık çevresine sokulmasına bozulmuş: \"Bu kulübün formasını yıllardır giyenler varken bu acele niye?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_050",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kriz anlarında kaptanın ortadan kaybolduğunu iddia ediyor: \"Skor geriye düşünce kimseyi toparlamıyor, sadece kendi oyununa bakıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_051",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanlık için iki grup arasında gizli kulis yapıldığını duyurdu: \"{g1} kendi adayını, {g2} kendi adayını öne sürüyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_052",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, pazu bandını hak ettiğini düşünüyor: \"Performansım ortada, liderliğim ortada; sıramın geldiğine inanıyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_053",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanlık seçiminin kendi maaş/sözleşme statüsünü de etkilediğini söylüyor: \"Liderlik rolü veriliyorsa karşılığı da net olmalı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_054",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanın taraftarla kurduğu bağın zayıf olduğunu savunuyor: \"Tribünlerle köprü kuracak bir kaptana ihtiyacımız var.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_055",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, maç öncesi seremonide ve saha içinde kaptanın otoritesini artırmanız gerektiğini söylüyor: \"Hakemle sadece kaptan konuşmalı ama takım bunu uygulamıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_056",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanın takım arkadaşlarını koruyamadığını anlatıyor: \"Sert faullerde bile tepki koymuyor, takım sahipsiz kalıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_057",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, 2. kaptanın asıl kaptandan daha fazla söz sahibi olmasından rahatsız: \"Soyunma odasında iki farklı kaptan sesi çıkıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_058",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanlık değişimi yapılacaksa bunun tüm kadro önünde açıklanmasını istiyor: \"Gizli kapaklı kararlar dedikodu üretiyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_059",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, yabancı oyuncularla yerli oyuncular arasında tercümanlık ve köprü görevi görecek bir kaptan öneriyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_060",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanın basın önündeki açıklamalarını eleştiriyor: \"Dışarıya verilen mesajlar takımı zayıf gösteriyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_061",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, pazu bandı elinden alınan oyuncunun antrenman temposunun düştüğünü haber verdi: \"Onuru kırıldı, toparlamak size düşüyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_062",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanlık seçiminin puan durumuna göre baskı yarattığını söylüyor: \"Bant kolundayken hata yapınca iki kat yük biniyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_063",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, takımın yaş ortalamasına göre daha olgun bir liderlik yapısı talep ediyor: \"Saha içinde soğukkanlı kalacak birine ihtiyacımız var.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_064",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanın antrenman maçlarında bile aşırı agresif davranıp ortamı gerdiğini iletti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_065",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptan adayının sözleşme durumunun belirsiz olmasını eleştiriyor: \"Seneye kalacağı belli olmayan biri takıma nasıl liderlik etsin?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_066",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, soyunma odasındaki en sessiz oyuncuların bile bu kaptanlık meselesinde taraf seçtiğini söylüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_067",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanlık rotasyonunun kafa karıştırdığını savunuyor: \"Her hafta başka bir kola bant takılması ciddiyeti bozuyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_068",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaleci veya savunma hattından bir kaptanın oyunu daha iyi yönlendireceğini öne sürüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_069",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, hücum hattından bir kaptanın takıma cesaret vereceğini söylüyor: \"Önde basan takımın lideri de önde olmalı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_070",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanın kulüp yönetiminden gelen talepleri takıma yanlış aktardığından yakınıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_071",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, pazu bandı için yapılan oylama veya tercih sürecinin şeffaf olmadığını iddia ediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_072",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaptanlığa getirilen oyuncunun kendi grubunu kayırdığını öne sürüyor: \"{g1} dışındakiler yok sayılıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_073",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, son maçtaki penaltı/duran top tartışmasında kaptanın otorite kuramadığını hatırlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_074",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, eğer kaptanlıkta arkasında durursanız soyunma odasındaki tüm direnci kırabileceğini söylüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_075",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Kaptanlık",
    "g2": "Otorite",
    "soru": "{p}, kaptanlık görevinin sadece sembolik kalmaması için saha içi yetki istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_KAPTANLIK_076",
    "cat": "kaptanlik",
    "catLabel": "Kaptanlık & Liderlik Krizi",
    "g1": "Pazu Bandı",
    "g2": "Soyunma Odası",
    "soru": "{p}, mevcut kaptanın performans düşüklüğü nedeniyle bandı devretmesi gerektiğini savunuyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Pazu bandını kimin takacağına ben karar veririm. Soyunma odası bu karara saygı duymak zorunda."
      },
      {
        "ton": "diplomatik",
        "metin": "Kararımın arkasındaki sportif ve saha içi nedenleri tüm takımla açıkça paylaşacağım."
      },
      {
        "ton": "destekleyici",
        "metin": "Bant tek bir kolda olabilir ama bu takımda senin liderliğine ve sesine her zaman ihtiyacım var."
      },
      {
        "ton": "taviz",
        "metin": "Haklı olabilirsin; önümüzdeki haftalarda kaptanlık sorumluluğunu paylaşacağımız bir yapı kurabiliriz."
      }
    ]
  },
  {
    "id": "OT_SERBEST_077",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, serbest bırakma kararının ardından kapına dayandı: \"Hocam, bir oyuncuyu bu şekilde kapının önüne koyarsanız yarın sıranın kime geleceğini herkes düşünür.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_078",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, {g1} grubu adına tepkisini gizlemiyor: \"Arkadaşımızı kulüpten gönderme biçiminiz soyunma odasında soğuk duş etkisi yarattı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_079",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, gönderilmek istenen oyuncunun hala takıma verecek çok şeyi olduğunu savunuyor: \"Bize sormadan, vedalaşmaya bile fırsat vermeden bu karar nasıl alınır?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_080",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, tazminat ödenerek yapılan fesihlere öfkeli: \"Kulübün parası fesihlere gidiyor, sonra bizden fedakarlık bekleniyor!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_081",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, serbest bırakma sürecinde otoriteni sınıyor: \"Seviyeniz Lv {lv}/8 olabilir ama bu gruptaki bir ismi kolayca silemezsiniz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_082",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, ayrılık kararının antrenman moralini yerle bir ettiğini söyledi: \"Bugün kimse topa ayağını uzatmak istemedi, herkes tedirgin.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_083",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, serbest bırakılan oyuncunun menajerinin ve arkadaşlarının tepkili olduğunu aktardı: \"En azından sezon sonuna kadar beklenemez miydi?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_084",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, kadrodaki daralmadan endişe duyuyor: \"Bu kadar yoğun fikstürde adam gönderirsek sakatlıkta kimi oynatacağız?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_085",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, gönderilen oyuncunun soyunma odasının neşe kaynağı olduğunu hatırlattı: \"Takım kimyası sadece istatistikten ibaret değil hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_086",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, ayrılık kararının altında sportif değil kişisel bir sebep arıyor: \"Performansı kötü değildi, demek ki mesele başka.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_087",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, serbest bırakma yerine kiralık formülünün denenmemesine tepkili: \"En azından oynayarak değerini korurdu.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_088",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, kendisinin de aynı akıbeti yaşayacağından korkuyor: \"Bana da kapıyı gösterecekseniz şimdiden açık konuşun.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_089",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, {g1} ile birlikte hareket edeceğini söylüyor: \"Biz burada bir aileyiz diyorduk, aileden biri böyle gönderilmez.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_090",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, ayrılan oyuncunun tecrübesine hala ihtiyaç olduğunu vurguluyor: \"Soyunma odasında gençlere yol gösteren en önemli isimlerden biriydi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_091",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, fesih görüşmesinin soğuk ve mesafeli geçtiğini duymuş: \"İnsan gibi teşekkür edilmesini beklerdik.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_092",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, yerine kimsenin alınmayacak olmasını eleştiriyor: \"Gidenin boşluğu dolmazsa ligde hedefi nasıl tutturacağız?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_093",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, ayrılık kararının taraftar önünde yanlış anlaşılacağını söylüyor: \"Basın bunu kadro içi kriz diye yazacak.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_094",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, serbest bırakılacak oyuncunun antrenmanda veda konuşması yapmak istediğini, buna izin verilip verilmeyeceğini sordu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_095",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kalan oyuncular arasında 'sıradaki kim?' paniği başladığını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_096",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, kararın geri alınmasını istiyor: \"Hata yaptığınızı kabul edip onu tekrar kadroya alırsanız herkesin gözünde büyürsünüz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_097",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, yüksek maaşlı oyuncular dururken düşük maliyetli birinin gönderilmesini adaletsiz buluyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_098",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, ayrılık kararının maç öncesi açıklanmasının zamanlamasını sertçe eleştirdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_099",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, giden oyuncunun borç/prim alacakları konusunda kulübün net durmasını talep ediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_100",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, bu fesih yüzünden kendi pozisyonundaki rekabetin anlamsızlaştığını düşünüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_101",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, kararın kulüp başkanından mı yoksa doğrudan senden mi çıktığını sorguluyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_102",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, arkadaşının gidişini kabullenmekte zorlanıyor: \"Onunla sahada gözü kapalı anlaşıyorduk.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_103",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, ayrılık sonrası soyunma odasındaki dolabın hemen boşaltılmasına içerlemiş.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_104",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, kadro mühendisliğinin tutarsız olduğunu savunuyor: \"İki hafta önce planlarda var diyordunuz, şimdi serbest bırakılıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_105",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, genç bir oyuncunun bu şekilde gönderilmesinin altyapıdaki tüm çocukların umudunu kırdığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_106",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, yabancı bir oyuncunun yalnız bırakılıp fesih masasına oturtulmasını eleştiriyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_107",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, fesih sürecinde kaptanın bile fikrinin alınmamasına şaşırdığını ifade etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_108",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, bu kararın ardından bazı oyuncuların menajerlerine 'kulüp ara' talimatı verdiğini fısıldadı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_109",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, takım içi huzur için bu ayrılığın şart olduğunu düşünenlerle karşı çıkanlar arasında kavga çıktığını anlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_110",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, serbest bırakma kararının ligdeki rakiplere hediye vermek olduğunu savunuyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_111",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, veda yemeği düzenlenmezse soyunma odasının bu olayı unutmayacağını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_112",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, fesih bedelinin bütçeyi sarsıp yeni transferleri engelleyeceğinden kaygılı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_113",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Kadro Kararı",
    "g2": "Soyunma Odası",
    "soru": "{p}, son söz olarak şunu ekledi: \"Karar sizin ama bu takımın hafızası güçlüdür hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SERBEST_114",
    "cat": "serbest",
    "catLabel": "Serbest Bırakma & Ayrılık Direnci",
    "g1": "Ayrılık",
    "g2": "Grup Tepkisi",
    "soru": "{p}, kararın arkasında duracaksan bunu tüm takıma net bir gerekçeyle anlatmanı istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kadro planlamasını kulübün geleceği için ben yapıyorum. Duygusal kararlarla takım yönetilmez."
      },
      {
        "ton": "diplomatik",
        "metin": "Zor bir karardı ama sportif ve mali denge için gerekliydi. Takıma vedayı yakışır şekilde yapacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Arkadaşınıza olan bağlılığınızı anlıyorum ve saygı duyuyorum. Kalanlar olarak daha sıkı kenetlenmeliyiz."
      },
      {
        "ton": "taviz",
        "metin": "Tepkinizi not aldım. Bundan sonraki kadro kararlarında takımın nabzını daha yakından tutacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_115",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, sözleşme masasına oturmadan önce tavrını net koyuyor: \"Hocam, bu takımda benden az katkı verip benden fazla kazananlar varken eski rakamlara imza atmam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_116",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, otorite seviyeni (Lv {lv}/8) tartarak konuşuyor: \"Beni ikna etmek için sadece kulüp vizyonundan bahsetmek yetmez, sahadaki değerimi kontrata yazmalısınız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_117",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, {g1} içindeki maaş adaletsizliğini gündeme getirdi: \"Yeni gelenlere yüksek kontrat veriliyor, bizden ise hep sabır isteniyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_118",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, sözleşme süresinin kısalığından rahatsız: \"Kulüp bana güvenmiyorsa neden 1 yıllık teklif masaya konuyor?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_119",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, zam talebinin görmezden gelinmesine sert tepki gösterdi: \"Aylardır bekliyorum, artık net bir cevap istiyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_120",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, menajerinin başka kulüplerden çok daha yüksek teklifler aldığını masaya sürdü: \"Burada kalmak istiyorum ama şartlar eşit değil.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_121",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, sözleşmesine serbest kalma maddesi eklenmesinde ısrarcı: \"Kariyer planım için çıkış kapısı açık olmalı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_122",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, ilk 11 garantisi olmadan yeni kontrat imzalamaya yanaşmıyor: \"Yedek kulübesinde oturacağım bir sözleşmeye imza atmam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_123",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, gol/asist primlerinin düşük tutulduğunu savunuyor: \"Skora katkı verdiğimde bunun karşılığını görmek hakkım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_124",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, soyunma odasında diğer oyuncuların kontrat yenilemelerinin huzursuzluk yarattığını söyledi: \"Kime ne verildiği gizli kalmıyor artık.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_125",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, kaptanlık veya liderlik statüsünün maaşına da yansımasını bekliyor: \"Sorumluluk alıyorsam bedelini de almalıyım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_126",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, yaşından dolayı kendisine düşük teklif yapılmasını saygısızlık olarak görüyor: \"Yaşım değil, sahada verdiğim mücadele konuşulmalı.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_127",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, genç olmasına rağmen A takım standardında kontrat istiyor: \"Artık altyapı maaşıyla oynayamam, ben bu takımın parçasıyım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_128",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, sözleşme görüşmesinin sürekli ertelenmesinden bunalmış: \"Sezon sonu bedavaya gitmemi mi bekliyorsunuz?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_129",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, imza parası talebinden geri adım atmıyor: \"Başka kulübe gitsem zaten imza parası alacağım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_130",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, kulübün bütçe kısıtlamalarını bahane olarak görüyor: \"Transferde para var da kendi oyuncunuza gelince mi kasa boşalıyor?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_131",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, {g1} grubunun sözleşme görüşmelerinde toplu beklenti içine girdiğini aktardı: \"Birimizin aldığı zam diğerlerine emsal oluyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_132",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, sakatlıktan yeni dönmüş olmasına rağmen eski maaşından aşağı inmiyor: \"Değerim bir sakatlıkla düşmez.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_133",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, yabancı/yerli kur farkı veya vergi yükünü gerekçe göstererek iyileştirme istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_134",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, sözleşme uzatma görüşmesinde senin otoriteni sorguladı: \"Bu kararı gerçekten siz mi veriyorsunuz yoksa yönetim ne derse o mu oluyor?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_135",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, sezon içi performansının lig ortalamasının üstünde olduğunu rakamlarla savunuyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_136",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, teklif edilen 4 yıllık sözleşmeyi fazla uzun buluyor: \"Kariyerimi bu kadar uzun süre bağlamak istemiyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_137",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, sözleşmede küme düşme veya Avrupa kupası maddesi konusunda pürüz çıkarıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_138",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, masadan kalkmakla tehdit ediyor: \"Bu şartlarda görüşmeye devam etmenin anlamı yok.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_139",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, geçmişte verilen sözlü vaatlerin tutulmadığını hatırlattı: \"Geçen dönem de seneye bakarız demiştiniz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_140",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, taraftarın sevgilisi olduğunu vurgulayarak özel statü talep ediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_141",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, aynı mevkideki rakibinin maaşını örnek göstererek eşitlik istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_142",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, kiralıktan döndükten sonra statüsünün netleşmesini bekliyor: \"Beni gerçekten istiyor musunuz yoksa vitrin mi yapıyorsunuz?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_143",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, antrenman performansıyla kontratı hak ettiğini düşünüyor: \"Bir kez bile idman aksatmadım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_144",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, sözleşme yenilemezse devre arasında ön protokol imzalayabileceğini ima etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_145",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, kulübe sadık kalmak istediğini ama ailesi ve geleceği için güvence aradığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_146",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, menajerlik komisyonu ve ek maddeler yüzünden görüşmeyi kilitledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_147",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, maç başı ücret oranının artırılmasını sabit maaştan daha önemli görüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_148",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, oynama süresi garantisi yerine adil forma rekabeti sözü istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_149",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, sözleşme görüşmesinin basına sızmasından dolayı gergin: \"Beni taraftarın önüne atmayın.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_150",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, yüksek maaşlı yıldızların yanında ezilmek istemediğini söylüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_151",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Sözleşme Masası",
    "g2": "Maaş Dengesi",
    "soru": "{p}, eğer bu masada anlaşamazsak sezonun geri kalanında motivasyonunu korumakta zorlanacağını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SOZLESME_152",
    "cat": "sozlesme",
    "catLabel": "Sözleşme & Maaş Gerginliği",
    "g1": "Yeni Kontrat",
    "g2": "Kadro Adaleti",
    "soru": "{p}, kulübün uzun vadeli projesine inanmak için somut bir adım bekliyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kulübün maaş tavanını kimse için bozmam. Şartlarımız net; kabul ediyorsan masadayız, yoksa yoluna bak."
      },
      {
        "ton": "diplomatik",
        "metin": "Katkının farkındayım. Kulüp bütçesini sarsmadan orta yolu bulacağımız adil bir teklif hazırlayalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Seni bu takımın önemli bir parçası olarak görüyorum. Masada seni memnun edecek bir çözüm arayacağım."
      },
      {
        "ton": "taviz",
        "metin": "Haklısın, talebini yönetime iletip bütçeyi zorlayarak rakamı yukarı çekmeye çalışacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_153",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, antrenman sonrası yanına geldi: \"Hocam, haftalardır kulübede bekliyorum. İdmanlarda herkesten çok çalışıyorum ama formayı göremiyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_154",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, son maçta 85. dakikada oyuna girmesine bozulmuş: \"Beni zaman geçirmek için sahaya sürecekseniz hiç sokmayın daha iyi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_155",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, kendi mevkisinde oynayan rakibinin formsuz olduğunu savunuyor: \"Hata yapan yine ilk 11'de başlıyor, ben neden şans bulamıyorum?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_156",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, milli takım hedefi yüzünden süre istediğini söyledi: \"Oynamazsam milli davet alamayacağım, devre arası ayrılmam gerekir.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_157",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, {g1} grubunun rotasyondan memnun olmadığını aktardı: \"Hep aynı 11 kişi oynuyor, geri kalanımız antrenman mankeni gibi hissediyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_158",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, taktik dizilişin kendisini dışarıda bıraktığından şikayetçi: \"Bu sistemde benim yerim yoksa neden kadroda tutuluyorum?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_159",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, genç yaşına rağmen hazır olduğunu kanıtlamak istiyor: \"Kupa maçlarında değil, gerçek lig maçlarında süre istiyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_160",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, yorgun oyuncuların bile kendisinden önde tutulmasına anlam veremiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_161",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, maç kadrosuna hiç alınmadığı haftalarda motivasyonunu kaybettiğini itiraf etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_162",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, farklı bir mevkide oynatılmaktan rahatsız: \"Asıl mevkime koyarsanız gerçek kalitemi görürsünüz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_163",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, sonradan oyuna girip gol/asist yapmasına rağmen ertesi hafta yine yedek kalmasına isyan ediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_164",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, sezon başında verilen 'rotasyonun ana parçası olacaksın' sözünü hatırlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_165",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, kiralık gitmeye sıcak baktığını söyledi: \"Burada çürüyeceğime başka takımda 90 dakika oynarım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_166",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, sakatlıktan tamamen döndüğünü ama hala kenarda bekletildiğini savunuyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_167",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, fiziksel olarak kadronun en fit oyuncularından biri olduğunu söylüyor: \"Test sonuçları ortada, neden kesik yiyorum?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_168",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, derbi veya büyük maçlarda kenarda kalmayı gurur meselesi yapmış.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_169",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, maç içinde 60. dakikada oyundan alınmasına tepkili: \"Sahadaki en iyilerden biriydim, faturayı bana kestiniz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_170",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, yabancı kontenjanı yüzünden tribüne gönderilmekten bıktığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_171",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, tecrübesine rağmen yedek kalmayı kabullenemiyor: \"Bu kulübe bu kadar hizmet etmişken kenarda beklemek ağır geliyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_172",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, takım gerideyken bile oyuna alınmamasını teknik ekibin güvensizliği olarak yorumluyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_173",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, antrenman maçlarında hep yedek takımda bırakılmasının özgüvenini kırdığını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_174",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, kendi pozisyonuna yeni transfer yapılacağı söylentilerinden rahatsız.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_175",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, taraftarın da kendisini sahada görmek istediğini söyleyerek baskı kurmaya çalışıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_176",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, birkaç maç üst üste şans verilirse formayı bir daha bırakmayacağına söz veriyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_177",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, sadece kupa veya hazırlık maçı oyuncusu olmak istemediğini net bir dille ifade etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_178",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, taktik tahtasında adının sürekli rezervde kalmasından dolayı morali dip yapmış.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_179",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, arkadaşlarının oynadığı dakikalara bakıp adalet talep ediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_180",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, eğer önümüzdeki 3 maçta süre alamazsa transfer listesine konmayı isteyeceğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_181",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, kondisyonu düşük olduğu için kesik yemesini kabullenmiyor: \"Oynamadan maç kondisyonum nasıl artsın?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_182",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, saha kenarında ısınmaya gönderilip sonra tekrar kulübeye oturtulmaktan nefret ettiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_183",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, oyun tarzının senin sistemine uymadığını düşünmeye başlamış.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_184",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, kulübede otururken bile takımı desteklediğini ama artık sabrının taştığını anlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_185",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, gol atan forvetlerin yanında asist yapan veya koşan oyuncuların unutulduğunu savunuyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_186",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, savunma güvenliği uğruna hücum oyuncularının sürekli feda edildiğini düşünüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_187",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "İlk 11",
    "g2": "Forma Adaleti",
    "soru": "{p}, yaşlı oyunculara tanınan sabrın gençlere tanınmadığını ileri sürdü.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_SURE_FORMA_188",
    "cat": "sure_forma",
    "catLabel": "Forma Süresi & Kadro Memnuniyetsizliği",
    "g1": "Yedek Kulübesi",
    "g2": "Süre Talebi",
    "soru": "{p}, bu görüşmeden net bir planla çıkmak istiyor: \"Bana bir tarih veya rol verin hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Formayı kimse konuşarak almaz, idmanda söküp alır. Sıranı bekleyip hazır olduğunda göstereceksin."
      },
      {
        "ton": "diplomatik",
        "metin": "Durumunu takip ediyorum. Önümüzdeki fikstür yoğunluğunda sana planlı bir rol vereceğim, hazır kal."
      },
      {
        "ton": "destekleyici",
        "metin": "Çalışma azmini görüyorum ve sana güveniyorum. İlk fırsatta sahada kendini göstereceksin."
      },
      {
        "ton": "taviz",
        "metin": "Madem bu kadar hazırsın, önümüzdeki maçta sana mutlaka daha fazla süre tanıyacağım."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_189",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, antrenman yoğunluğundan şikayet ediyor: \"Hocam, bu tempoda devam edersek hafta sonu sahada yürüyecek halimiz kalmayacak.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_190",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, son taktik değişikliğini soyunma odasında açıktan eleştirdi: \"Bu kadar önde basarsak arkada sürekli açık veririz, bunu herkes görüyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_191",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, sabah antrenmanına 20 dakika geç kaldı ve mazeretini umursamazca sundu: \"Trafik vardı hocam, büyütülecek bir şey değil.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_192",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, mağlubiyet sonrası soyunma odasında sesini yükseltti: \"Hep aynı hataları yapıyoruz, oyun planımız çalışmıyor!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_193",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, otoriteni (Lv {lv}/8) doğrudan hedef alan bir cümle kurdu: \"Burada daha önce ne hocalar gördük, kimse bize böyle konuşamaz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_194",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, sosyal medyada gece geç saatte yaptığı paylaşımla gündem oldu ve savunmaya geçti: \"Özel hayatıma karışamazsınız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_195",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, kondisyonerin ve teknik ekibin programını beğenmiyor: \"Eski kulübümde çok daha modern çalışıyorduk.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_196",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, maç içi taktik talimatını uygulamayı reddettiğini ima etti: \"Ben sahada doğrusunu gördüğüm gibi oynarım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_197",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, ceza idmanı kararını aşırı sert buluyor: \"Bir yenilgiden sonra takımı böyle cezalandırmak ters teper.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_198",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, beslenme ve kilo kontrolü uyarılarına tepki gösterdi: \"Kilomla değil, ayağımdaki topla ilgilenin.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_199",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, izin gününün iptal edilmesine {g1} adına itiraz ediyor: \"Ailemize ayıracağımız tek günü elimizden alıyorsunuz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_200",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, takım toplantısında telefonla ilgilenirken yakalandı ve özür dilemek yerine terslendi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_201",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, maçta gördüğü gereksiz kırmızı/sarı kart için kendini değil hakemi ve taktiği suçluyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_202",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, devre arasında yapılan sert eleştirinin takımın moralini bozduğunu söyledi: \"Bağırmak çözüm değil hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_203",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, duran top organizasyonlarının yetersiz olduğunu düşünüyor: \"Haftalardır aynı korneri çalışıyoruz, rakip ezberledi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_204",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, sağlık ekibinin raporuna rağmen oynamak için diretirken sınırları zorluyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_205",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, ya da tam tersi: doktor 'oynayabilir' dediği halde kendini geri çekiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_206",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, soyunma odasında taktik tahtasına çizilen şemaya gülerek tepki verdi ve dikkatleri üzerine çekti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_207",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, deplasman kampı kurallarını gevşetmeni istiyor: \"Otelde asker kampı gibi yaşamaktan sıkıldık.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_208",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, takım arkadaşının antrenmandaki sert müdahalesi sonrası kavgaya tutuştu, ortam gerildi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_209",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, basın toplantısında kendisi hakkında söylediklerini yanlış anlamış ve hesap sormaya gelmiş.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_210",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, savunma oyuncularının ileri çıkma talimatına uymadığını, önde yalnız kaldığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_211",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, forvetlerin pres yapmamasından dolayı savunmanın yıprandığını haykırdı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_212",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, kaleciyle savunma arasındaki iletişim kopukluğunun teknik ekipten kaynaklandığını öne sürdü.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_213",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, genç bir oyuncunun kendisine sert girmesi üzerine 'haddini bildir' diyerek tepki verdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_214",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, kulüp tesislerinde ekstra bireysel çalışma yapmayı reddetti: \"Programda ne varsa o kadar.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_215",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, maç sonu taraftarı alkışlamadan doğrudan tünele girmesini savunuyor: \"Bizi ıslıklayanları alkışlamam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_216",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, takım içi para cezası yönetmeliğinin adaletsiz olduğunu savunuyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_217",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, otorite boşluğu hissettiğini açıkça söyledi: \"Soyunma odasında kurallar net değil, herkes kafasına göre takılıyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_218",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, rakipten korkak oynadığımızı iddia ediyor: \"Büyük takım gibi çıkıp saldırmamız lazım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_219",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, tam tersine çok açık oynadığımız için fark yemekten korktuğunu dile getirdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_220",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, antrenman saatlerinin sabah çok erken olmasından şikayetçi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_221",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, soyunma odasındaki ekipman/tesis koşullarını bahane edip çalışma temposunu düşürdü.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_222",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, takımın lideri gibi davranıp diğer oyunculara senden bağımsız talimatlar vermeye başladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_223",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Otorite",
    "g2": "Disiplin",
    "soru": "{p}, hakem kararlarına sürekli itiraz etmesinin takıma zarar verdiğini söylediğinde savunmaya geçti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DISIPLIN_OTORITE_224",
    "cat": "disiplin_otorite",
    "catLabel": "Disiplin, Taktik & Otorite Sınavı",
    "g1": "Taktik Plan",
    "g2": "Soyunma Odası",
    "soru": "{p}, sezon hedeflerinin gerçekçi olmadığını düşünüyor ve motivasyon kaybı yaşıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Kurallar herkes için geçerlidir. Otoritemi tartışan kim olursa olsun bedelini öder."
      },
      {
        "ton": "diplomatik",
        "metin": "Haklı olduğun noktaları not aldım ama üslubuna dikkat etmelisin. Şimdi işimize ve maça odaklanalım."
      },
      {
        "ton": "destekleyici",
        "metin": "Gerginlik kazanma isteğinden geliyor, bunu anlıyorum. Enerjimizi birbirimize değil rakibe yöneltelim."
      },
      {
        "ton": "taviz",
        "metin": "Tamam, bu seferlik programda ve kurallarda biraz esneklik sağlayalım ama bir daha tekrarlanmasın."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_225",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "Devre arası soyunma odasında {p} nefes nefese konuşuyor: \"Hocam, orta sahada çok boşluk veriyoruz, ikinci yarıya müdahale şart!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_226",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "İlk yarı düdüğünün ardından {p} başını öne eğmiş: \"Skor istediğimiz gibi değil ama soyunma odasında hala inanç var.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_227",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} devre arasında su şişesini yere fırlattı: \"Hakem her ikili mücadelede aleyhimize çalıyor, sinirlerimiz gerildi!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_228",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} taktik tahtasına bakarak soruyor: \"İkinci yarıda daha önde mi basacağız yoksa arkayı sağlama mı alacağız?\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_229",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} soyunma odasında arkadaşlarını topladı: \"Beyler, hocamızı dinleyelim; bu maçı buradan verecek değiliz!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_230",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} yorgunluktan yakınıyor: \"İlk yarıda çok koştuk, ikinci 45 dakikada tempoyu biraz dengelememiz lazım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_231",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p}, {g1} ve {g2} arasında devre arası tartışması çıktığını söylüyor: \"Birbirimizi suçlamak yerine çözüme odaklanmalıyız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_232",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} özgüvenle konuşuyor: \"Rakibin savunması yoruldu, ikinci yarıda kanatları zorlarsak dağılırlar.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_233",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} devre arasında gergin: \"Önde olmamıza rağmen çok geri yaslandık, böyle giderse gol yeriz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_234",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} kaleci ve stoperlerin iletişim kopukluğundan şikayetçi: \"Arka tarafta kimse birbirine seslenmiyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_235",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p}, duran toplarda adam paylaşımının aksadığını vurguluyor: \"İkinci yarıda aynı hatadan gol yemeyelim.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_236",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} soyunma odasının havasını özetliyor: \"Tribünler homurdanıyor, ilk 10 dakikada bir reaksiyon göstermeliyiz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_237",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} genç oyuncuların heyecanlı olduğunu söylüyor: \"Biraz sakinleştirirseniz ikinci yarıda çok daha verimli olurlar.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_238",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} ilk yarıdaki kaçan net pozisyonlara yanıyor: \"Ceza sahasında daha soğukkanlı olmamız gerek.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_239",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} rakip forvetin sürekli arkaya sarktığını hatırlattı: \"Savunma çizgisini iki adım geri çekmemiz iyi olabilir.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_240",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} soyunma odasında sessizliği bozdu: \"Otoritenizi hissettirin hocam, bazıları sahada hala uyuyor.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_241",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} ikinci yarıda daha fazla topa sahip olmak istiyor: \"Top bizde kalmazsa 70'ten sonra biteriz.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_242",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} kenardan gelen talimatların gürültüden duyulmadığını söyledi: \"Net bir planla çıkalım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_243",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} sarı kartlı oyuncuların dikkatli olması gerektiğini hatırlatıyor: \"Kırmızı kart görürsek planımız çöker.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_244",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} taraftar desteğinin arkamızda olduğunu vurguluyor: \"Bir gol atarsak stadyum yıkılır!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_245",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} rakibin sert oyunundan şikayetçi: \"Ayaklara basıyorlar, hakem göz yumuyor; cevabı futbolla verelim.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_246",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} hücum hattının kopuk kaldığını söylüyor: \"Forvetimiz ileride çok yalnız, destek koşusu şart.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_247",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} ilk yarıda oyundan memnun ama rehavet uyarısı yapıyor: \"Skoru korumak için ciddiyeti bozmayalım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_248",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} devre arası masaj masasının başından sesleniyor: \"Bacaklar ağırlaştı ama sonuna kadar savaşacağız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_249",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} iki kanat oyuncusunun yer değiştirmesinin rakibi şaşırtacağını düşünüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_250",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} rakip kalecinin formda olduğunu ama uzaktan şutlarla denenmesi gerektiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_251",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} soyunma odasında herkesin birbirine baktığını gördü: \"Biri kıvılcımı yakmalı hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_252",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} erken gol yemenin şokunu üzerlerinden atamadıklarını itiraf etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_253",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} ikinci yarıya baskılı başlamak için takımdan onay bekliyor: \"İlk 15 dakika boğalım şunları!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_254",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} hakemin ekstra uzatma ve kartlar konusunda gergin olduğunu hatırlatıp soğukkanlılık istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_255",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} yedek kulübesinin de oyuna hazır olduğunu söyledi: \"Hamle gerekirse herkes ateş gibi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_256",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} saha zemininin kayganlaştığını belirterek kısa pas uyarısı yaptı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_257",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} soyunma odasında {g1} grubunun toparlayıcı bir konuşma yapmasını bekliyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_258",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} devre arasında su içerken: \"Bu 45 dakika sezonun kırılma anı olabilir, hata lüksümüz yok.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_259",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} devre arasında tahtaya yaklaştı: \"Rakibin sağ kanadı çok açık bırakıyor, orayı zorlamalıyız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_260",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} su içerken konuştu: \"İlk 45 dakikada tempoyu biz belirledik, aynen devam edelim.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_261",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} soyunma odasında sesini yükseltti: \"Birbirimize destek olalım beyler, kopmak yok!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_262",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} ilk yarıdaki sert faullerden yakındı: \"Hakem kart çıkarmıyor, dikkatli olmalıyız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_263",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} kanat değişiminin rakibi şaşırtacağını savundu: \"İkinci yarıda ters ayaklı oynayalım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_264",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} kalecinin moralinin bozuk olduğunu fark etti: \"Ona sahip çıkalım, ikinci yarıda çok iş düşecek.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_265",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} orta sahadaki ikili mücadeleleri kazanamadığımızı söyledi: \"Daha agresif basmalıyız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_266",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} duran toplarda ön direk koşularının aksadığını hatırlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_267",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} rakibin yorulduğunu gözlemledi: \"60'tan sonra fiziksel olarak düşecekler, sabırlı olalım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_268",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} devre arasında gençlere cesaret verdi: \"Hata yapmaktan korkmayın, arkanızdayız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_269",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} soyunma odasında taktik disiplinden kopmamak gerektiğini vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_270",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} ilk yarıda yenilen şanssız golü unutup sıfırdan başlamamız gerektiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_271",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} hücum presin zamanlamasını düzeltmemiz gerektiğini aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_272",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} rakip forvetin stoperler arasına sarktığını görüp uyarı yaptı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_273",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} ikinci yarıda topu daha hızlı çevirirsek kilidi açacağımıza inanıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_274",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} soyunma odasındaki havanın hala çok diri olduğunu söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_275",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} kenardan gelecek taze kanın maçı çevirebileceğini belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_276",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} ilk yarıdaki pas yüzdemizin düşük kaldığını, basit oynamamız gerektiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_277",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} takımın genel enerjisinin yüksek olduğunu ve galibiyetin yakın olduğunu düşünüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_278",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} ikinci yarı düdüğü öncesi tüm kadroyu halka yapıp kenetledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_279",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} rakip orta sahanın sarı kartlı olduğunu hatırlatıp üstüne gidilmesini önerdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_280",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} hava şartlarının uzun topları zorlaştırdığını belirterek yerden oyun istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_281",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} soyunma odasında herkesin gözünün sende olduğunu söyledi: \"Son söz sizin hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_282",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} savunma arkasına atılan toplara karşı derinlik ayarlaması istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_283",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} ilk yarıda kaçan net fırsatların moral bozmaması gerektiğini vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_284",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} devre arası 5 dakikalık sessiz odaklanmanın takıma iyi geleceğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_285",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} ikinci yarıya ekstra motivasyonla çıkmak için kaptanla birlikte takımı ateşledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_286",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} rakibin zaman geçirmeye başladığını ve acele etmememiz gerektiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_287",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Devre Arası",
    "g2": "İkinci Yarı Planı",
    "soru": "{p} taraftarın desteğiyle ilk 10 dakikada gol bulabileceğimize inanıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_DEVRE_ARASI_288",
    "cat": "devre_arasi",
    "catLabel": "Devre Arası Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Motivasyon",
    "soru": "{p} soyunma odasından çıkarken: \"Bu 45 dakika bizim olacak hocam!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Bu oyun kabul edilemez! İkinci yarıda herkes görev yerine sadık kalacak, gevşeyen oyundan çıkar."
      },
      {
        "ton": "diplomatik",
        "metin": "İlk yarıdaki hataları gördük; pas mesafesini kısaltıp sakin kalırsak oyunu çeviririz."
      },
      {
        "ton": "destekleyici",
        "metin": "Size güveniyorum. Başınızı kaldırın, ilk 15 dakikada taraftarı arkamıza alıp maçı alacağız."
      },
      {
        "ton": "taviz",
        "metin": "Sahada kendinizi en rahat hissettiğiniz düzene biraz daha esneklik tanıyacağım, yeter ki golü bulalım."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_289",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "Maç sonu soyunma odasında {p} terini silerken konuşuyor: \"Hocam, bugün sahada her şeyimizi verdik ama sonuca yansıtamadık.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_290",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "Galibiyetin ardından {p} soyunma odasını inletiyor: \"İşte takım ruhu bu! Bu seri daha yeni başlıyor!\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_291",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} mağlubiyet sonrası başını ellerinin arasına almış: \"Taraftarın yüzüne nasıl bakacağız bilmiyorum.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_292",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} maç sonu hakeme olan öfkesini hala atamamış: \"Emeklerimiz bir düdükle heba oldu.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_293",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} beraberliğe rağmen karamsar değil: \"Deplasmandan alınan bu puan ileride çok işimize yarayacak.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_294",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} soyunma odasında özeleştiri yapıyor: \"Bugün benim hatam yüzünden puan kaybettik, özür dilerim.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_295",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} galibiyet priminin soyunma odasında moral patlaması yarattığını söylüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_296",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} son dakikalarda yenen gole isyan ediyor: \"90 dakika savaşıp son saniyede yıkılmak ağır geldi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_297",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} gençlerin maç sonundaki cesaretini övüyor: \"Bu çocuklar baskı altında bile ezilmedi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_298",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} soyunma odasında kimsenin konuşmadığını fark etti: \"Sessizlik bazen öfkeden daha tehlikelidir hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_299",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} taktik planın maç içinde tam işlediğini vurguluyor: \"Çalıştığımız her şey sahada tuttu.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_300",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} tam tersini söylüyor: \"Rakip bizim planımızı ilk 20 dakikada çözdü, B planımız yoktu.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_301",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} taraftarın maç sonu alkışlarının takımı ayağa kaldırdığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_302",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} deplasman dönüşü otobüs öncesi moral konuşması bekliyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_303",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} sakatlanan arkadaşları için maçı kazandıklarını belirterek duygusal bir konuşma yaptı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_304",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} iki grubun maç sonu galibiyet sevincinde ilk kez birleştiğini gösterdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_305",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} gelecek haftaki derbi öncesi soyunma odasının şimdiden odaklandığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_306",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} kalecinin kurtarışlarının takımı ipten aldığını hatırlatıp teşekkür etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_307",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} hücumdaki bitiricilik sorununa dikkat çekti: \"Bu kadar pozisyon harcayamayız.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_308",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} savunmadaki disiplinli duruşun sezonun en iyi performansı olduğunu savundu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_309",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} medya mikrofonlarına gitmeden önce ortak bir dil belirlenmesini istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_310",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} maç sonu yorgunluğun sonraki maçı etkilememesi için toparlanma programı talep ediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_311",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} soyunma odasındaki otoritenin galibiyetle birlikte güçlendiğini açıkça ifade etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_312",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} alınan yenilginin ardından kadroda bazı şeylerin değişmesi gerektiğini ima etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_313",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} tüm takımı hafta içi ortak yemeğe davet ederek havayı dağıtmayı önerdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_314",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} maç sonu soyunma odasında formasını çıkarırken: \"Bu galibiyet tüm emeklerimizin karşılığı oldu.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_315",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} yenilgi sonrası sorumluluğu üstlendi: \"Bugün yeterince keskin değildim, telafi edeceğim.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_316",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} maç sonu deplasman tribünündeki taraftarlara teşekkür edilmesi gerektiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_317",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} hakem kararlarının maçın önüne geçmesine rağmen soğukkanlı kaldıklarını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_318",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} soyunma odasında genç bir oyuncuyu ilk maçındaki performansı için tebrik etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_319",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} alınan galibiyetin puan tablosundaki özgüveni tavan yaptırdığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_320",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} son dakikalardaki dirençle alınan 1 puanın değerini vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_321",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} soyunma odasında sakatlanan arkadaşının durumunu sordu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_322",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} maç sonu analiz toplantısında eksikleri açıkça konuşmaya hazır olduklarını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_323",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} üst üste gelen temiz sayfaların savunma hattına büyük güven verdiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_324",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} gol yollarındaki şanssızlığın idmanlarla kırılacağına inanıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_325",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} soyunma odasındaki müzik ve kutlama havasının takımı daha da yakınlaştırdığını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_326",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} zorlu fikstürden çıkarılan bu sonucun hedef mesajı olduğunu söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_327",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} maç sonu yorgunluğun ardından buz banyosu ve toparlanma sürecine odaklandı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_328",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} teknik ekibin maç içi değişikliklerinin sonucu doğrudan getirdiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_329",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} rakibin sert oyununa rağmen kart tuzağına düşmediklerini vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_330",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} soyunma odasında herkesin birbirini alkışladığını ve moralin zirvede olduğunu paylaştı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_331",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} alınan mağlubiyetin ardından hemen ertesi gün ekstra analiz istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_332",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} deplasmanda kazanmanın takım karakterini gösterdiğini savundu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_333",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} sezonun en kritik virajında gösterilen reaksiyondan gurur duyduğunu söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_334",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} taraftarla bütünleşmenin sahadaki her oyuncuya ekstra güç verdiğini belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_335",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} soyunma odasında kaptanın konuşmasının herkesi etkilediğini aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_336",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} bir sonraki maçın hazırlıklarına şimdiden kafa yorduğunu söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_337",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} alınan sonucun kulüp yönetimini de rahatlattığını düşündüğünü belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_338",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} mağlubiyetten ders çıkarıp daha güçlü döneceklerine söz verdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_339",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} maçın yıldızı seçilen arkadaşını tüm soyunma odası önünde kutladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_340",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} orta sahadaki pas kalitesinin galibiyeti getirdiğini vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_341",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} son düdükle birlikte üzerindeki büyük baskının kalktığını itiraf etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_342",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Soyunma Odası",
    "g2": "Reaksiyon",
    "soru": "{p} önümüzdeki hafta için daha da sıkı çalışacaklarını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MAC_SONU_343",
    "cat": "mac_sonu",
    "catLabel": "Maç Sonu Soyunma Odası",
    "g1": "Maç Sonu",
    "g2": "Değerlendirme",
    "soru": "{p} soyunma odasından ayrılırken: \"Hep birlikte daha iyisini yapacağız hocam.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Sonuç ne olursa olsun disiplinden taviz yok. Yarın sabahtan itibaren hataların hesabını idmanda çalışacağız."
      },
      {
        "ton": "diplomatik",
        "metin": "Sahadaki mücadeleyi ve doğruları gördüm; eksikleri sakin kafayla analiz edip yolumuza devam edeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Bu formanın hakkını verdiğiniz için teşekkürler. İyi günde de zor günde de birbirimize kenetleneceğiz."
      },
      {
        "ton": "taviz",
        "metin": "Çok yoruldunuz; yarınki idman yükünü hafifletip soyunma odasına biraz nefes alma alanı tanıyorum."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_344",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "Yeni transfer {p} tesislerde biraz çekingen duruyor: \"Hocam, yeni bir lige ve soyunma odasına alışmaya çalışıyorum; bir yol gösterici çok iyi olur.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_345",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "Kaptan, yeni gelen {p} hakkında bilgi verdi: \"Yetenekli çocuk ama henüz gruplara ısınamadı, yanımıza çekmemiz lazım.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_346",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, dil bariyeri yüzünden taktik toplantılarda bazı detayları kaçırdığını itiraf etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_347",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, yeni kulübündeki ilk haftasında antrenman temposunun beklediğinden sert olduğunu söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_348",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, {g1} grubunun kendisine çok sıcak davrandığını ve hemen alıştığını paylaştı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_349",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, tam tersine bazı oyuncuların kendisine mesafeli yaklaştığını hissediyor: \"Yerlerini alacağımdan korkuyor gibiler.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_350",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "Tecrübeli bir lider, yeni katılan {p} için mentorluk görevini üstlenmeye gönüllü oldu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_351",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, şehir ve tesis yaşamına alışma konusunda kulüpten destek bekliyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_352",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, eski takımındaki alışkanlıklarıyla buradaki taktik disiplini dengelemekte zorlanıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_353",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, ilk maçında taraftar önüne çıkacağı için heyecanlı ama biraz gergin.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_354",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, genç yaşta A takıma veya yeni kulübe adım atmanın baskısını hissediyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_355",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, kadrodaki yıldızlarla iyi bir bağ kurmak istediğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_356",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, bireysel video analiz seanslarıyla sisteme daha hızlı adapte olmak istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_357",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, soyunma odasındaki şakalaşmalara katılmaya başladığını ve moralinin yükseldiğini aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_358",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, eski kulübünden kalan özlemi üzerinden atmak için sahada süre almak istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_359",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, mentorunun verdiği tavsiyelerin saha içi pozisyon almasını çok geliştirdiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_360",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, yabancı ekiple yerli oyuncular arasında köprü kurmaya yardımcı olmak istiyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_361",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, yeni transfer ücretinin soyunma odasında konuşulmasından rahatsız.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_362",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Yeni Transfer",
    "g2": "Mentorluk",
    "soru": "{p}, taraftarların beklentisini karşılamak için ekstra çalışma programı istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_MENTORLUK_363",
    "cat": "mentorluk",
    "catLabel": "Yeni Transfer Entegrasyonu & Mentorluk",
    "g1": "Uyum Süreci",
    "g2": "Soyunma Odası",
    "soru": "{p}, ilk golünü/asistini yaptıktan sonra tamamen açılacağına inanıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Yeni gelen herkes kulübün kurallarına hızla uyacak. Kıdemliler de örnek olup süreci hızlandıracak."
      },
      {
        "ton": "diplomatik",
        "metin": "Kaptan ve tecrübeli isimlerden birini mentor olarak atıyorum; hem saha içi hem tesis uyumunu birlikte çözeceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Aramıza hoş geldin; soyunma odamız büyük bir aile, sana her konuda destek olacağız."
      },
      {
        "ton": "taviz",
        "metin": "Uyum sürecinde sana biraz ekstra süre ve özgürlük tanıyacağım, kendini hazır hissettiğinde tempoyu artırırız."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_364",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "Yönetim koridorundan gelen haberler gergin: {p}, \"Basına 'soyunma odasında huzursuzluk var' diye sızdırılan haberler başkanı kızdırdı\" diyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_365",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, lisans ve tecrübe seviyenin kulüp büyüklüğüyle kıyaslandığını fısıldadı: \"Yönetimde bile şüpheyle bakanlar var.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_366",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, kulüp başkanının son puan kayıplarından sonra soyunma odası nabzını sorduğunu aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_367",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, bir grubun desteğinin %30'ların altına inmesinin yönetim katında alarm zillerini çaldırdığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_368",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, basında çıkan 'hoca soyunma odasını kaybetti' iddialarına karşı oyuncuların net durması gerektiğini savundu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_369",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, yönetim kurulu toplantısında teknik heyetin otoritesinin masaya yatırıldığını duyurdu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_370",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, bazı menajerlerin yönetime doğrudan ulaşıp oyuncularının mutsuzluğunu şikayet ettiğini bildirdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_371",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, taraftar baskısı arttıkça yönetimin sabrının azaldığını hatırlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_372",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, soyunma odasından dışarı bilgi taşıyan bir köstebek olduğundan şüpheleniyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_373",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, kulüp hedeflerinin gerisinde kalınması halinde bütçe/transfer desteğinin kısılacağı uyarısını iletti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_374",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, başkanın kaptanla özel bir görüşme yaptığını ve takımın arkasında durmasını istediğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_375",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, üst üste iki galibiyetin yönetimdeki tüm şüpheleri dağıtacağını vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_376",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, soyunma odasındaki gerginliğin antrenmanlara da yansıdığını ve yöneticilerin izlediğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_377",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, kritik maç öncesi yönetimden tam destek mesajı geldiğini ama sonucun belirleyici olacağını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_378",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, sosyal medyadaki taraftar anketlerinin yönetim kararlarını etkilediğinden yakındı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_379",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, bütçe ve maaş dengesi konusunda yönetimin sıkı denetim başlattığını bildirdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_380",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, kadro dışı kalan oyuncuların maliyetinin başkanın canını sıktığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_381",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, otorite seviyen yükseldikçe yönetimin sana olan güveninin de arttığını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_382",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Yönetim Kurulu",
    "g2": "Soyunma Odası",
    "soru": "{p}, yerel basının her idmanı takip edip kriz aradığını belirterek dikkatli olunmasını istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_YONETIM_BASKI_383",
    "cat": "yonetim_baski",
    "catLabel": "Yönetim Desteği, Sızıntı & Baskı",
    "g1": "Güvenoyu",
    "g2": "Basın Sızıntısı",
    "soru": "{p}, kulübün uzun vadeli projesine inanmayan birkaç ismin ortamı zehirlediğini savundu.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Soyunma odasında sızıntı yapanı bulursam gözünün yaşına bakmam. Yönetime de sahadaki sonuçlarla cevap vereceğiz."
      },
      {
        "ton": "diplomatik",
        "metin": "Yönetimle hedeflerimiz ortak; soyunma odasındaki pürüzleri içeride çözüp dışarıya tek ses vereceğiz."
      },
      {
        "ton": "destekleyici",
        "metin": "Dışarıdaki dedikodulara kulak asmayın. Ben oyuncularımın arkasındayım, birlikte bu baskıyı aşacağız."
      },
      {
        "ton": "taviz",
        "metin": "Yönetimin ve grubun hassasiyetlerini dikkate alacağım; ortamı yumuşatmak için herkesin dediğini dinleyeceğim."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_384",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, yaklaşan maç öncesi soyunma odasındaki havanın çok iyi olduğunu söylüyor: \"Herkes birbirine kenetlendi.\"",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_385",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, üst üste gelen maç yoğunluğunun takımda zihinsel yorgunluk yarattığını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_386",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, antrenman tesislerindeki rekabetin kaliteyi yukarı çektiğini ifade etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_387",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, duran top organizasyonlarında ekstra çalışma yapmak istediğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_388",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, kalecilerle savunma hattı arasındaki uyumun her geçen gün arttığını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_389",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, soyunma odasında küçük bir doğum günü/kutlama organizasyonunun morali yükselteceğini önerdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_390",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, deplasman yolculuklarının uzunluğundan dolayı dinlenme saatlerinin ayarlanmasını istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_391",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, genç oyuncuların A takımdaki saygılı tavrının kıdemlileri memnun ettiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_392",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, soğuk/yağışlı hava şartlarına göre krampon ve saha hazırlığı konusunu gündeme getirdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_393",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, rakip analizi videolarının daha kısa ve net olmasını talep etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_394",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, gol sevincinde tüm yedek kulübesinin de ayağa kalktığını görüp gururlandığını paylaştı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_395",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, penaltı ve serbest vuruş sırasının maçtan önce netleştirilmesini istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_396",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, soyunma odasında telefon kullanımına saat sınırı getirilmesini destekledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_397",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, kondisyon seviyesinin ligdeki rakiplere göre çok iyi durumda olduğunu söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_398",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, taraftarın antrenmana davet edilmesinin takıma büyük enerji katacağını düşünüyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_399",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, sakatlıktan dönen arkadaşlarına soyunma odasında moral alkışı yapılmasını önerdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_400",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, lig tablosundaki konumun takımı rehavete sokmaması gerektiğini hatırlattı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_401",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, sezon sonu hedef primi konusunda herkesin motive olduğunu aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_402",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, soyunma odasındaki eski şarkı geleneğinin geri gelmesinin uğur getireceğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_403",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, bireysel istatistiklerden çok takım başarısının öne çıkarılmasını istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_404",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, saha içi kaptan yardımcılarının görev tanımının netleşmesinden memnun.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_405",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, maç öncesi tüneldeki odaklanmanın son haftalarda arttığını vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_406",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, hakem seminerlerinden gelen yeni kural hatırlatmalarının takımla paylaşılmasını istedi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_407",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, takımdaki neşeli ortamın saha içi yardımlaşmayı artırdığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_408",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, zorlu fikstür öncesi herkesin birbirine sahip çıkması gerektiğini belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_409",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, bu sezon soyunma odasındaki en güçlü bağın kurulduğuna inandığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_410",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, antrenman maçlarındaki hırsın resmi maçlara da yansıdığını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_411",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, takım doktoru ve fizyoterapistlerle yapılan koordinasyonun sakatlıkları azalttığını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_412",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, maç günü beslenme ve uyku düzenine herkesin sadık kaldığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_413",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, teknik ekibin birebir ilgisinin oyunculara değer hissettirdiğini paylaştı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_414",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, ligdeki rakiplerin de kendi aralarındaki soyunma odası krizlerini takip ettiklerini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_415",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, sezonun kırılma haftalarına girerken tam konsantrasyon sözü verdi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_416",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, yeni taktik varyasyonların sahada uygulanmasının keyif verdiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_417",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, soyunma odasındaki saygı ve düzenin kulübü ileri taşıyacağını vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_418",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, her oyuncunun rolünü bilmesinin kadro içi huzuru sağladığını ifade etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_419",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, bu grubun doğru yönlendirildiğinde büyük işler başaracağına inanıyor.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_420",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, hafta sonu çıkacak ilk 11 ne olursa olsun herkesin saygı duyacağını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_421",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, taraftar desteğiyle iç sahada yenilmez bir kale kurmak istediklerini belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_422",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, antrenman sonrası şut ve orta yarışmalarının takım içi bağı güçlendirdiğini aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_423",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, sezon başından beri kurulan düzenin meyvelerini toplamaya hazır olduklarını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_424",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, zorlu deplasman öncesi kimsenin şikayet etmediğini ve tam kadro odaklandığını aktardı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_425",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, soyunma odasında artık herkesin aynı hedefe kilitlendiğini belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_426",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, kaptanın liderliğinde gençlerin de sorumluluk almaya başladığını söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_427",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, maç günü stratejisine güvenlerinin tam olduğunu iletti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_428",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, son haftalardaki çıkışın temelinde soyunma odası disiplininin yattığını vurguladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_429",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, herkesin birbirinin açığını kapatmaya hazır olduğunu ifade etti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_430",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, kulüp çalışanlarına ve malzemecilere gösterilen saygının ortamı güzelleştirdiğini söyledi.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_431",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, teknik ekiple oyuncular arasındaki iletişim kanalının açık kalmasından memnun.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_432",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, sezon sonuna kadar bu birlikteliği korumanın en büyük güçleri olacağını belirtti.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_433",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Antrenman",
    "g2": "Moral",
    "soru": "{p}, bir sonraki maça hazır ve istekli olduklarını söyleyerek sözlerini tamamladı.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  },
  {
    "id": "OT_GENEL_SOYUNMA_434",
    "cat": "genel_soyunma",
    "catLabel": "Soyunma Odası Nabzı & Takım Ruhu",
    "g1": "Takım Ruhu",
    "g2": "Konsantrasyon",
    "soru": "{p}, soyunma odasındaki yüksek motivasyonun sahaya pozitif yansıyacağından emin.",
    "cevaplar": [
      {
        "ton": "otoriter",
        "metin": "Hedefimiz net: her gün %100 ciddiyet. Gevşeyen bu kulüpte yer bulamaz."
      },
      {
        "ton": "diplomatik",
        "metin": "Fikirlerinizi önemsiyorum; dengeli bir planla herkesin en iyi performansını sahaya yansıtacağız."
      },
      {
        "ton": "destekleyici",
        "metin": "Birlikte olduğumuzda ligin en tehlikeli takımıyız. Size sonuna kadar inanıyorum."
      },
      {
        "ton": "taviz",
        "metin": "Bugün biraz daha esnek bir çalışma yapalım, moralinizi yüksek tutmak önceliğimiz."
      }
    ]
  }
]
  };
})();
