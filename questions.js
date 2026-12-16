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
  sinf8: [
    P("O'zbekiston Respublikasi Konstitutsiyasi qachon qabul qilingan?", "Ózbekstan Respublikası Konstitutsiyası qashan qabıllanǵan?",
      [["1992-yil 8-dekabr", "1992-jıl 8-dekabr"], ["1991-yil 1-sentabr", "1991-jıl 1-sentyabr"], ["1995-yil 8-dekabr", "1995-jıl 8-dekabr"], ["1990-yil 20-iyun", "1990-jıl 20-iyun"]], 0,
      "Konstitutsiya 1992-yil 8-dekabrda qabul qilingan va shu kun Konstitutsiya kuni sifatida nishonlanadi.", "Konstitutsiya 1992-jıl 8-dekabrde qabıllanǵan hám sol kún Konstitutsiya kúni retinde belgilenedi."),
    P("Davlat ramzlari qaysilar?", "Mámleketlik simvollar qaysılar?",
      [["Bayroq, gerb va madhiya", "Bayraq, gerb hám gimn"], ["Bayroq, gerb va pul birligi", "Bayraq, gerb hám pul birligi"], ["Bayroq, madhiya va poytaxt", "Bayraq, gimn hám paytaxt"], ["Gerb, madhiya va davlat tili", "Gerb, gimn hám mámleketlik til"]], 0,
      "Davlat ramzlari: davlat bayrog'i, davlat gerbi va davlat madhiyasi.", "Mámleketlik simvollar: mámleketlik bayraq, gerb hám gimn."),
    P("Davlat hokimiyati qaysi uch tarmoqqa bo'linadi?", "Mámleketlik hákimiyat qaysı úsh tarawǵa bólinedi?",
      [["Qonun chiqaruvchi, ijro etuvchi va sud", "Nızam shıǵarıwshı, atqarıwshı hám sud"], ["Qonun chiqaruvchi, harbiy va sud", "Nızam shıǵarıwshı, áskeriy hám sud"], ["Ijro etuvchi, moliyaviy va sud", "Atqarıwshı, finanslıq hám sud"], ["Siyosiy, iqtisodiy va ijtimoiy", "Siyasiy, ekonomikalıq hám sociallıq"]], 0,
      "Hokimiyat bo'linishi tamoyiliga ko'ra davlat hokimiyati qonun chiqaruvchi, ijro etuvchi va sud tarmoqlariga bo'linadi.", "Hákimiyat bólinisi principine kóre mámleketlik hákimiyat nızam shıǵarıwshı, atqarıwshı hám sud tarawlarına bólinedi."),
    P("Saylov huquqiga ega bo'lish uchun fuqaro necha yoshga to'lgan bo'lishi kerak?", "Saylaw huqıqına iye bolıw ushın puqara neshe jasqa tolǵan bolıwı kerek?",
      [["18 yosh", "18 jas"], ["16 yosh", "16 jas"], ["21 yosh", "21 jas"], ["25 yosh", "25 jas"]], 0,
      "Saylash huquqi 18 yoshga to'lgan fuqarolarga beriladi.", "Saylaw huqıqı 18 jasqa tolǵan puqaralarǵa beriledi.")
  ],
  sinf9: [
    P("Oliy Majlis qaysi palatalardan iborat?", "Oliy Majlis qaysı palatalardan ibarat?",
      [["Senat va Qonunchilik palatasi", "Senat hám Nızamshılıq palatası"], ["Senat va Davlat Kengashi", "Senat hám Mámleketlik Keńes"], ["Qonunchilik palatasi va Vazirlar Mahkamasi", "Nızamshılıq palatası hám Ministrler Kabineti"], ["Xalq majlisi va Senat", "Xalıq májilisi hám Senat"]], 0,
      "Oliy Majlis ikki palatadan iborat: Senat va Qonunchilik palatasi.", "Oliy Majlis eki palatadan ibarat: Senat hám Nızamshılıq palatası."),
    P("O'zbekistonda davlat tili qaysi?", "Ózbekstanda mámleketlik til qaysı?",
      [["O'zbek tili", "Ózbek tili"], ["Rus tili", "Rus tili"], ["Ingliz tili", "Ingliz tili"], ["Fors tili", "Parsı tili"]], 0,
      "Davlat tili o'zbek tilidir. Qoraqalpog'iston Respublikasida qoraqalpoq tili ham davlat tili hisoblanadi.", "Mámleketlik til ózbek tili. Qaraqalpaqstan Respublikasında qaraqalpaq tili de mámleketlik til esaplanadı."),
    P("Qoraqalpog'iston Respublikasi O'zbekiston tarkibida qanday maqomga ega?", "Qaraqalpaqstan Respublikası Ózbekstan quramında qanday statusqa iye?",
      [["Suveren respublika", "Suveren respublika"], ["Oddiy viloyat", "Ápiwayı wálayat"], ["Mustaqil davlat", "Ǵárezsiz mámleket"], ["Avtonom shahar", "Avtonom qala"]], 0,
      "Konstitutsiyaga ko'ra Qoraqalpog'iston Respublikasi O'zbekiston tarkibidagi suveren respublikadir.", "Konstitutsiyaǵa kóre Qaraqalpaqstan Respublikası Ózbekstan quramındaǵı suveren respublika."),
    P("Aybsizlik prezumpsiyasi nimani anglatadi?", "Ayıpsızlıq prezumpciyası ne ańlatadı?",
      [["Sud hukmisiz hech kim aybdor deb topilmaydi", "Sud húkimisiz hesh kim ayıplı dep tabılmaydı"], ["Har bir gumon qilingan shaxs aybdor hisoblanadi", "Hár bir gúman etilgen shaxs ayıplı esaplanadı"], ["Aybsizligini gumon qilingan shaxs isbotlaydi", "Ayıpsızlıǵın gúman etilgen shaxs dálilleydi"], ["Faqat politsiya aybdorlikni belgilaydi", "Tek polkiciya ayıplılıqtı belgileydi"]], 0,
      "Shaxs sud hukmi qonuniy kuchga kirmaguncha aybdor hisoblanmaydi.", "Shaxs sud húkimi nızamlı kúshke kirmegenshe ayıplı esaplanbaydı.")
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
