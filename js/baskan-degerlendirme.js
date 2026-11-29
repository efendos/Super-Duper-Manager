/* Başkan değerlendirmeleri — 5 sonuç × 5 kulüp kişiliği × 10 varyasyon = 250 metin.
   Metinler 7 satırdır; placeholder'lar window.BASKAN_METINLERI.fill ile doldurulur. */
(function () {
  "use strict";

  var OUTCOMES = ["sampiyon", "beklenti_ustu", "beklenti_karsilandi", "beklenti_alti", "felaket"];
  var PERSONALITIES = ["vizyoner", "sabirli", "baskici", "ticari", "taraftar"];

  var OPENERS = [
    "Sayın {manager}, {season} sezonunu geride bıraktık. {club} yönetimi adına değerlendirmemizi paylaşıyorum.",
    "{manager}, {season} sezonunun muhasebesini yapmak için bir araya geldik. {club} için önemli bir dönemi tamamladık.",
    "{club} yönetim kurulu olarak {season} sezonunu masaya yatırdık. Sizinle açık konuşacağız {manager}.",
    "Sezonun son düdüğüyle birlikte {season} defterini kapatıyoruz. {manager}, bu mektup {club} camiasına hitaben yazıldı.",
    "{manager}, {club} olarak {season} sezonunu tamamladık. Yönetim olarak önce tabloya, sonra sahaya bakıyoruz.",
    "{season} sezonu geride kaldı; şimdi hesap verme ve geleceği planlama zamanı. {club} yönetimi adına konuşuyorum.",
    "Sayın {manager}, {club} camiası {season} sezonunu doldurdu. Bu mektupta ne gördüğümüzü ve ne beklediğimizi yazıyoruz.",
    "{manager}, {season} sezonu için {club} yönetiminin notları hazır. Önce sonucu, sonra süreci değerlendireceğiz.",
    "{club} yönetimi adına {season} sezonunun bilançosunu sunuyorum. {manager}, önümüzdeki dönem için net beklentilerimiz var.",
    "{manager}, {season} sezonunu tamamladığımız şu günlerde {club} yönetimi olarak sizinle bir değerlendirme yapmak istiyoruz."
  ];

  var ANGLES = [
    "Sezonun dönüm noktası, {champion} ile oynanan ve tabelayı belirleyen maç oldu.",
    "Taraftarın tribündeki desteği hiç azalmadı; bu camianın en büyük gücü sahadan bağımsız olarak devam ediyor.",
    "Kadro planlamasında genç oyunculara verilen rol, geleceğe dönük en önemli kazanım olarak öne çıktı.",
    "İç sahada alınan sonuçlarla deplasman performansı arasındaki fark, masamızdaki en önemli tartışma başlığıydı.",
    "Sezon başında belirlediğimiz hedef ile sahadaki gerçek arasındaki mesafe, yönetim olarak bizim için belirleyici oldu.",
    "Transfer döneminde yapılan hamlelerin kısa vadede etkisi sınırlı kaldı; orta vadeli planlamayı yeniden gözden geçireceğiz.",
    "Sakatlık dönemlerinde rotasyonun ne kadar kritik olduğunu bir kez daha gördük; kadro derinliği önceliğimiz olacak.",
    "Kulüp içindeki atmosfer ve teknik ekip ile yönetim arasındaki iletişim, sezon boyunca korunması gereken bir değer.",
    "Finansal disiplin ile sportif hedefler arasında kurduğumuz denge, gelecek sezonun da ana gündemi olacak.",
    "Sahadaki kimlik ve oyun karakteri, sonuçlardan bağımsız olarak her maçta aranan bir standart haline gelmeli."
  ];

  var CLOSERS = [
    "Saygılarımızla,\n{president}",
    "Yönetim kurulumuz adına,\n{president}",
    "Sevgi ve saygılarımızla,\n{president}",
    "Kulübümüz adına,\n{president}",
    "Saygılarımızla,\n{president} · {club} Başkanı",
    "Yönetim Kurulu adına,\n{president}",
    "Saygılarımızla,\n{president}",
    "Kulüp yönetimi adına,\n{president}",
    "Saygılarımızla,\n{president}",
    "Yönetim kurulumuz ve şahsım adına,\n{president}"
  ];

  var BODIES = {
    sampiyon: {
      vizyoner: [
        "{club} bu sezon yalnızca kazanmadı; oyun kimliğini ve altyapıdan gelen oyuncuları da büyüttü. {rank}. sıradan şampiyonluğa giden yol, uzun vadeli projemizin ilk büyük meyvesi.",
        "Şampiyonluk bir son değil, sürdürülebilir başarının başlangıcı. {points} puanlık performans, doğru planlamanın sahaya yansıdığını gösterdi.",
        "Genç oyunculara verilen şans ve doğru transferler, {club} modelinin ne kadar güçlü olduğunu ortaya koydu.",
        "Önümüzdeki sezon hedefimiz aynı oyun felsefesiyle Avrupa sahnesinde de kalıcı olmak. Kadroyu koruyup derinleştireceğiz."
      ],
      sabirli: [
        "{club} sabırla kurduğu yapının karşılığını şampiyonlukla aldı. Bu başarıda istikrarın ve doğru kararların payı büyük.",
        "{points} puan ve {wins} galibiyet, sezon boyunca korunan disiplinin sonucu. Takım hiçbir dönemde paniğe kapılmadı.",
        "Teknik ekip ve oyuncular arasındaki güven, zor günlerde bile bozulmadı; bu kültürü korumak en büyük önceliğimiz.",
        "Şampiyonluk kutlamasını hak ettik; ancak yarın yeni sezonun hazırlığı başlıyor. Aynı sabır ve emekle devam edeceğiz."
      ],
      baskici: [
        "{club} bu sezon şampiyon oldu; ancak yönetim olarak standardı daha yükseğe koyuyoruz. Şampiyonluk her sezon tekrarlanması gereken bir beklenti.",
        "{points} puan iyi bir tablo; yine de bazı maçlarda kaybedilen puanlar bu kulübün standardına yakışmadı.",
        "Şampiyonluk bize rahatlama değil, daha büyük sorumluluk getiriyor. Gelecek sezon daha dişli rakiplere karşı aynı iradeyi görmek istiyoruz.",
        "Kadronun korunması ve doğru takviyelerle bu başarının tesadüf olmadığını kanıtlamak zorundayız."
      ],
      ticari: [
        "{club} şampiyonluğu sportif olduğu kadar finansal bir başarıdır. Şampiyonluk gelirleri ve marka değeriyle birlikte doğru yatırım zeminini oluşturduk.",
        "{points} puanlık sezon, saha başarısının ticari hedeflerle uyumlu olduğunu gösterdi.",
        "Transfer politikamızda bonservis disiplinini koruduk; gelecek sezon da aynı dengeyi gözeterek kadroyu güçlendireceğiz.",
        "Şampiyonluk pastasından altyapıya ve tesise ayrılan pay, kulübün sürdürülebilir büyümesi için kritik."
      ],
      taraftar: [
        "{club} taraftarı bu şampiyonluğun gerçek mimarıdır. Her deplasmanda bile tribünleri dolduran bu camiaya teşekkür ediyoruz.",
        "{points} puanlık sezonun her anında hissettiğimiz destek, oyuncuların sahada bir adım fazla koşmasını sağladı.",
        "Şampiyonluk bu şehrin ve bu renklerin hak ettiği bir sonuçtu; şimdi kupayı birlikte kutlama zamanı.",
        "Gelecek sezon da tribünlerle takım arasındaki bağı daha da güçlendirmek istiyoruz. Bu birliktelik en büyük gücümüz."
      ]
    },
    beklenti_ustu: {
      vizyoner: [
        "{club} bu sezon beklentinin üzerine çıkarak {rank}. sırada tamamladı. Bu, doğru yatırım ve sabırlı planlamanın karşılığı.",
        "{points} puan, genç kadronun gelişim hızını ve teknik ekibin projesini doğruluyor.",
        "Hedefimiz her sezon bir basamak daha yukarı çıkmak; bu sonuç o yolculuğun sağlam bir adımı.",
        "Kadroya yapacağımız nokta takviyelerle bu ivmeyi kalıcı hale getireceğiz."
      ],
      sabirli: [
        "{club} sezon başında konuşulanın üzerinde bir performansla {rank}. sıraya ulaştı. Bu gelişim sabırlı çalışmanın eseri.",
        "{points} puan ve {wins} galibiyet, takımın doğru yönde ilerlediğini gösteriyor.",
        "Bazı dönemlerde dalgalanmalar yaşandı; ancak genel eğri yukarı doğru. Bu istikrarı korumak istiyoruz.",
        "Teknik ekibe ve oyunculara güveniyoruz; önümüzdeki sezon bu temelin üzerine koyacağız."
      ],
      baskici: [
        "{club} beklentinin üzerinde bitirdi; yine de {rank}. sıra bu kulübün nihai hedefi değil. Daha yükseğini istiyoruz.",
        "{points} puan iyi bir seviye; kritik maçlarda kaybedilen puanlar gelecek sezon telafi edilmeli.",
        "Bu performansı standart haline getirmek zorundayız; tek sezonluk yükseliş yeterli değil.",
        "Transfer ve kadro planlamasında daha iddialı olmamız gerektiğini düşünüyoruz."
      ],
      ticari: [
        "{club} beklentinin üzerinde bir sportif performansla {rank}. sıraya ulaştı; bu, kulübün marka değerine de olumlu yansıyacak.",
        "{points} puan, doğru maliyet yönetimiyle sportif başarının birlikte yürüyebileceğini gösterdi.",
        "Ödül ve yayın gelirleriyle birlikte kadroya yapacağımız yatırımın çerçevesi daha net.",
        "Sürdürülebilir büyüme için altyapı ve veri temelli transfer politikasını sürdüreceğiz."
      ],
      taraftar: [
        "{club} taraftarı bu sezon takımını hiç yalnız bırakmadı; beklentinin üzerindeki {rank}. sıra birlikte başarıldı.",
        "{points} puan, tribünlerin enerjisiyle sahaya yansıyan bir hikâyenin sonucu.",
        "Takımın gösterdiği karakter, bu camianın geleceğe daha umutla bakmasını sağladı.",
        "Önümüzdeki sezon daha büyük hedefler için yine tribünlerin gücüne ihtiyacımız var."
      ]
    },
    beklenti_karsilandi: {
      vizyoner: [
        "{club} sezonu {rank}. sırada tamamladı; bu, başlangıçta çizdiğimiz yol haritasıyla uyumlu bir sonuç.",
        "{points} puan, projenin temel taşlarının doğru çalıştığını gösteriyor. Şimdi bir sonraki aşamaya geçme zamanı.",
        "Genç oyuncuların gelişimi ve oyun kimliği, sonuçtan daha değerli kazanımlar olarak öne çıkıyor.",
        "Önümüzdeki sezon aynı çizgide ilerleyip kadroyu bir üst seviyeye taşımayı hedefliyoruz."
      ],
      sabirli: [
        "{club} beklentinin karşılığını verdi: {rank}. sıra ve {points} puan. Bu, istikrarlı bir sezonun sonucu.",
        "Takım zor dönemlerde dağılmadı; teknik ekibin sakin yönetimi bu sonuçta önemli pay sahibi.",
        "Bazı maçlarda daha fazlasını alabilirdik; ancak genel tablo hedefle uyumlu.",
        "Aynı sabır ve disiplinle önümüzdeki sezon bir adım daha ileri gitmek istiyoruz."
      ],
      baskici: [
        "{club} hedefini tuttu; {rank}. sıra ve {points} puan kabul edilebilir bir tablo. Ancak bu kulübün tavanı daha yüksek.",
        "Sezon içinde bazı gereksiz puan kayıpları yaşandı; gelecek sezon bu tür hatalara tahammülümüz olmayacak.",
        "Hedefi tutmak iyi başlangıç; şimdi bu seviyeyi aşıp zirveye yaklaşmak zorundayız.",
        "Kadro kalitesini artıracak transferlerle daha iddialı bir sezon bekliyoruz."
      ],
      ticari: [
        "{club} sportif hedefini tuttu; {rank}. sıra ve {points} puan, bütçe planlamamızla uyumlu bir sonuç.",
        "Kulübün mali disiplini korundu; bu, gelecek sezon daha sağlıklı yatırım yapmamıza imkân tanıyor.",
        "Transfer getirisi ve maaş dengesi açısından sezonu başarılı sayıyoruz.",
        "Önümüzdeki dönemde sportif ve ticari hedefleri birlikte büyütecek bir plan hazırlıyoruz."
      ],
      taraftar: [
        "{club} taraftarı bu sezon takımın arkasında durdu; {rank}. sıra ve {points} puan birlikte kazanıldı.",
        "Tribünlerin desteği, zor maçlarda takımın direncini ayakta tutan en önemli unsur oldu.",
        "Sezon genel olarak hedefle uyumlu geçti; yine de daha fazla coşku hak ediyoruz.",
        "Gelecek sezon daha büyük hedefler için yine bu tribünlere güveniyoruz."
      ]
    },
    beklenti_alti: {
      vizyoner: [
        "{club} sezonu {rank}. sırada tamamladı; bu, başlangıçtaki hedefin altında bir sonuç. Projeyi yeniden gözden geçireceğiz.",
        "{points} puan, planlanan gelişim eğrisinin gerisinde kaldı. Nedenlerini veriyle analiz ediyoruz.",
        "Genç oyuncuların gelişimi olumlu; ancak sonuçlara yansıması için sabır ve doğru takviye gerekiyor.",
        "Önümüzdeki sezon aynı hataları tekrarlamamak için kadro ve oyun planında net adımlar atacağız."
      ],
      sabirli: [
        "{club} bu sezon beklentinin altında kaldı; {rank}. sıra ve {points} puan istediğimiz seviyede değil.",
        "Zorlukların farkındayız; yine de panik yapmadan nedenleri analiz edip doğru çözümleri üretmeliyiz.",
        "Takımın gösterdiği çaba bazı maçlarda yeterliydi; ancak istikrar eksik kaldı.",
        "Teknik ekibe destek vermeye devam ediyoruz; önümüzdeki sezon toparlanma için birlikte çalışacağız."
      ],
      baskici: [
        "{club} için {rank}. sıra ve {points} puan kabul edilemez. Bu kulübün standardı çok daha yüksek.",
        "Sezon boyunca tekrarlanan hatalar ve gereksiz puan kayıpları yönetim olarak bizi memnun etmedi.",
        "Gereken dersleri çıkarmalı ve önümüzdeki sezon daha güçlü bir kadroyla sahaya çıkmalıyız.",
        "Teknik ekip ve oyuncular bu formayı taşımanın sorumluluğunu daha fazla hissetmeli."
      ],
      ticari: [
        "{club} sezonu {rank}. sırada tamamladı; bu sonuç sportif olduğu kadar ticari hedeflerimizi de olumsuz etkiledi.",
        "{points} puan, bütçe planlamasında öngördüğümüz gelir kalemlerinin bir kısmını riske attı.",
        "Kadro maliyeti ile sportif verim arasındaki dengeyi yeniden kurmamız gerekiyor.",
        "Önümüzdeki sezon daha verimli transfer politikası ve disiplinli harcama ile toparlanmayı hedefliyoruz."
      ],
      taraftar: [
        "{club} taraftarı bu sezon takımını yalnız bırakmadı; ancak {rank}. sıra ve {points} puan onların desteğine yakışmadı.",
        "Tribünlerin sabrı ve sevgisi bizim için çok değerli; bu sonucu onlara borçlu olduğumuzu biliyoruz.",
        "Takımın yeniden ayağa kalkması için taraftarla birlikte hareket etmek zorundayız.",
        "Önümüzdeki sezon daha güçlü bir takım ve daha fazla mücadele sözü veriyoruz."
      ]
    },
    felaket: {
      vizyoner: [
        "{club} için {rank}. sıra ve {points} puan kabul edilemez bir sonuç. Projenin tüm aşamalarını yeniden değerlendireceğiz.",
        "Sezon başındaki hedeflerle sahadaki tablo arasında büyük bir uçurum var; bunun nedenlerini açıkça ortaya koyacağız.",
        "Genç oyuncuların gelişimi tek olumlu başlık; ancak bu, kötü sonucu telafi etmeye yetmez.",
        "Kulübün uzun vadeli çıkarları için cesur kararlar alma zamanı. Gerekirse kadro ve teknik yapıda değişiklik yapacağız."
      ],
      sabirli: [
        "{club} bu sezon büyük bir hayal kırıklığı yaşadı; {rank}. sıra ve {points} puan hafızalardan silinmeyecek.",
        "Zor günlerde soğukkanlı kalmak önemli; ancak bu sonucu normalleştirmemiz mümkün değil.",
        "Nedenleri dikkatle inceleyip doğru adımları atacağız; aceleci kararlardan kaçınacağız.",
        "Camianın bize duyduğu güveni yeniden kazanmak için çok çalışmak zorundayız."
      ],
      baskici: [
        "{club} için {rank}. sıra ve {points} puan tam bir felaket. Bu sonucun sorumluları hesap verecek.",
        "Sezon boyunca gösterilen mücadele ve oyun bu formanın ağırlığını taşımaktan çok uzaktı.",
        "Gerekli kararları alma konusunda tereddüt etmeyeceğiz. Kulübün çıkarları her şeyin üstünde.",
        "Önümüzdeki sezon bu tablonun tekrarını görmek istemiyoruz; aksi halde daha sert adımlar gelir."
      ],
      ticari: [
        "{club} bu sezon sportif ve mali açıdan ağır bir bilanço ile kapandı; {rank}. sıra ve {points} puan kabul edilemez.",
        "Gelir kaybı ve marka değeri erozyonu, önümüzdeki dönemde daha sıkı bir mali disiplin gerektiriyor.",
        "Kadro maliyetini yeniden yapılandırmadan bu tablodan çıkmak mümkün değil.",
        "Yönetim olarak kulübü yeniden ayağa kaldıracak acil bir eylem planı hazırlıyoruz."
      ],
      taraftar: [
        "{club} taraftarı bu sezon en büyük desteği verdi; ancak {rank}. sıra ve {points} puan bu desteğe ihanet gibi.",
        "Tribünlerin üzüntüsünü ve öfkesini anlıyoruz; bu sonucun sorumluluğu yönetim ve teknik ekipte.",
        "Camianın yeniden kenetlenmesi için açık iletişim ve somut adımlar şart.",
        "Önümüzdeki sezon bu formayı hak eden bir takım kurmak için elimizden geleni yapacağız."
      ]
    }
  };

  function fill(text, data) {
    return String(text || "").replace(/\{(\w+)\}/g, function (m, key) {
      return data && data[key] != null ? String(data[key]) : m;
    });
  }

  var texts = {};
  OUTCOMES.forEach(function (outcome) {
    texts[outcome] = {};
    PERSONALITIES.forEach(function (personality) {
      var body = BODIES[outcome][personality];
      texts[outcome][personality] = [];
      for (var i = 0; i < 10; i++) {
        texts[outcome][personality].push([
          OPENERS[i],
          body[0], body[1], body[2], body[3],
          ANGLES[i],
          CLOSERS[i]
        ].join("\n"));
      }
    });
  });

  function validate() {
    var count = 0, bad = [];
    var dummy = {
      club: "Kulüp", manager: "Menajer", president: "Başkan", season: "2026-27",
      rank: 1, points: 70, played: 34, wins: 20, draws: 10, losses: 4,
      gf: 60, ga: 30, champion: "Şampiyon", target: 1, targetRank: 1,
      budget: "10M €", budgetDelta: "0", fanHappiness: 70, topScorer: "Oyuncu",
      topScorerGoals: 20, topAssist: "Oyuncu", topAssistAssists: 10,
      bestPlayer: "Oyuncu", bestRating: 7.5, youthPromotions: 2, cups: "Kupa"
    };
    OUTCOMES.forEach(function (outcome) {
      PERSONALITIES.forEach(function (personality) {
        texts[outcome][personality].forEach(function (text, i) {
          count++;
          var lines = text.split("\n").length;
          if (lines < 5 || lines > 10) bad.push(outcome + "/" + personality + "/" + i + ": " + lines);
          if (/\{[^}]+\}/.test(fill(text, dummy))) bad.push(outcome + "/" + personality + "/" + i + ": placeholder");
        });
      });
    });
    return { count: count, bad: bad };
  }

  window.BASKAN_METINLERI = {
    outcomes: OUTCOMES.slice(),
    personalities: PERSONALITIES.slice(),
    texts: texts,
    fill: fill,
    validate: validate,
    count: 250
  };
})();
