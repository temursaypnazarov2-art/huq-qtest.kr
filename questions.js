// Huquq fanidan savollar bazasi (ikki tilda: uz - o'zbekcha, kk - qaraqalpaqsha).
//
// Yangi savol qo'shish uchun kerakli mavzu ichiga quyidagi obyektni qo'shing:
//   q: { uz: "Savol", kk: "Soraw" }
//   o: [ { uz: "Variant", kk: "Variant" }, ... ]   (4 ta variant)
//   a: to'g'ri javobning indeksi (0 dan boshlanadi; ilovada variantlar avtomatik aralashtiriladi)
//   e: { uz: "Izoh", kk: "Túsindirme" }
//
// Qaraqalpaqcha matnlarni qaraqalpoq tilini biladigan mutaxassis tekshirib chiqishi tavsiya etiladi.

// Bo'limlar: "topics" ichida mavzu id'lari turadi (ular quyidagi TOPICS ro'yxatida).
window.SECTIONS = [
  {
    id: "attestatsiya", icon: "clipcheck",
    title: { uz: "Attestatsiyaga tayyorlanish", kk: "Attestatsiyaǵa tayarlanıw" },
    desc: { uz: "Darslik mavzulari bo'yicha savollar", kk: "Sabaqlıq temaları boyınsha sorawlar" },
    topics: ["sinf8", "sinf9", "sinf10", "sinf11"]
  },
  {
    id: "sertifikat", icon: "award",
    title: { uz: "Milliy sertifikat imtihoniga tayyorgarlik", kk: "Milliy sertifikat imtixanına tayarlıq" },
    desc: { uz: "Mavzular bo'yicha savollar", kk: "Temalar boyınsha sorawlar" },
    topics: ["nazariya", "konst", "fuqaro", "jinoyat", "mehnat"]
  }
];

window.TOPICS = [
  // PULLIK darsliklar (paid: true). Ularning savollari bu faylda EMAS, Firestore bazasida
  // turadi (botga Word fayl yuborib kiritiladi) va to'lov tasdiqlangach Firebase orqali foydalanuvchiga beriladi.
  // num: kartada belgi o'rniga chiqadigan katta raqam (sinf).
  // soon: boshlang'ich qiymat. Blokda savol bor-yo'qligini bot bazadan aytib turadi, uni qo'lda o'zgartirish shart emas.
  { id: "sinf8", title: { uz: "8-sinf huquq darsligi", kk: "8-klass huqıq sabaqlıǵı" }, num: 8, icon: "book", paid: true },
  { id: "sinf9", title: { uz: "9-sinf huquq darsligi", kk: "9-klass huqıq sabaqlıǵı" }, num: 9, icon: "book", paid: true, soon: true },
  { id: "sinf10", title: { uz: "10-sinf huquq darsligi", kk: "10-klass huqıq sabaqlıǵı" }, num: 10, icon: "book", paid: true, soon: true },
  { id: "sinf11", title: { uz: "11-sinf huquq darsligi", kk: "11-klass huqıq sabaqlıǵı" }, num: 11, icon: "book", paid: true, soon: true },
  // Sovg'a testi: sotilmaydi, 3 ta do'st taklif qilganga bot o'zi ochadi (savollari sovga.json da, faqat bot papkasida)
  { id: "sovga", title: { uz: "Sovg'a testi", kk: "Sawǵa testi" }, icon: "gift", paid: true, gift: true },
  // Umumiy mavzular
  { id: "nazariya", title: { uz: "Davlat va huquq asoslari", kk: "Mámleket hám huqıq tiykarları" }, icon: "scales" },
  { id: "konst", title: { uz: "Konstitutsiyaviy huquq", kk: "Konstitutsiyalıq huqıq" }, icon: "doc" },
  { id: "fuqaro", title: { uz: "Fuqarolik huquqi", kk: "Puqaralıq huqıq" }, icon: "handshake" },
  { id: "jinoyat", title: { uz: "Jinoyat huquqi", kk: "Jinayat huqıqı" }, icon: "lock" },
  { id: "mehnat", title: { uz: "Mehnat huquqi", kk: "Miynet huqıqı" }, icon: "briefcase" }
];

