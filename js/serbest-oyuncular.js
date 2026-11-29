/**
 * SERBEST_OYUNCULAR_DB — veritabani/trendyol-super-lig-2026-27/teams/serbest-oyuncular
 * Kariyer açılışında kulüpsüz oyuncu havuzuna (freeAgents) eklenir.
 */
var SERBEST_OYUNCULAR_DB = [
  {
    "id": 1015607,
    "transfermarkt_id": 1015607,
    "name": "Alper Efe Pazar",
    "name_in_home_country": null,
    "slug": "alper-efe-pazar",
    "profile_url": "https://www.transfermarkt.com.tr/alper-efe-pazar/profil/spieler/1015607",
    "jersey_number": null,
    "position": "Orta Saha",
    "position_detail": "Merkez Orta Saha",
    "position_full": "Orta saha - Merkez Orta Saha",
    "birth_date": "08.02.2005",
    "birth_date_iso": "2005-02-08",
    "age": 21,
    "age_reference_date": "2026-08-28",
    "height_cm": 180,
    "birthplace": "Ordu, Türkiye",
    "birthplace_city": "Ordu",
    "birthplace_country": "Türkiye",
    "nationality": "Türkiye",
    "nationalities": [
      "Türkiye"
    ],
    "foot": "Çift ayak",
    "current_club": null,
    "joined": null,
    "joined_from": null,
    "transfer_fee": null,
    "contract_until": null,
    "market_value_eur": null,
    "agent": "HCM Sports ...",
    "outfitter": null,
    "loan": {
      "is_loaned": false,
      "parent_club": null,
      "loan_end": null,
      "buy_option": null,
      "obligation_to_buy": null,
      "option_conditional": null,
      "contract_options_raw": null,
      "parent_club_contract_until": null,
      "loan_fee_note": null,
      "source": null
    },
    "returned_from_loan": null,
    "photo_url": "https://img.a.transfermarkt.technology/portrait/medium/1015607-1730123928.JPG?lm=4711",
    "photo_file": "players/1015607-alper-efe-pazar/photo.webp",
    "photo_path": "veritabani/trendyol-super-lig-2026-27/teams/serbest-oyuncular/players/1015607-alper-efe-pazar/photo.webp",
    "positions_playable": {
      "primary": "Merkez Orta Saha",
      "primary_code": "CM",
      "primary_category": "Orta Saha",
      "confidence": "yüksek",
      "sources_count": 2,
      "ranked": [
        {
          "rank": 1,
          "position": "Merkez Orta Saha",
          "code": "CM",
          "category": "Orta Saha",
          "sources": [
            "FM",
            "SM"
          ]
        },
        {
          "rank": 2,
          "position": "Ofansif Orta Saha",
          "code": "CAM",
          "category": "Orta Saha",
          "sources": [
            "FM",
            "SM"
          ]
        },
        {
          "rank": 3,
          "position": "Sağ Kanat",
          "code": "RW",
          "category": "Kanat",
          "sources": [
            "SM"
          ]
        },
        {
          "rank": 4,
          "position": "Sol Kanat",
          "code": "LW",
          "category": "Kanat",
          "sources": [
            "SM"
          ]
        }
      ],
      "note": null
    },
    "source_positions": {
      "fm": {
        "positions": [
          "CM",
          "CAM"
        ],
        "positions_raw": [
          "MC",
          "AMC"
        ],
        "ca": 75,
        "pa": 118,
        "ca_stars": null,
        "kaynak": "kulüp kadrosu (FM26)"
      },
      "sm": {
        "positions": [
          "CM",
          "CAM",
          "RW",
          "LW"
        ],
        "positions_raw": "M(C),AM(RLC)",
        "rating": 65,
        "kaynak": "kulüp kadrosu (SM)"
      }
    },
    "ovr": 57,
    "ovr_detail": {
      "method": "FM+SM konsensüs",
      "components": {
        "fm": 56.9,
        "sm": 56.1
      },
      "weights": {
        "fm": 0.4,
        "sm": 0.15
      },
      "scale": "40-99"
    },
    "stats": {
      "template": "outfield",
      "count": 45,
      "teknik": {
        "pas": 64,
        "uzun_pas": 58,
        "ara_pas": 63,
        "sut": 53,
        "bitiricilik": 57,
        "kafa_vurusu": 52,
        "vole": 58,
        "dripling": 55,
        "top_kontrolu": 60,
        "ilk_dokunus": 55,
        "calim": 45,
        "top_kapma": 59,
        "markaj": 59,
        "ortalar": 56,
        "duran_top": 53,
        "korner": 40,
        "penalti": 59
      },
      "fiziksel": {
        "hiz": 64,
        "hizlanma": 57,
        "patlayici_guc": 56,
        "dayaniklilik": 66,
        "guc": 61,
        "ziplama": 57,
        "ceviklik": 59,
        "denge": 65,
        "reaksiyon": 57,
        "esneklik": 53,
        "koordinasyon": 62,
        "hava_topu_gucu": 59,
        "toparlanma": 53,
        "sprint_dayanikliligi": 61,
        "mucadele_gucu": 66,
        "hava_mucadelesi": 56,
        "vucut_kontrolu": 66
      },
      "mental": {
        "pozisyon_alma": 52,
        "oyun_gorusu": 58,
        "karar_alma": 52,
        "konsantrasyon": 57,
        "sogukkanlilik": 60,
        "agresiflik": 58,
        "liderlik": 49,
        "calisma_azmi": 56,
        "cesaret": 63,
        "takim_oyunu": 55,
        "tutarlilik": 47,
        "saha_okuma": 51,
        "kararlilik": 57,
        "bos_alan_bulma": 57,
        "baski_yonetimi": 51,
        "caliskanlik": 61,
        "onsezi": 56
      },
      "meta": {
        "anchor_ovr": 57,
        "derived_ovr": 57,
        "drift": 0,
        "role_profile": "CM72+AM18+W10",
        "scale": "FM 1-20 ölçeğinde üretilip ×5 ile 1-99 ölçeğine çevrildi",
        "method": "arketip + yaş/boy düzeltmesi + deterministik gürültü; OVR çapasına uzlaştırıldı; üst uç sıkıştırması; TUR-2 gerçeklik kalibrasyonu: karakter statları (agresiflik/liderlik/cesaret) OVR yerine mutlak tabanda, mental/fiziksel ikincil statlar OVR eğimiyle düşürüldü"
      }
    },
    "potential": 67,
    "potential_detail": {
      "age": 21,
      "method": "fm_pa",
      "fm_pa": 118,
      "fm_pa_calibrated": 69,
      "age_factor": 0.85,
      "growth": 10.2,
      "kaynak": "FM26 (FMInside/sortitoutsi) PA"
    },
    "playstyles": {
      "rozetler": [],
      "fc_abilities": null
    },
    "specialist_roles": [
      {
        "role": "Oyun Kurucu Orta Saha",
        "fm_role": "Advanced Playmaker (CM)",
        "uyum": 62,
        "pozisyonlar": [
          "CM",
          "CAM"
        ],
        "aciklama": "Pas variety ve yaratıcılıkla hücumu besler",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      },
      {
        "role": "Kutu-Kutuya Orta Saha",
        "fm_role": "Box-to-Box Midfielder",
        "uyum": 61,
        "pozisyonlar": [
          "CM"
        ],
        "aciklama": "İki yönde de sahayı baştan sona koşar",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      },
      {
        "role": "Oyun Kuran Kanat",
        "fm_role": "Wide Playmaker",
        "uyum": 61,
        "pozisyonlar": [
          "RW",
          "LW"
        ],
        "aciklama": "Kanattan pas oyununu yönetir, yavaşlar tempo kurar",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      }
    ],
    "gizli_statlar": {
      "profesyonellik": 45,
      "uyum": 47,
      "baski_direnci": 47,
      "sadakat": 59,
      "aciklama": "FM tarzı gizli özellikler — oyuncunun yeteneğiyle (OVR) ölçeklenmez; karakter/karar özellikleridir",
      "yontem": "deterministik (tohum = oyuncu ID); sinyaller: yaş, kulüpte yıl, sezon dakikası, uyruk (yurt dışı), kariyer kulüp sayısı",
      "olcek": "FM 1-20 × 5 → 1-99",
      "tanimlar": {
        "profesyonellik": "Antrenmana ve hayat tarzına profesyonel yaklaşım; düşükse gelişim yavaşlar",
        "uyum": "Yeni kulüp/şehir/ülkeye uyum sağlama hızı",
        "baski_direnci": "Önemli maçlarda ve yüksek baskı altında performansını koruma",
        "sadakat": "Kulübüne bağlılık; transfer tekliflerine karşı direnç"
      }
    },
    "transfer_update": "serbest oyuncu (takımsız) — 06.09.2026 tarihinde Samsunspor kulübünden ayrıldı; takım alanı boş bırakıldı"
  },
  {
    "id": 669000,
    "transfermarkt_id": 669000,
    "name": "Habib Keïta",
    "name_in_home_country": "Habib Ali Keita",
    "slug": "habib-ke-ta",
    "profile_url": "https://www.transfermarkt.com.tr/habib-keita/profil/spieler/669000",
    "jersey_number": null,
    "position": "Orta Saha",
    "position_detail": "Merkez Orta Saha",
    "position_full": "Orta saha - Merkez Orta Saha",
    "birth_date": "05.02.2002",
    "birth_date_iso": "2002-02-05",
    "age": 24,
    "age_reference_date": "2026-08-28",
    "height_cm": 182,
    "birthplace": "Bamako, Mali",
    "birthplace_city": "Bamako",
    "birthplace_country": "Mali",
    "nationality": "Mali",
    "nationalities": [
      "Mali"
    ],
    "foot": "Sol ayak",
    "current_club": null,
    "joined": null,
    "joined_from": null,
    "transfer_fee": null,
    "contract_until": null,
    "market_value_eur": 2500000,
    "agent": "Unique Sports Group",
    "outfitter": null,
    "loan": {
      "is_loaned": false,
      "parent_club": null,
      "loan_end": null,
      "buy_option": null,
      "obligation_to_buy": null,
      "option_conditional": null,
      "contract_options_raw": null,
      "parent_club_contract_until": null,
      "loan_fee_note": null,
      "source": null
    },
    "returned_from_loan": null,
    "photo_url": "https://img.a.transfermarkt.technology/portrait/medium/669000-1760088494.png?lm=4711",
    "photo_file": "players/669000-habib-ke-ta/photo.webp",
    "photo_path": "veritabani/trendyol-super-lig-2026-27/teams/serbest-oyuncular/players/669000-habib-ke-ta/photo.webp",
    "positions_playable": {
      "primary": "Merkez Orta Saha",
      "primary_code": "CM",
      "primary_category": "Orta Saha",
      "confidence": "yüksek",
      "sources_count": 3,
      "ranked": [
        {
          "rank": 1,
          "position": "Merkez Orta Saha",
          "code": "CM",
          "category": "Orta Saha",
          "sources": [
            "FC",
            "FM",
            "SM"
          ]
        },
        {
          "rank": 2,
          "position": "Ön Libero",
          "code": "CDM",
          "category": "Orta Saha",
          "sources": [
            "FC",
            "SM"
          ]
        },
        {
          "rank": 3,
          "position": "Ofansif Orta Saha",
          "code": "CAM",
          "category": "Orta Saha",
          "sources": [
            "SM"
          ]
        }
      ],
      "note": null
    },
    "source_positions": {
      "fm": {
        "positions": [
          "CM"
        ],
        "positions_raw": [
          "MC"
        ],
        "ca": 115,
        "pa": 135,
        "ca_stars": null,
        "kaynak": "kulüp kadrosu (FM26)"
      },
      "fc": {
        "position": "CM",
        "alt_positions": [
          "CDM"
        ],
        "ovr": 69,
        "kaynak": "takım sayfası (EA FC 27)"
      },
      "sm": {
        "positions": [
          "CDM",
          "CM",
          "CAM"
        ],
        "positions_raw": "DM,M,AM(C)",
        "rating": 83,
        "kaynak": "kulüp kadrosu (SM)"
      }
    },
    "ovr": 69,
    "ovr_detail": {
      "method": "fm+fc+sm konsensüs",
      "components": {
        "fc": 69,
        "fm": 67.9,
        "sm": 69.7
      },
      "weights": {
        "fc": 0.45,
        "fm": 0.4,
        "sm": 0.15
      },
      "scale": "40-99"
    },
    "stats": {
      "template": "outfield",
      "count": 45,
      "teknik": {
        "pas": 76,
        "uzun_pas": 74,
        "ara_pas": 72,
        "sut": 60,
        "bitiricilik": 59,
        "kafa_vurusu": 65,
        "vole": 62,
        "dripling": 64,
        "top_kontrolu": 73,
        "ilk_dokunus": 69,
        "calim": 57,
        "top_kapma": 71,
        "markaj": 74,
        "ortalar": 60,
        "duran_top": 64,
        "korner": 43,
        "penalti": 60
      },
      "fiziksel": {
        "hiz": 67,
        "hizlanma": 69,
        "patlayici_guc": 68,
        "dayaniklilik": 71,
        "guc": 66,
        "ziplama": 65,
        "ceviklik": 71,
        "denge": 68,
        "reaksiyon": 70,
        "esneklik": 68,
        "koordinasyon": 72,
        "hava_topu_gucu": 64,
        "toparlanma": 72,
        "sprint_dayanikliligi": 74,
        "mucadele_gucu": 63,
        "hava_mucadelesi": 67,
        "vucut_kontrolu": 72
      },
      "mental": {
        "pozisyon_alma": 69,
        "oyun_gorusu": 71,
        "karar_alma": 72,
        "konsantrasyon": 65,
        "sogukkanlilik": 64,
        "agresiflik": 61,
        "liderlik": 61,
        "calisma_azmi": 71,
        "cesaret": 45,
        "takim_oyunu": 75,
        "tutarlilik": 76,
        "saha_okuma": 74,
        "kararlilik": 70,
        "bos_alan_bulma": 68,
        "baski_yonetimi": 73,
        "caliskanlik": 71,
        "onsezi": 76
      },
      "meta": {
        "anchor_ovr": 69,
        "derived_ovr": 69,
        "drift": 0,
        "role_profile": "CM74+DM19+AM7",
        "scale": "FM 1-20 ölçeğinde üretilip ×5 ile 1-99 ölçeğine çevrildi",
        "method": "arketip + yaş/boy düzeltmesi + deterministik gürültü; OVR çapasına uzlaştırıldı; üst uç sıkıştırması; TUR-2 gerçeklik kalibrasyonu: karakter statları (agresiflik/liderlik/cesaret) OVR yerine mutlak tabanda, mental/fiziksel ikincil statlar OVR eğimiyle düşürüldü"
      }
    },
    "potential": 72,
    "potential_detail": {
      "age": 24,
      "method": "fm_pa",
      "fm_pa": 135,
      "fm_pa_calibrated": 75.6,
      "age_factor": 0.5,
      "growth": 3.3,
      "kaynak": "FM26 (FMInside/sortitoutsi) PA"
    },
    "playstyles": {
      "rozetler": [],
      "fc_abilities": {
        "skill_moves": 3,
        "weak_foot": 2,
        "foot": "Left",
        "kaynak": "takım sayfası (EA FC 27)"
      }
    },
    "specialist_roles": [
      {
        "role": "Oyun Kurucu Orta Saha",
        "fm_role": "Advanced Playmaker (CM)",
        "uyum": 73,
        "pozisyonlar": [
          "CM",
          "CAM"
        ],
        "aciklama": "Pas variety ve yaratıcılıkla hücumu besler",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      },
      {
        "role": "Derin Oyun Kurucu",
        "fm_role": "Deep-Lying Playmaker",
        "uyum": 72,
        "pozisyonlar": [
          "CM",
          "CDM"
        ],
        "aciklama": "Savunma önünden tempoyu ve yönü belirler",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      },
      {
        "role": "Kutu-Kutuya Orta Saha",
        "fm_role": "Box-to-Box Midfielder",
        "uyum": 70,
        "pozisyonlar": [
          "CM",
          "CDM"
        ],
        "aciklama": "İki yönde de sahayı baştan sona koşar",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      }
    ],
    "gizli_statlar": {
      "profesyonellik": 64,
      "uyum": 68,
      "baski_direnci": 50,
      "sadakat": 53,
      "aciklama": "FM tarzı gizli özellikler — oyuncunun yeteneğiyle (OVR) ölçeklenmez; karakter/karar özellikleridir",
      "yontem": "deterministik (tohum = oyuncu ID); sinyaller: yaş, kulüpte yıl, sezon dakikası, uyruk (yurt dışı), kariyer kulüp sayısı",
      "olcek": "FM 1-20 × 5 → 1-99",
      "tanimlar": {
        "profesyonellik": "Antrenmana ve hayat tarzına profesyonel yaklaşım; düşükse gelişim yavaşlar",
        "uyum": "Yeni kulüp/şehir/ülkeye uyum sağlama hızı",
        "baski_direnci": "Önemli maçlarda ve yüksek baskı altında performansını koruma",
        "sadakat": "Kulübüne bağlılık; transfer tekliflerine karşı direnç"
      }
    },
    "transfer_update": "serbest oyuncu (takımsız) — 05.09.2026 tarihinde Kocaelispor kulübünden ayrıldı; takım alanı boş bırakıldı"
  },
  {
    "id": 872123,
    "transfermarkt_id": 872123,
    "name": "Moussa Kyabou",
    "name_in_home_country": null,
    "slug": "moussa-kyabou",
    "profile_url": "https://www.transfermarkt.com.tr/moussa-kyabou/profil/spieler/872123",
    "jersey_number": 18,
    "position": "Orta Saha",
    "position_detail": "Ön Libero",
    "position_full": "Orta saha - Ön Libero",
    "birth_date": "18.04.1998",
    "birth_date_iso": "1998-04-18",
    "age": 28,
    "age_reference_date": "2026-08-28",
    "height_cm": 183,
    "birthplace": "Bamako, Mali",
    "birthplace_city": "Bamako",
    "birthplace_country": "Mali",
    "nationality": "Mali",
    "nationalities": [
      "Mali"
    ],
    "foot": "Sağ ayak",
    "current_club": null,
    "joined": null,
    "joined_from": null,
    "transfer_fee": null,
    "contract_until": null,
    "market_value_eur": 400000,
    "agent": "Ahmet Caliskan",
    "outfitter": null,
    "loan": {
      "is_loaned": false,
      "parent_club": null,
      "loan_end": null,
      "buy_option": null,
      "obligation_to_buy": null,
      "option_conditional": null,
      "contract_options_raw": null,
      "parent_club_contract_until": null,
      "loan_fee_note": null,
      "source": null
    },
    "returned_from_loan": null,
    "photo_url": "https://img.a.transfermarkt.technology/portrait/medium/872123-1754988345.png?lm=4711",
    "photo_file": "players/872123-moussa-kyabou/photo.webp",
    "photo_path": "veritabani/trendyol-super-lig-2026-27/teams/serbest-oyuncular/players/872123-moussa-kyabou/photo.webp",
    "positions_playable": {
      "primary": "Ön Libero",
      "primary_code": "CDM",
      "primary_category": "Orta Saha",
      "confidence": "yüksek",
      "sources_count": 3,
      "ranked": [
        {
          "rank": 1,
          "position": "Ön Libero",
          "code": "CDM",
          "category": "Orta Saha",
          "sources": [
            "FC",
            "FM",
            "SM"
          ]
        },
        {
          "rank": 2,
          "position": "Merkez Orta Saha",
          "code": "CM",
          "category": "Orta Saha",
          "sources": [
            "FC",
            "SM"
          ]
        }
      ],
      "note": null
    },
    "source_positions": {
      "fm": {
        "positions": [
          "CDM"
        ],
        "positions_raw": [
          "DM"
        ],
        "ca": 105,
        "pa": 114,
        "ca_stars": null,
        "kaynak": "kulüp kadrosu (FM26)"
      },
      "fc": {
        "position": "CDM",
        "alt_positions": [
          "CM"
        ],
        "ovr": 62,
        "kaynak": "takım sayfası (EA FC 27)"
      },
      "sm": {
        "positions": [
          "CDM",
          "CM"
        ],
        "positions_raw": "DM,M(C)",
        "rating": 78,
        "kaynak": "kulüp kadrosu (SM)"
      }
    },
    "ovr": 65,
    "ovr_detail": {
      "method": "fm+fc+sm konsensüs",
      "components": {
        "fc": 62,
        "fm": 64.6,
        "sm": 64
      },
      "weights": {
        "fc": 0.45,
        "fm": 0.4,
        "sm": 0.15
      },
      "scale": "40-99"
    },
    "stats": {
      "template": "outfield",
      "count": 45,
      "teknik": {
        "pas": 64,
        "uzun_pas": 66,
        "ara_pas": 62,
        "sut": 52,
        "bitiricilik": 48,
        "kafa_vurusu": 70,
        "vole": 56,
        "dripling": 56,
        "top_kontrolu": 67,
        "ilk_dokunus": 70,
        "calim": 44,
        "top_kapma": 72,
        "markaj": 76,
        "ortalar": 58,
        "duran_top": 69,
        "korner": 56,
        "penalti": 53
      },
      "fiziksel": {
        "hiz": 57,
        "hizlanma": 60,
        "patlayici_guc": 63,
        "dayaniklilik": 67,
        "guc": 63,
        "ziplama": 58,
        "ceviklik": 64,
        "denge": 61,
        "reaksiyon": 66,
        "esneklik": 54,
        "koordinasyon": 61,
        "hava_topu_gucu": 64,
        "toparlanma": 62,
        "sprint_dayanikliligi": 65,
        "mucadele_gucu": 69,
        "hava_mucadelesi": 65,
        "vucut_kontrolu": 65
      },
      "mental": {
        "pozisyon_alma": 66,
        "oyun_gorusu": 62,
        "karar_alma": 67,
        "konsantrasyon": 61,
        "sogukkanlilik": 61,
        "agresiflik": 67,
        "liderlik": 69,
        "calisma_azmi": 63,
        "cesaret": 62,
        "takim_oyunu": 68,
        "tutarlilik": 63,
        "saha_okuma": 72,
        "kararlilik": 64,
        "bos_alan_bulma": 57,
        "baski_yonetimi": 63,
        "caliskanlik": 68,
        "onsezi": 71
      },
      "meta": {
        "anchor_ovr": 63,
        "derived_ovr": 63.1,
        "drift": 0.1,
        "role_profile": "DM80+CM20",
        "scale": "FM 1-20 ölçeğinde üretilip ×5 ile 1-99 ölçeğine çevrildi",
        "method": "arketip + yaş/boy düzeltmesi + deterministik gürültü; OVR çapasına uzlaştırıldı; üst uç sıkıştırması; TUR-2 gerçeklik kalibrasyonu: karakter statları (agresiflik/liderlik/cesaret) OVR yerine mutlak tabanda, mental/fiziksel ikincil statlar OVR eğimiyle düşürüldü"
      }
    },
    "potential": 64,
    "potential_detail": {
      "age": 28,
      "method": "fm_pa",
      "fm_pa": 114,
      "fm_pa_calibrated": 67.5,
      "age_factor": 0.15,
      "growth": 0.7,
      "kaynak": "FM26 (FMInside/sortitoutsi) PA"
    },
    "playstyles": {
      "rozetler": [],
      "fc_abilities": {
        "skill_moves": 2,
        "weak_foot": 3,
        "foot": "Right",
        "kaynak": "takım sayfası (EA FC 27)"
      }
    },
    "specialist_roles": [
      {
        "role": "Yıkıcı Ön Libero",
        "fm_role": "Ball-Winning Midfielder",
        "uyum": 65,
        "pozisyonlar": [
          "CDM"
        ],
        "aciklama": "Top kapma ve pres düzenlemesinde uzman",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      },
      {
        "role": "Çapa",
        "fm_role": "Anchor Man",
        "uyum": 64,
        "pozisyonlar": [
          "CDM"
        ],
        "aciklama": "Savunma önünde sabit durur, dengeyi korur",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      },
      {
        "role": "Kutu-Kutuya Orta Saha",
        "fm_role": "Box-to-Box Midfielder",
        "uyum": 64,
        "pozisyonlar": [
          "CDM",
          "CM"
        ],
        "aciklama": "İki yönde de sahayı baştan sona koşar",
        "kaynak": "çıkarım (FM rol taksonomisi + statlar)"
      }
    ],
    "gizli_statlar": {
      "profesyonellik": 54,
      "uyum": 65,
      "baski_direnci": 57,
      "sadakat": 55,
      "aciklama": "FM tarzı gizli özellikler — oyuncunun yeteneğiyle (OVR) ölçeklenmez; karakter/karar özellikleridir",
      "yontem": "deterministik (tohum = oyuncu ID); sinyaller: yaş, kulüpte yıl, sezon dakikası, uyruk (yurt dışı), kariyer kulüp sayısı",
      "olcek": "FM 1-20 × 5 → 1-99",
      "tanimlar": {
        "profesyonellik": "Antrenmana ve hayat tarzına profesyonel yaklaşım; düşükse gelişim yavaşlar",
        "uyum": "Yeni kulüp/şehir/ülkeye uyum sağlama hızı",
        "baski_direnci": "Önemli maçlarda ve yüksek baskı altında performansını koruma",
        "sadakat": "Kulübüne bağlılık; transfer tekliflerine karşı direnç"
      }
    },
    "transfer_update": "serbest oyuncu (takımsız) — 06.09.2026 tarihinde Gençlerbirliği kulübünden ayrıldı; takım alanı boş bırakıldı"
  }
];