window.QUESTIONS = {
  nazariya: [
    {
      q: { uz: "Huquqning eng muhim belgilaridan biri qaysi?", kk: "Huqıqtıń eń áhmiyetli belgilerinen biri qaysı?" },
      o: [
        { uz: "Umummajburiylik", kk: "Hámmege májbúriyligi" },
        { uz: "Ixtiyoriylik", kk: "Ixtiyarlıq" },
        { uz: "Faqat urf-odatga tayanish", kk: "Tek ádet-ǵurıplarǵa tayanıw" },
        { uz: "Faqat jamoatchilik fikri", kk: "Tek jámiyetlik pikir" }
      ],
      a: 0,
      e: { uz: "Huquq normalari davlat tomonidan o'rnatiladi yoki sanksiyalanadi va hamma uchun majburiydir.", kk: "Huqıq normaları mámleket tárepinen belgilenedi yamasa sanksiyalanadı hám hámme ushın májbúriy esaplanadı." }
    },
    {
      q: { uz: "Huquqiy munosabatning subyekti kim?", kk: "Huqıqıy qatnastıń subyekti kim?" },
      o: [
        { uz: "Huquq va majburiyatlar egasi bo'lgan shaxs", kk: "Huqıq hám májbúriyetlerge iye bolǵan shaxs" },
        { uz: "Faqat davlat organi", kk: "Tek mámleket organı" },
        { uz: "Faqat mulk", kk: "Tek múlik" },
        { uz: "Faqat sud", kk: "Tek sud" }
      ],
      a: 0,
      e: { uz: "Subyektlar: fuqarolar, tashkilotlar va davlat bo'lib, huquq va majburiyatlarning tashuvchisidir.", kk: "Subyektler: puqaralar, shólkemler hám mámleket bolıp, huqıq hám májbúriyetlerdiń iyesi esaplanadı." }
    },
    {
      q: { uz: "Qonunning yuridik kuchi qaysi hujjatdan past bo'ladi?", kk: "Nızamnıń yuridikalıq kúshi qaysı hújjetten tómen boladı?" },
      o: [
        { uz: "Konstitutsiyadan", kk: "Konstitutsiyadan" },
        { uz: "Hukumat qarorlaridan", kk: "Húkimet qararlarınan" },
        { uz: "Vazirlik buyrug'idan", kk: "Ministrlik buyrıǵınan" },
        { uz: "Hokim qarorlaridan", kk: "Hákim qararlarınan" }
      ],
      a: 0,
      e: { uz: "Konstitutsiya eng yuqori yuridik kuchga ega, boshqa barcha hujjatlar unga zid bo'lmasligi shart.", kk: "Konstitutsiya eń joqarı yuridikalıq kúshke iye, basqa barlıq hújjetler oǵan qarama-qarsı bolmawı shárt." }
    },
    {
      q: { uz: "Huquqbuzarlik nima?", kk: "Huqıqbuzarlıq degen ne?" },
      o: [
        { uz: "Huquqqa zid, aybli va jazolanadigan qilmish", kk: "Huqıqqa qarsı, ayıplı hám jazalanatuǵın is-háreket" },
        { uz: "Har qanday noxush hodisa", kk: "Hár qanday unamsız waqıya" },
        { uz: "Faqat jinoyat", kk: "Tek jinayat" },
        { uz: "Faqat ma'muriy jarima", kk: "Tek ákimshilik jarıyma" }
      ],
      a: 0,
      e: { uz: "Huquqbuzarlik huquqqa xilof, ayblilik va javobgarlik bilan bog'liq qilmishdir.", kk: "Huqıqbuzarlıq huqıqqa qarsı, ayıplılıq hám juwapkershilik penen baylanıslı is-háreket." }
    }
  ],

  konst: [
    {
      q: { uz: "O'zbekiston Respublikasi Konstitutsiyasi qachon qabul qilingan?", kk: "Ózbekstan Respublikası Konstitutsiyası qashan qabıl etilgen?" },
      o: [
        { uz: "1992-yil 8-dekabr", kk: "1992-jıl 8-dekabr" },
        { uz: "1991-yil 31-avgust", kk: "1991-jıl 31-avgust" },
        { uz: "1995-yil 1-yanvar", kk: "1995-jıl 1-yanvar" },
        { uz: "1990-yil 20-iyun", kk: "1990-jıl 20-iyun" }
      ],
      a: 0,
      e: { uz: "Konstitutsiya 1992-yil 8-dekabrda qabul qilingan, shu sana Konstitutsiya kuni sifatida nishonlanadi.", kk: "Konstitutsiya 1992-jıl 8-dekabrde qabıl etilgen, usı sáne Konstitutsiya kúni retinde belgilenedi." }
    },
    {
      q: { uz: "O'zbekistonda davlat hokimiyati qanday prinsip asosida tashkil etiladi?", kk: "Ózbekstanda mámleketlik húkimet qanday princip tiykarında shólkemlestiriledi?" },
      o: [
        { uz: "Hokimiyatlar bo'linishi", kk: "Húkimetlerdiń bólisiwi" },
        { uz: "Hokimiyatning yagona markazga jamlanishi", kk: "Húkimettiń bir orayǵa jıynalıwı" },
        { uz: "Faqat ijro hokimiyati", kk: "Tek atqarıw húkimeti" },
        { uz: "Cheklanmagan hokimiyat", kk: "Sheklenbegen húkimet" }
      ],
      a: 0,
      e: { uz: "Qonun chiqaruvchi, ijro etuvchi va sud hokimiyatlari bir-biridan ajratilgan.", kk: "Nızam shıǵarıwshı, atqarıwshı hám sud húkimetleri bir-birinen ajıratılǵan." }
    },
    {
      q: { uz: "Fuqarolik huquq va erkinliklari kim tomonidan kafolatlanadi?", kk: "Puqaralıq huqıq hám erkinlikler kim tárepinen kepillendiriledi?" },
      o: [
        { uz: "Davlat", kk: "Mámleket" },
        { uz: "Faqat sud", kk: "Tek sud" },
        { uz: "Faqat prokuratura", kk: "Tek prokuratura" },
        { uz: "Faqat jamoat tashkilotlari", kk: "Tek jámiyetlik shólkemler" }
      ],
      a: 0,
      e: { uz: "Inson huquq va erkinliklarini hurmat qilish va himoyalash davlatning burchidir.", kk: "Insan huqıq hám erkinliklerin húrmet etiw hám qorǵaw mámlekettiń minneti." }
    },
    {
      q: { uz: "O'zbekiston Respublikasining davlat tili qaysi?", kk: "Ózbekstan Respublikasınıń mámleketlik tili qaysı?" },
      o: [
        { uz: "O'zbek tili", kk: "Ózbek tili" },
        { uz: "Rus tili", kk: "Rus tili" },
        { uz: "Ingliz tili", kk: "Ingliz tili" },
        { uz: "Qoraqalpoq tili", kk: "Qaraqalpaq tili" }
      ],
      a: 0,
      e: { uz: "O'zbek tili davlat tili hisoblanadi, Qoraqalpog'iston hududida qoraqalpoq tili ham davlat tilidir.", kk: "Ózbek tili mámleketlik til esaplanadı, Qaraqalpaqstan aymaǵında qaraqalpaq tili de mámleketlik til." }
    }
  ],

  fuqaro: [
    {
      q: { uz: "Jismoniy shaxsning huquq layoqati qachon vujudga keladi?", kk: "Jismoniy shaxstıń huqıq qábileti qashan payda boladı?" },
      o: [
        { uz: "Tug'ilgan paytdan", kk: "Tuwılǵan waqıttan" },
        { uz: "18 yoshdan", kk: "18 jastan" },
        { uz: "16 yoshdan", kk: "16 jastan" },
        { uz: "Nikohdan so'ng", kk: "Neke qıyılǵannan keyin" }
      ],
      a: 0,
      e: { uz: "Huquq layoqati tug'ilgan paytdan boshlanadi va vafot etish bilan tugaydi.", kk: "Huqıq qábileti tuwılǵan waqıttan baslanadı hám qaytıs bolıw menen tamamlanadı." }
    },
    {
      q: { uz: "Muomala layoqati to'liq hajmda qachondan boshlanadi?", kk: "Háreket qábileti tolıq kólemde qashan baslanadı?" },
      o: [
        { uz: "18 yoshdan", kk: "18 jastan" },
        { uz: "14 yoshdan", kk: "14 jastan" },
        { uz: "16 yoshdan", kk: "16 jastan" },
        { uz: "21 yoshdan", kk: "21 jastan" }
      ],
      a: 0,
      e: { uz: "Voyaga yetgan, ya'ni 18 yoshga to'lgan fuqaro to'liq muomala layoqatiga ega bo'ladi.", kk: "Kámeletke tolǵan, yaǵnıy 18 jasqa tolǵan puqara tolıq háreket qábiletine iye boladı." }
    },
    {
      q: { uz: "Shartnoma tuzishning umumiy shartlaridan biri qaysi?", kk: "Shártnama dúziwdiń ulıwma shártlerinen biri qaysı?" },
      o: [
        { uz: "Tomonlarning erkin irodasi", kk: "Tárepleriń erkin erki" },
        { uz: "Faqat yozma shakl", kk: "Tek jazba forma" },
        { uz: "Albatta notarial tasdiq", kk: "Májbúriy túrde notarial tastıyıqlaw" },
        { uz: "Davlat ruxsati", kk: "Mámleket ruxsatı" }
      ],
      a: 0,
      e: { uz: "Shartnoma tomonlarning erkin va mos irodasiga asoslanadi.", kk: "Shártnama tárepleriń erkin hám óz-ara kelisken erkine tiykarlanadı." }
    },
    {
      q: { uz: "Mulk huquqi tarkibiga nima kiradi?", kk: "Múlik huqıqı quramına ne kiredi?" },
      o: [
        { uz: "Egalik qilish, foydalanish va tasarruf etish", kk: "Iyelik etiw, paydalanıw hám tasarrıf etiw" },
        { uz: "Faqat foydalanish", kk: "Tek paydalanıw" },
        { uz: "Faqat egalik qilish", kk: "Tek iyelik etiw" },
        { uz: "Faqat sotish", kk: "Tek satıw" }
      ],
      a: 0,
      e: { uz: "Mulkdorning uch vakolati: egalik qilish, foydalanish va tasarruf etish.", kk: "Múlik iyesiniń úsh ókilligi: iyelik etiw, paydalanıw hám tasarrıf etiw." }
    }
  ],

  jinoyat: [
    {
      q: { uz: "Jinoyat huquqida javobgarlikning asosi nima?", kk: "Jinayat huqıqında juwapkershiliktiń tiykarı ne?" },
      o: [
        { uz: "Jinoyat tarkibining mavjudligi", kk: "Jinayat quramınıń bar bolıwı" },
        { uz: "Shubha", kk: "Gúman" },
        { uz: "Jamoatchilik fikri", kk: "Jámiyetlik pikir" },
        { uz: "Faqat zarar yetishi", kk: "Tek zıyan jetiwi" }
      ],
      a: 0,
      e: { uz: "Javobgarlik qilmishda jinoyat tarkibi (obyekt, obyektiv tomon, subyekt, subyektiv tomon) bo'lgandagina yuzaga keladi.", kk: "Juwapkershilik is-háreketde jinayat quramı (obyekt, obyektiv tárep, subyekt, subyektiv tárep) bar bolǵanda ǵana payda boladı." }
    },
    {
      q: { uz: "Jinoyat tarkibining elementlari nechta?", kk: "Jinayat quramınıń elementleri neshew?" },
      o: [
        { uz: "4 ta", kk: "4 ew" },
        { uz: "2 ta", kk: "2 ew" },
        { uz: "3 ta", kk: "3 ew" },
        { uz: "5 ta", kk: "5 ew" }
      ],
      a: 0,
      e: { uz: "Jinoyat obyekti, obyektiv tomoni, subyekti va subyektiv tomoni.", kk: "Jinayat obyekti, obyektiv tárepi, subyekti hám subyektiv tárepi." }
    },
    {
      q: { uz: "Zarurat holatida zarar yetkazish qachon jinoyat hisoblanmaydi?", kk: "Zárúrlik jaǵdayında zıyan jetkeriw qashan jinayat esaplanbaydı?" },
      o: [
        { uz: "Xavfni boshqa yo'l bilan bartaraf etib bo'lmaganda va zarar yo'l qo'yilmaganidan kam bo'lganda", kk: "Qáwipti basqa jol menen bartaraf etip bolmaǵanda hám jetkerilgen zıyan jol qoyılmaǵan zıyannan az bolǵanda" },
        { uz: "Har doim", kk: "Hámme waqıt" },
        { uz: "Hech qachon", kk: "Hesh qashan" },
        { uz: "Faqat mulkka zarar bo'lganda", kk: "Tek múlikke zıyan bolǵanda" }
      ],
      a: 0,
      e: { uz: "Zarurat holati javobgarlikni istisno qiladigan holat bo'lib, qat'iy shartlarga bog'liq.", kk: "Zárúrlik jaǵdayı juwapkershilikti joq etetuǵın jaǵday bolıp, qatań shártlerge baylanıslı." }
    },
    {
      q: { uz: "Aybdorlik shakllari qaysilar?", kk: "Ayıplılıq formaları qaysılar?" },
      o: [
        { uz: "Qasd va ehtiyotsizlik", kk: "Qasıt hám abaysızlıq" },
        { uz: "Faqat qasd", kk: "Tek qasıt" },
        { uz: "Faqat ehtiyotsizlik", kk: "Tek abaysızlıq" },
        { uz: "Tasodif va qasd", kk: "Tosattan hám qasıt" }
      ],
      a: 0,
      e: { uz: "Jinoyat huquqida ayb ikki shaklda: qasddan va ehtiyotsizlik oqibatida sodir etiladi.", kk: "Jinayat huqıqında ayıp eki formada: qasıtlap hám abaysızlıq nátiyjesinde isleniledi." }
    }
  ],

  mehnat: [
    {
      q: { uz: "Mehnat shartnomasi tomonlari kimlar?", kk: "Miynet shártnamasınıń tárepleri kimler?" },
      o: [
        { uz: "Xodim va ish beruvchi", kk: "Xızmetker hám jumıs beriwshi" },
        { uz: "Xodim va davlat", kk: "Xızmetker hám mámleket" },
        { uz: "Ikki ish beruvchi", kk: "Eki jumıs beriwshi" },
        { uz: "Xodim va sud", kk: "Xızmetker hám sud" }
      ],
      a: 0,
      e: { uz: "Mehnat shartnomasi xodim bilan ish beruvchi o'rtasidagi kelishuvdir.", kk: "Miynet shártnaması xızmetker menen jumıs beriwshi arasındaǵı kelisim." }
    },
    {
      q: { uz: "Xodim ishga qabul qilinganda dastlab nima tuziladi?", kk: "Xızmetker jumısqa qabıllanǵanda dáslep ne dúziledi?" },
      o: [
        { uz: "Mehnat shartnomasi", kk: "Miynet shártnaması" },
        { uz: "Fuqarolik shartnomasi", kk: "Puqaralıq shártnama" },
        { uz: "Ijara shartnomasi", kk: "Ijara shártnaması" },
        { uz: "Sovg'a shartnomasi", kk: "Sıylıq shártnaması" }
      ],
      a: 0,
      e: { uz: "Mehnat munosabatlari mehnat shartnomasi tuzilishi bilan rasmiylashtiriladi.", kk: "Miynet qatnasları miynet shártnaması dúziliwi menen rásmiylestiriledi." }
    },
    {
      q: { uz: "Dam olish huquqi nimani o'z ichiga oladi?", kk: "Dem alıw huqıqı neni óz ishine aladı?" },
      o: [
        { uz: "Dam olish kunlari va yillik ta'til", kk: "Dem alıw kúnleri hám jıllıq ruxsat" },
        { uz: "Faqat bayram kunlari", kk: "Tek mereke kúnleri" },
        { uz: "Faqat ta'til", kk: "Tek ruxsat" },
        { uz: "Hech qanday kafolat yo'q", kk: "Hesh qanday kepillik joq" }
      ],
      a: 0,
      e: { uz: "Xodimlarga dam olish kunlari, bayramlar va haq to'lanadigan yillik mehnat ta'tili kafolatlanadi.", kk: "Xızmetkerlerge dem alıw kúnleri, merekeler hám haqı tólenetuǵın jıllıq miynet ruxsatı kepillendiriledi." }
    }
  ]
};

// ====== Pullik bloklar uchun BEPUL SINOV savollari (3-5 ta) ======
// To'lashdan oldin ochiq ko'rsatiladi. DIQQAT: bular umumiy konstitutsiyaviy bilimga asoslangan NAMUNA savollar.
// Har bir blok uchun ularni shu darslikdan olingan savollar bilan almashtirish tavsiya etiladi.
// Qoraqalpoqcha matnlarni ham tekshirib chiqing.
function P(qu, qk, opts, a, eu, ek) {
  return { q: { uz: qu, kk: qk }, o: opts.map(function (x) { return { uz: x[0], kk: x[1] }; }), a: a, e: { uz: eu, kk: ek } };
}
window.PREVIEW = {
  // Bular ilovada hammaga ochiq. Blokdagi savollarni bu yerga ko'chirmang, faqat shu uslubdagi yangi savol yozing.
  sinf8: [
    P("Bitta telefon to'rt xil usulda qo'lga kiritildi. Har bir holatni jinoyat turi bilan moslashtiring.\n1) sumkadan sezdirmay olindi;\n2) hammaning ko'zi oldida qo'ldan yulib qochildi;\n3) «bir daqiqa qo'ng'iroq qilay» deb aldab olindi;\n4) pichoq o'qtalib tortib olindi;\na) bosqinchilik;\nb) o'g'rilik;\nc) firibgarlik;\nd) talonchilik.",
      "Bir telefon tórt túrli usılda qolǵa kirgizildi. Hár bir jaǵdaydı jınayat túri menen sáykeslendiriń.\n1) sumkadan bildirmey alındı;\n2) hámmeniń kóz aldında qoldan julıp qashıldı;\n3) «bir minut qońıraw eteyin» dep aldap alındı;\n4) pıshaq kózep tartıp alındı;\na) basqınshılıq;\nb) urlıq;\nc) alayaqlıq;\nd) talawshılıq.",
      [["1-d, 2-b, 3-c, 4-a", "1-d, 2-b, 3-c, 4-a"], ["1-b, 2-a, 3-c, 4-d", "1-b, 2-a, 3-c, 4-d"], ["1-b, 2-d, 3-c, 4-a", "1-b, 2-d, 3-c, 4-a"], ["1-c, 2-d, 3-b, 4-a", "1-c, 2-d, 3-b, 4-a"]], 2,
      "Hal qiluvchi belgi — usul: yashirin, ochiq, aldash yoki hayot uchun xavfli tahdid. «Pichoq» bo'lsa, talonchilik emas, bosqinchilik (122-123-bet).",
      "Sheshiwshi belgi — usıl: jasırın, ashıq, aldaw yamasa ómir ushın qáwipli qorqıtıw. «Pıshaq» bolsa, talawshılıq emes, basqınshılıq (122-123-bet)."),
    P("Bitta yong'in, to'rt xil ayb. Har safar qo'shnining ombori yondi, lekin Karimning ichki holati boshqacha edi. Moslashtiring.\n1) o'ch olish uchun omborni o'zi yoqdi;\n2) xashagini yoqdi, olov yetishini bildi: «menga baribir»;\n3) xashagini yoqdi, xavfni bildi: «tajribam bor, yetkazmayman»;\n4) gulxanni o'chirmay ketdi, xavf xayoliga ham kelmadi;\na) beparvolik;\nb) to'g'ri qasd;\nc) o'z-o'ziga ishonish;\nd) egri qasd.",
      "Bir órt, tórt túrli ayıp. Hár saparı qońsınıń qoyması jandı, biraq Karimniń ishki halatı basqasha edi. Sáykeslendiriń.\n1) ósh alıw ushın qoymanı ózi jaqtı;\n2) pishenin jaqtı, ottıń jetetuǵının bildi: «maǵan báribir»;\n3) pishenin jaqtı, qáwipti bildi: «tájiriybem bar, jetkermeymen»;\n4) gúlxandı óshirmey ketti, qáwip oyına da kelmedi;\na) biyparwalıq;\nb) tuwra qast;\nc) ózine-ózi iseniw;\nd) egri qast.",
      [["1-b, 2-d, 3-c, 4-a", "1-b, 2-d, 3-c, 4-a"], ["1-b, 2-c, 3-d, 4-a", "1-b, 2-c, 3-d, 4-a"], ["1-d, 2-b, 3-c, 4-a", "1-d, 2-b, 3-c, 4-a"], ["1-b, 2-d, 3-a, 4-c", "1-b, 2-d, 3-a, 4-c"]], 0,
      "2- va 3-holatda Karim xavfni bilgan. Farqi: birida oqibatga befarq, ikkinchisida bo'lmasligiga asossiz umid qilgan (74-bet).",
      "2- hám 3-jaǵdayda Karim qáwipti bilgen. Parqı: birinde aqıbetke biyparıq, ekinshisinde bolmawına tiykarsız úmit etken (74-bet)."),
    P("17 yoshli Dilnoza tikuvchilik sexini ochdi va emansipatsiya qilindi. To'g'ri fikrlarni aniqlang.\n1) mijozga yetkazgan zararni o'zi qoplaydi;\n2) endi boshqa bolaga vasiy bo'la oladi;\n3) shartnomalarni ota-onasining roziligisiz tuzadi;\n4) spirtli ichimlik iste'mol qilishga haqli bo'ladi;\n5) jinoyat qilsa, unga voyaga yetganlar jazosi qo'llanilmaydi.",
      "17 jaslı Dilnoza tigiwshilik cexin ashtı hám emansipaciya qılındı. Durıs pikirlerdi anıqlań.\n1) qarıydarǵa jetkergen zıyandı ózi qaplaydı;\n2) endi basqa balaǵa qáwender bola aladı;\n3) shártnamalardı ata-anasınıń razılıǵısız dúzedi;\n4) spirtli ishimlik ishiwge haqılı boladı;\n5) jınayat islese, oǵan er jetkenler jazası qollanılmaydı.",
      [["1, 2, 3", "1, 2, 3"], ["1, 3, 5", "1, 3, 5"], ["2, 4, 5", "2, 4, 5"], ["1, 3, 4", "1, 3, 4"]], 1,
      "Emansipatsiya fuqarolik huquqida to'la layoqat beradi, lekin yosh bilan bog'liq taqiqlarni va jinoyat huquqidagi himoyani bekor qilmaydi (94-bet).",
      "Emansipaciya puqaralıq huqıqında tolıq qábilet beredi, biraq jasqa baylanıslı qadaǵanlardı hám jınayat huqıqındaǵı qorǵawdı biykar etpeydi (94-bet)."),
    P("Normani o'qing: «Agar haydovchi transport vositasini boshqarayotgan bo'lsa, telefondan foydalanishi mumkin emas, aks holda unga jarima solinadi». Qismlarini moslashtiring.\n1) «haydovchi transport vositasini boshqarayotgan bo'lsa»;\n2) «telefondan foydalanishi mumkin emas»;\n3) «unga jarima solinadi»;\na) sanksiya;\nb) gipoteza;\nc) dispozitsiya.",
      "Normanı oqıń: «Eger aydawshı transport quralın basqarıp atırǵan bolsa, telefonnan paydalanıwına bolmaydı, bolmasa oǵan járiyma salınadı». Bólimlerin sáykeslendiriń.\n1) «aydawshı transport quralın basqarıp atırǵan bolsa»;\n2) «telefonnan paydalanıwına bolmaydı»;\n3) «oǵan járiyma salınadı»;\na) sankciya;\nb) gipoteza;\nc) dispoziciya.",
      [["1-c, 2-b, 3-a", "1-c, 2-b, 3-a"], ["1-a, 2-c, 3-b", "1-a, 2-c, 3-b"], ["1-b, 2-a, 3-c", "1-b, 2-a, 3-c"], ["1-b, 2-c, 3-a", "1-b, 2-c, 3-a"]], 3,
      "Formula: agar … (gipoteza), shunday qil (dispozitsiya), aks holda … (sanksiya) (47-48-bet).",
      "Formula: eger … (gipoteza), usılay isle (dispoziciya), bolmasa … (sankciya) (47-48-bet)."),
    P("Shartli davlatda prezidentni xalq saylaydi va u ijro hokimiyatini boshqaradi. Har bir hududiy subyektning o'z konstitutsiyasi bor. Saylovda bir nechta partiya erkin raqobatlashadi. Davlat shaklini uchala mezon bo'yicha aniqlang.",
      "Shártli mámlekette prezidentti xalıq saylaydı hám ol atqarıwshı hákimiyattı basqaradı. Hár bir aymaqlıq subyekttiń óz konstituciyası bar. Saylawda bir neshe partiya erkin básekilesedi. Mámleket formasın úsh ólshem boyınsha anıqlań.",
      [["Parlamentar respublika, federativ davlat, demokratik tartibot", "Parlamentlik respublika, federativlik mámleket, demokratiyalıq tártip"], ["Prezidentlik respublikasi, unitar davlat, demokratik tartibot", "Prezidentlik respublika, unitar mámleket, demokratiyalıq tártip"], ["Prezidentlik respublikasi, federativ davlat, demokratik tartibot", "Prezidentlik respublika, federativlik mámleket, demokratiyalıq tártip"], ["Prezidentlik respublikasi, konfederatsiya, totalitar tartibot", "Prezidentlik respublika, konfederaciya, totalitar tártip"]], 2,
      "Uch savol bering: kim boshqaradi, hudud qanday tuzilgan, hokimiyat qanday usulda ishlaydi (25-29-bet).",
      "Úsh soraw beriń: kim basqaradı, aymaq qanday dúzilgen, hákimiyat qanday usılda isleydi (25-29-bet).")
  ],
  sinf9: [
    P("Besh tanish, besh vaziyat. Qaysilari O'zbekiston fuqaroligini yo'qotishi mumkin?\n1) Sardor uch yildan beri chet elda ishlaydi va konsullik hisobida turadi;\n2) Jasur chet davlat politsiyasiga xizmatga kirdi;\n3) Lola chet el fuqarosiga turmushga chiqdi;\n4) Botir o'z xohishi bilan chet davlat fuqaroligini oldi;\n5) Nodira chet elda o'qiydi.",
      "Bes tanıs, bes jaǵday. Qaysıları Ózbekstan puqaralıǵın joytıwı múmkin?\n1) Sardar úsh jıldan beri shet elde isleydi hám konsullıq esabında turadı;\n2) Jasur shet mámleket policiyasına xızmetke kirdi;\n3) Lola shet el puqarasına turmısqa shıqtı;\n4) Batır óz qálewi menen shet mámleket puqaralıǵın aldı;\n5) Nadira shet elde oqıydı.",
      [["1, 2", "1, 2"], ["3, 4", "3, 4"], ["2, 4", "2, 4"], ["2, 5", "2, 5"]], 2,
      "Chet elda yashash, o'qish yoki nikoh fuqarolikni tugatmaydi. Chet davlat huquqni muhofaza qiluvchi organiga xizmatga kirish va ixtiyoriy ravishda chet fuqarolikni olish esa asos bo'ladi (43-bet).",
      "Shet elde jasaw, oqıw yamasa neke puqaralıqtı tamamlamaydı. Shet mámleket huqıq qorǵaw organına xızmetke kiriw hám óz qálewi menen shet puqaralıqtı alıw bolsa tiykar boladı (43-bet)."),
    P("Kim qonuniy asosda ishga olingan?\n1) 16 yoshli Nodir umumiy tartibda;\n2) 15 yoshli Aziza onasining yozma roziligi bilan, darsdan bo'sh vaqtda yengil ishga;\n3) 12 yoshli Laylo faqat otasining roziligi bilan filmga;\n4) 13 yoshli Temur ota-onasining roziligi bilan qurilishga.",
      "Kim nızamlı tiykarda jumısqa alınǵan?\n1) 16 jaslı Nadir ulıwma tártipte;\n2) 15 jaslı Aziza anasınıń jazba razılıǵı menen, sabaqtan bos waqıtta jeńil jumısqa;\n3) 12 jaslı Layla tek ákesiniń razılıǵı menen filmge;\n4) 13 jaslı Temur ata-anasınıń razılıǵı menen qurılısqa.",
      [["1, 2", "1, 2"], ["1, 3", "1, 3"], ["2, 4", "2, 4"], ["1, 2, 3", "1, 2, 3"]], 0,
      "15 yoshga to'lmaganlar faqat ijodiy va sport faoliyatiga, ota-onaning ikkalasi roziligi hamda vasiylik va homiylik organi ruxsati bilan jalb qilinadi (72-bet).",
      "15 jasqa tolmaǵanlar tek dóretiwshilik hám sport iskerligine, ata-ananıń ekewiniń razılıǵı hám qáwenderlik hám ámengerlik organı ruqsatı menen tartıladı (72-bet)."),
    P("Kim kimni saylaydi yoki tayinlaydi? Moslashtiring.\n1) Qonunchilik palatasi deputatlari;\n2) Qonunchilik palatasi Spikeri;\n3) viloyat hokimi;\n4) tuman hokimi;\na) viloyat hokimi tayinlaydi;\nb) fuqarolar saylaydi;\nc) Prezident tayinlaydi;\nd) deputatlar o'z orasidan saylaydi.",
      "Kim kimdi saylaydı yamasa tayınlaydı? Sáykeslendiriń.\n1) Nızamshılıq palatası deputatları;\n2) Nızamshılıq palatası Spikeri;\n3) wálayat hákimi;\n4) rayon hákimi;\na) wálayat hákimi tayınlaydı;\nb) puqaralar saylaydı;\nc) Prezident tayınlaydı;\nd) deputatlar óz arasınan saylaydı.",
      [["1-d, 2-b, 3-c, 4-a", "1-d, 2-b, 3-c, 4-a"], ["1-b, 2-c, 3-d, 4-a", "1-b, 2-c, 3-d, 4-a"], ["1-b, 2-d, 3-a, 4-c", "1-b, 2-d, 3-a, 4-c"], ["1-b, 2-d, 3-c, 4-a", "1-b, 2-d, 3-c, 4-a"]], 3,
      "Tuman hokimini viloyat hokimi tayinlaydi, Kengash tasdiqlaydi (102, 115-bet).",
      "Rayon hákimin wálayat hákimi tayınlaydı, Keńes tastıyıqlaydı (102, 115-bet)."),
    P("Uch oila a'zosi ID-karta oldi: 6 oylik Ali, 12 yoshli Vali va 30 yoshli G'ani. Hujjatlarning amal qilish muddati to'g'ri ko'rsatilgan javobni toping.",
      "Úsh shańaraq aǵzası ID-karta aldı: 6 aylıq Ali, 12 jaslı Wali hám 30 jaslı Ǵani. Hújjetlerdiń ámel etiw múddeti durıs kórsetilgen juwaptı tabıń.",
      [["Ali – 5 yil, Vali – 5 yil, G'ani – 10 yil", "Ali – 5 jıl, Wali – 5 jıl, Ǵani – 10 jıl"], ["Ali – 2 yil, Vali – 5 yil, G'ani – 10 yil", "Ali – 2 jıl, Wali – 5 jıl, Ǵani – 10 jıl"], ["Ali – 2 yil, Vali – 10 yil, G'ani – 10 yil", "Ali – 2 jıl, Wali – 10 jıl, Ǵani – 10 jıl"], ["Ali – 2 yil, Vali – 5 yil, G'ani – muddatsiz", "Ali – 2 jıl, Wali – 5 jıl, Ǵani – múddetsiz"]], 1,
      "1 yoshgacha 2 yil, 16 yoshgacha 5 yil, 16 yoshdan 10 yil (41-bet).",
      "1 jasqa shekem 2 jıl, 16 jasqa shekem 5 jıl, 16 jastan 10 jıl (41-bet)."),
    P("Vazirlik buyruq chiqardi: «Xodimlarning idora ustidan sudga shikoyat qilishi taqiqlanadi». Buyruqqa huquqiy baho bering.",
      "Ministrlik buyrıq shıǵardı: «Xızmetkerlerdiń mákeme ústinen sudqa shaǵım etiwi qadaǵan etiledi». Buyrıqqa huqıqıy baha beriń.",
      [["Qonuniy, vazirlik o'z xodimlariga istalgan qoidani belgilay oladi", "Nızamlı, ministrlik óz xızmetkerlerine qálegen qaǵıydanı belgiley aladı"], ["Qonuniy, agar xodimlar buyruqqa rozi bo'lib imzo qo'ygan bo'lsa", "Nızamlı, eger xızmetkerler buyrıqqa razı bolıp qol qoyǵan bolsa"], ["Noqonuniy, u Konstitutsiyaga zid: har kim sudga shikoyat qilishga haqli", "Nızamsız, ol Konstituciyaǵa qarsı: hár kim sudqa shaǵım etiwge haqılı"], ["Noqonuniy, bunday buyruqni faqat tuman hokimi chiqarishi mumkin", "Nızamsız, bunday buyrıqtı tek rayon hákimi shıǵarıwı múmkin"]], 2,
      "Barcha hujjatlar Konstitutsiyaga mos bo'lishi shart, u oliy yuridik kuchga ega (24-25, 83-bet).",
      "Barlıq hújjetler Konstituciyaǵa sáykes bolıwı shárt, ol eń joqarı yuridikalıq kúshke iye (24-25, 83-bet).")
  ],
  sinf10: [
    P("Umumiy qoidaga ko'ra jinoiy javobgarlik necha yoshdan boshlanadi?", "Ulıwma qaǵıydaǵa kóre jınayat juwapkershiligi neshe jastan baslanadı?",
      [["16 yoshdan", "16 jastan"], ["14 yoshdan", "14 jastan"], ["18 yoshdan", "18 jastan"], ["12 yoshdan", "12 jastan"]], 0,
      "Umumiy qoidaga ko'ra jinoiy javobgarlik 16 yoshdan boshlanadi (ayrim og'ir jinoyatlar uchun 14 yoshdan).", "Ulıwma qaǵıydaǵa kóre jınayat juwapkershiligi 16 jastan baslanadı (ayırım awır jınayatlar ushın 14 jastan)."),
    P("Mehnat shartnomasi tuzish uchun umumiy yosh qancha?", "Miynet shártnaması dúziw ushın ulıwma jas qansha?",
      [["16 yosh", "16 jas"], ["14 yosh", "14 jas"], ["18 yosh", "18 jas"], ["20 yosh", "20 jas"]], 0,
      "Mehnat shartnomasi umumiy qoidaga ko'ra 16 yoshdan tuziladi.", "Miynet shártnaması ulıwma qaǵıydaǵa kóre 16 jastan dúziledi."),
    P("O'zbekiston Prezidenti necha yil muddatga saylanadi?", "Ózbekstan Prezidenti neshe jıl múddetke saylanadı?",
      [["7 yil", "7 jıl"], ["5 yil", "5 jıl"], ["4 yil", "4 jıl"], ["10 yil", "10 jıl"]], 0,
      "Prezident 7 yil muddatga saylanadi.", "Prezident 7 jıl múddetke saylanadı."),
    P("Sud hokimiyati qanday tamoyil asosida ishlaydi?", "Sud hákimiyatı qanday principke tiykarlanıp isleydi?",
      [["Qonun chiqaruvchi va ijro etuvchi hokimiyatdan mustaqil", "Nızam shıǵarıwshı hám atqarıwshı hákimiyattan ǵárezsiz"], ["Ijro etuvchi hokimiyatga bo'ysunadi", "Atqarıwshı hákimiyatqa baǵınadı"], ["Faqat hokim ko'rsatmasiga ko'ra", "Tek hákim kórsetpesine kóre"], ["Siyosiy partiyalar nazorati ostida", "Siyasiy partiyalar baqlawı astında"]], 0,
      "Sud hokimiyati qonun chiqaruvchi va ijro etuvchi hokimiyatdan mustaqil ravishda ish yuritadi.", "Sud hákimiyatı nızam shıǵarıwshı hám atqarıwshı hákimiyattan ǵárezsiz túrde is júrgizedi.")
  ],
  sinf11: [
    P("Mustaqillik kuni qaysi sanada nishonlanadi?", "Ǵárezsizlik kúni qaysı sánede belgilenedi?",
      [["1-sentabr", "1-sentyabr"], ["8-dekabr", "8-dekabr"], ["21-mart", "21-mart"], ["9-may", "9-may"]], 0,
      "Mustaqillik kuni har yili 1-sentabrda nishonlanadi.", "Ǵárezsizlik kúni hár jılı 1-sentyabrde belgilenedi."),
    P("Quyidagilardan qaysi biri fuqaroning konstitutsiyaviy burchi?", "Tómendegilerden qaysı biri puqaranıń konstitutsiyalıq minneti?",
      [["Qonunlarga rioya qilish va soliq to'lash", "Nızamlarǵa ámel etiw hám salıq tólew"], ["Dam olish huquqi", "Dem alıw huqıqı"], ["Ta'lim olish huquqi", "Bilim alıw huqıqı"], ["Mehnat qilish huquqi", "Miynet etiw huqıqı"]], 0,
      "Qonunlarga rioya qilish va qonuniy belgilangan soliqlarni to'lash har bir fuqaroning burchi. Qolganlari esa huquqlardir.", "Nızamlarǵa ámel etiw hám nızamlı belgilengen salıqlardı tólew hár bir puqaranıń minneti. Qalǵanları huqıqlar."),
    P("Oila kodeksiga ko'ra nikoh yoshi necha?", "Shańaraq kodeksine kóre nikah jası neshe?",
      [["18 yosh", "18 jas"], ["16 yosh", "16 jas"], ["20 yosh", "20 jas"], ["21 yosh", "21 jas"]], 0,
      "Nikoh yoshi erkaklar va ayollar uchun 18 yosh.", "Nikah jası erkekler hám hayallar ushın 18 jas."),
    P("Davlat umumiy o'rta ta'limni qanday kafolatlaydi?", "Mámleket ulıwma orta bilimdi qanday kepilleydi?",
      [["Bepul", "Biypul"], ["Faqat pullik asosda", "Tek pullı tiykarda"], ["Faqat shahar aholisi uchun", "Tek qala xalqı ushın"], ["Faqat tanlov asosida", "Tek saylaw tiykarında"]], 0,
      "Konstitutsiyaga ko'ra davlat umumiy ta'limning bepul bo'lishini kafolatlaydi.", "Konstitutsiyaǵa kóre mámleket ulıwma bilimniń biypul bolıwın kepilleydi.")
  ]
};
