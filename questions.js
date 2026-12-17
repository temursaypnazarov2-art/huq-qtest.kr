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
    soon: true,  // yopiq, "Tez orada" deb turadi. Ochish uchun shu qatorni o'chiring (savollari saqlangan)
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

// Bepul mavzular: yangi odam birinchi shularni ishlaydi. Savollar attestatsiya uslubida: moslashtirish, to'g'ri fikrlar, vaziyat.
window.QUESTIONS = {
  nazariya: [
    P("Besh holatdan qaysilari yuridik hodisa, ya'ni odam irodasiga bog'liq emas?\n1) zilzila oqibatida sug'urtalangan uy buzildi;\n2) ota vasiyatnoma tuzdi;\n3) keksa odam kasallikdan vafot etdi;\n4) bola tug'ildi;\n5) haydovchi qizil chiroqda o'tib ketdi.",
      "Bes jaǵdaydan qaysıları yuridikalıq waqıya, yaǵnıy adam erkine baylanıslı emes?\n1) jer silkiniw aqıbetinde qamsızlandırılǵan úy buzıldı;\n2) ákesi wásiyatnama dúzdi;\n3) ǵarrı adam keselden qaytıs boldı;\n4) bala tuwıldı;\n5) aydawshı qızıl shıraqta ótip ketti.",
      [["1, 3, 4", "1, 3, 4"], ["1, 3, 5", "1, 3, 5"], ["1, 2, 3", "1, 2, 3"], ["1, 4, 5", "1, 4, 5"]], 0,
      "Vasiyatnoma tuzish va qizil chiroqda o'tish odamning harakati: birinchisi qonuniy, ikkinchisi noqonuniy.",
      "Wásiyatnama dúziw hám qızıl shıraqta ótiw adamnıń háreketi: birinshisi nızamlı, ekinshisi nızamsız."),
    P("Shartli davlatda taxt meros bo'lib o'tadi, lekin hukumatni parlament tuzadi va u parlament oldida javob beradi. Viloyatlarning o'z konstitutsiyasi yo'q. Bu qanday davlat?",
      "Shártli mámlekette taxt miyras bolıp ótedi, biraq húkimetti parlament dúzedi hám ol parlament aldında juwap beredi. Wálayatlardıń óz konstituciyası joq. Bul qanday mámleket?",
      [["Parlamentar monarxiya, unitar davlat", "Parlamentlik monarxiya, unitar mámleket"], ["Mutlaq monarxiya, unitar davlat", "Absolyut monarxiya, unitar mámleket"], ["Parlamentar respublika, unitar davlat", "Parlamentlik respublika, unitar mámleket"], ["Parlamentar monarxiya, federativ davlat", "Parlamentlik monarxiya, federativlik mámleket"]], 0,
      "Taxt merosi monarxiyani, hukumatning parlamentga hisobdorligi uning parlamentar turini bildiradi.",
      "Taxttıń miyras bolıwı monarxiyanı, húkimettiń parlamentke esap beriwi onıń parlamentlik túrin bildiredi."),
    P("Har bir holatni javobgarlik turi bilan moslashtiring.\n1) ishga sababsiz kelmagan xodimga hayfsan berildi;\n2) sindirgan vitrinasining pulini to'ladi;\n3) tezlikni oshirgani uchun jarima to'ladi;\n4) talonchilik uchun ozodlikdan mahrum etildi;\na) fuqarolik-huquqiy;\nb) jinoiy;\nc) intizomiy;\nd) ma'muriy.",
      "Hár bir jaǵdaydı juwapkershilik túri menen sáykeslendiriń.\n1) jumısqa sebepsiz kelmegen xızmetkerge sógis berildi;\n2) sındırǵan vitrinasınıń pulın tóledi;\n3) tezlikti asırǵanı ushın járiyma tóledi;\n4) talawshılıq ushın azatlıqtan ayırıldı;\na) puqaralıq-huqıqıy;\nb) jınayıy;\nc) intizamiy;\nd) hákimshilik.",
      [["1-c, 2-a, 3-d, 4-b", "1-c, 2-a, 3-d, 4-b"], ["1-d, 2-a, 3-c, 4-b", "1-d, 2-a, 3-c, 4-b"], ["1-c, 2-d, 3-a, 4-b", "1-c, 2-d, 3-a, 4-b"], ["1-a, 2-c, 3-d, 4-b", "1-a, 2-c, 3-d, 4-b"]], 0,
      "Jarima bilan zararni qoplash bir xil emas: jarima davlatga, zarar puli jabrlanganga to'lanadi.",
      "Járiyma menen zıyandı qaplaw birdey emes: járiyma mámleketke, zıyan pulı jábirlengenge tólenedi."),
    P("2019-yilda qabul qilingan qonun va 2025-yilda chiqqan vazirlik buyrug'i bitta masalani har xil hal qilyapti. Buyruq yangiroq va aynan shu soha uchun yozilgan. Qaysi biri qo'llanadi?",
      "2019-jılı qabıl etilgen nızam hám 2025-jılı shıqqan ministrlik buyrıǵı bir máseleni hár túrli sheship atır. Buyrıq jańaraq hám tap usı tarawǵa arnap jazılǵan. Qaysı biri qollanıladı?",
      [["Qonun, uning yuridik kuchi yuqori", "Nızam, onıń yuridikalıq kúshi joqarı"], ["Buyruq, u keyinroq qabul qilingan", "Buyrıq, ol keyinirek qabıl etilgen"], ["Buyruq, u aynan shu sohaga tegishli", "Buyrıq, ol tap usı tarawǵa tiyisli"], ["Hech qaysisi, yangi hujjat kutiladi", "Hesh qaysısı, jańa hújjet kútiledi"]], 0,
      "«Yangisi ustun» qoidasi yuridik kuchi teng hujjatlarga tegishli. Buyruq qonundan past turadi.",
      "«Jańası ústin» qaǵıydası yuridikalıq kúshi teń hújjetlerge tiyisli. Buyrıq nızamnan tómen turadı."),
    P("Anvar do'kondan velosiped oldi va kafolat talonini ham so'radi. Shu munosabatning elementlarini moslashtiring.\n1) Anvar va do'kon;\n2) velosiped;\n3) pul to'lash, tovar va talonni berish;\na) obyekt;\nb) mazmun;\nc) subyektlar.",
      "Anvar dúkannan velosiped aldı hám kepillik talonın da soradı. Usı qatnastıń elementlerin sáykeslendiriń.\n1) Anvar hám dúkan;\n2) velosiped;\n3) pul tólew, tovardı hám talondı beriw;\na) obyekt;\nb) mazmun;\nc) subyektler.",
      [["1-c, 2-a, 3-b", "1-c, 2-a, 3-b"], ["1-a, 2-c, 3-b", "1-a, 2-c, 3-b"], ["1-c, 2-b, 3-a", "1-c, 2-b, 3-a"], ["1-b, 2-a, 3-c", "1-b, 2-a, 3-c"]], 0,
      "Subyekt kim, obyekt nima, mazmun esa taraflarning huquq va majburiyatlari.",
      "Subyekt kim, obyekt ne, mazmun bolsa táreplerdiń huqıq hám minnetleri.")
  ],

  konst: [
    P("Gumon qilinuvchi 50 soatdan beri sud qarorisiz ushlab turilibdi. Tergovchi: «Jinoyat og'ir, dalillar yetarli, prokuror ham rozi, advokati bor» dedi. Bu qonuniymi?",
      "Gúman etiliwshi 50 saattan beri sud qararısız uslap turılıptı. Tergewshi: «Jınayat awır, dáliller jeterli, prokuror da razı, advokatı bar» dedi. Bul nızamlı ma?",
      [["Yo'q, 48 soatdan keyin sud qarori kerak", "Yaq, 48 saattan keyin sud qararı kerek"], ["Yo'q, sud qarorisiz 24 soat ushlab turiladi", "Yaq, sud qararısız 24 saat uslap turıladı"], ["Ha, prokuror bunga rozilik bergan", "Awa, prokuror buǵan razılıq bergen"], ["Ha, jinoyat og'ir va dalillar yetarli", "Awa, jınayat awır hám dáliller jeterli"]], 0,
      "Prokurorning roziligi ham, jinoyatning og'irligi ham sud qarorining o'rnini bosmaydi.",
      "Prokurordıń razılıǵı da, jınayattıń awırlıǵı da sud qararınıń ornın baspaydı."),
    P("Qonunning yo'li: kim nima qiladi? Moslashtiring.\n1) qonunni qabul qiladi;\n2) qabul qilingan qonunni ma'qullaydi yoki rad etadi;\n3) qonunni imzolab, e'lon qiladi;\n4) qonunning Konstitutsiyaga mosligini tekshiradi;\na) Senat;\nb) Konstitutsiyaviy sud;\nc) Qonunchilik palatasi;\nd) Prezident.",
      "Nızamnıń jolı: kim ne qıladı? Sáykeslendiriń.\n1) nızamdı qabıl etedi;\n2) qabıl etilgen nızamdı maqullaydı yamasa biykar etedi;\n3) nızamǵa qol qoyıp, járiyalaydı;\n4) nızamnıń Konstituciyaǵa sáykesligin tekseredi;\na) Senat;\nb) Konstituciyalıq sud;\nc) Nızamshılıq palatası;\nd) Prezident.",
      [["1-c, 2-a, 3-d, 4-b", "1-c, 2-a, 3-d, 4-b"], ["1-a, 2-c, 3-d, 4-b", "1-a, 2-c, 3-d, 4-b"], ["1-c, 2-d, 3-a, 4-b", "1-c, 2-d, 3-a, 4-b"], ["1-c, 2-a, 3-b, 4-d", "1-c, 2-a, 3-b, 4-d"]], 0,
      "Palata qabul qiladi, Senat ma'qullaydi, Prezident imzolaydi. Ko'pchilik Senat bilan palatani almashtirib yuboradi.",
      "Palata qabıl etedi, Senat maqullaydı, Prezident qol qoyadı. Kópshilik Senat penen palatanı almastırıp aladı."),
    P("Sudda Karimning aybi bo'yicha shubhalar qoldi, ularni bartaraf etishning iloji bo'lmadi. Karim ilgari sudlangan, sudda esa sukut saqladi. Sud bu shubhalarni qanday hal qiladi?",
      "Sudta Karimniń ayıbı boyınsha gúmanlar qaldı, olardı saplastırıwdıń ilajı bolmadı. Karim burın sudlanǵan, sudta bolsa úndemedi. Sud bul gúmanlardı qalay sheshedi?",
      [["Karimning foydasiga", "Karimniń paydasına"], ["Ayblov foydasiga, u ilgari sudlangan", "Ayıplaw paydasına, ol burın sudlanǵan"], ["Ayblov foydasiga, sukut aybga iqrorlik", "Ayıplaw paydasına, úndemew ayıptı moyınlaw"], ["Karim aybsizligini isbotlamaguncha kutadi", "Karim ayıpsızlıǵın dálillemegenshe kútedi"]], 0,
      "Aybsizlik prezumpsiyasi: aybni ayblovchi isbotlaydi. Avvalgi sudlanganlik va sukut dalil emas.",
      "Ayıpsızlıq prezumpciyası: ayıptı ayıplawshı dálilleydi. Burınǵı sudlanǵanlıq hám úndemew dálil emes."),
    P("Besh hujjat bir masalani har xil tartibga solgan. Ularni yuridik kuchi yuqorisidan boshlab joylashtiring.\n1) Vazirlar Mahkamasining qarori;\n2) qonun;\n3) vazirlik buyrug'i;\n4) Prezident farmoni;\n5) Konstitutsiya.",
      "Bes hújjet bir máseleni hár túrli tártipke salǵan. Olardı yuridikalıq kúshi joqarısınan baslap jaylastırıń.\n1) Ministrler Kabinetiniń qararı;\n2) nızam;\n3) ministrlik buyrıǵı;\n4) Prezident pármanı;\n5) Konstituciya.",
      [["5, 2, 4, 1, 3", "5, 2, 4, 1, 3"], ["5, 4, 2, 1, 3", "5, 4, 2, 1, 3"], ["5, 2, 1, 4, 3", "5, 2, 1, 4, 3"], ["2, 5, 4, 1, 3", "2, 5, 4, 1, 3"]], 0,
      "Eng ko'p xato farmon bilan qonunda bo'ladi: qonun Prezident farmonidan yuqori turadi.",
      "Eń kóp qátelik párman menen nızamda boladı: nızam Prezident pármanınan joqarı turadı."),
    P("O'zbekiston Konstitutsiyasi haqidagi to'g'ri fikrlarni aniqlang.\n1) normalari bevosita amal qiladi;\n2) unga oddiy qonun bilan o'zgartirish kiritiladi;\n3) qonundagi noaniqlik inson foydasiga talqin qilinadi;\n4) O'zbekistonni ijtimoiy va dunyoviy davlat deb belgilaydi;\n5) Qoraqalpog'iston Konstitutsiyasi undan ustun turadi.",
      "Ózbekstan Konstituciyası haqqındaǵı durıs pikirlerdi anıqlań.\n1) normaları tikkeley ámel etedi;\n2) oǵan ápiwayı nızam menen ózgeris kirgiziledi;\n3) nızamdaǵı anıq emeslik insan paydasına túsindiriledi;\n4) Ózbekstandı sociallıq hám dúnyalıq mámleket dep belgileydi;\n5) Qaraqalpaqstan Konstituciyası onnan ústin turadı.",
      [["1, 3, 4", "1, 3, 4"], ["1, 2, 4", "1, 2, 4"], ["3, 4, 5", "3, 4, 5"], ["1, 2, 3", "1, 2, 3"]], 0,
      "Konstitutsiya oddiy qonun bilan emas, konstitutsiyaviy qonun yoki referendum bilan o'zgartiriladi.",
      "Konstituciya ápiwayı nızam menen emes, konstituciyalıq nızam yamasa referendum menen ózgertiledi.")
  ],

  fuqaro: [
    P("Sobir qarzini 2021-yil 10-martda qaytarishi kerak edi, qaytarmadi va shundan beri qarzini tan olmadi. Tilxat bor. Kreditor 2024-yil 20-iyunda sudga berdi. Sobir muddat o'tganini aytdi, muddatni tiklashga uzrli sabab yo'q. Sud nima qiladi?",
      "Sabır qarızın 2021-jıl 10-martta qaytarıwı kerek edi, qaytarmadı hám sonnan beri qarızın moyınlamadı. Tilxat bar. Kreditor 2024-jıl 20-iyunda sudqa berdi. Sabır múddet ótkenin ayttı, múddetti tiklewge dálilli sebep joq. Sud ne qıladı?",
      [["Rad etadi, uch yillik da'vo muddati o'tgan", "Biykar etedi, úsh jıllıq dawa múddeti ótken"], ["Rad etadi, umumiy da'vo muddati bir yil edi", "Biykar etedi, ulıwma dawa múddeti bir jıl edi"], ["Pulni undiradi, qarzga tilxat yozilgan", "Puldı óndiredi, qarızǵa tilxat jazılǵan"], ["Pulni undiradi, qarz uchun muddat qo'llanmaydi", "Puldı óndiredi, qarız ushın múddet qollanılmaydı"]], 0,
      "Umumiy da'vo muddati uch yil. Tilxat qarzni isbotlaydi, lekin o'tgan muddatni tiklamaydi.",
      "Ulıwma dawa múddeti úsh jıl. Tilxat qarızdı dálilleydi, biraq ótken múddetti tiklemeydi."),
    P("Marhumaning eri, onasi va singlisi bor. Farzandi yo'q, vasiyatnoma qoldirmagan. Singlisi uni besh yil parvarish qilgan. Merosni kimlar oladi?",
      "Marhumnıń kúyewi, anası hám sińlisi bar. Perzenti joq, wásiyatnama qaldırmaǵan. Sińlisi oǵan bes jıl qaraǵan. Miyrastı kimler aladı?",
      [["Eri va onasi teng ulushda", "Kúyewi hám anası teń úleste"], ["Eri, onasi va singlisi teng ulushda", "Kúyewi, anası hám sińlisi teń úleste"], ["Erining bir o'zi", "Kúyewiniń bir ózi"], ["Singlisi va onasi teng ulushda", "Sińlisi hám anası teń úleste"]], 0,
      "Er va ona birinchi, singil ikkinchi navbatda. Parvarish qilgani navbatni o'zgartirmaydi.",
      "Kúyew hám ana birinshi, sińli ekinshi náwbette. Qaraǵanı náwbetti ózgertpeydi."),
    P("To'g'ri fikrlarni aniqlang.\n1) otasi vafot etganda homila bo'lgan bola tirik tug'ilsa, meros oladi;\n2) 17 yoshda qonuniy nikohdan o'tgan shaxs to'la muomala layoqatiga ega bo'ladi;\n3) chet el fuqarosi O'zbekistonda shartnoma tuza olmaydi;\n4) yuridik shaxs davlat ro'yxatidan o'tgan paytdan tashkil etilgan hisoblanadi;\n5) huquq layoqati 18 yoshdan boshlanadi.",
      "Durıs pikirlerdi anıqlań.\n1) ákesi qaytıs bolǵanda qarında bolǵan bala tiri tuwılsa, miyras aladı;\n2) 17 jasta nızamlı nekeden ótken shaxs tolıq háreket qábiletine iye boladı;\n3) shet el puqarası Ózbekstanda shártnama dúze almaydı;\n4) yuridikalıq shaxs mámleketlik dizimnen ótken waqıttan dúzilgen esaplanadı;\n5) huqıq qábileti 18 jastan baslanadı.",
      [["1, 2, 4", "1, 2, 4"], ["1, 4, 5", "1, 4, 5"], ["2, 3, 4", "2, 3, 4"], ["1, 2, 5", "1, 2, 5"]], 0,
      "Huquq layoqati tug'ilishdan boshlanadi. 18 yosh esa to'la muomala layoqatiga tegishli.",
      "Huqıq qábileti tuwılıwdan baslanadı. 18 jas bolsa tolıq háreket qábiletine tiyisli."),
    P("Kuryer ish vaqtida buyurtma olib ketayotib, aybi bilan piyodaning telefonini sindirdi. U kompaniyaning rasmiy xodimi. Piyoda zararni kimdan talab qiladi?",
      "Kuryer jumıs waqtında buyırtpa alıp baratırıp, ayıbı menen piyadanıń telefonın sındırdı. Ol kompaniyanıń rásmiy xızmetkeri. Piyada zıyandı kimnen talap etedi?",
      [["Kompaniyadan", "Kompaniyadan"], ["Kuryerning o'zidan, u aybdor", "Kuryerdiń ózinen, ol ayıpker"], ["Buyurtma bergan mijozdan", "Buyırtpa bergen klientten"], ["Hech kimdan, bu tasodif", "Hesh kimnen, bul tosınnan bolǵan"]], 0,
      "Xodim ish vazifasini bajarayotib yetkazgan zararni ish beruvchi qoplaydi, keyin uni xodimdan undirishi mumkin.",
      "Xızmetker jumıs wazıypasın orınlap atırıp jetkergen zıyandı jumıs beriwshi qaplaydı, keyin onı xızmetkerden óndiriwi múmkin."),
    P("Doston kvartirani bir yilga ijaraga oldi, o'z puliga ta'mirladi va shartnomasi bor. Endi uni sotmoqchi. Unda mulkdorning qaysi vakolati yo'q?",
      "Dastan kvartiranı bir jılǵa ijaraǵa aldı, óz pulına remontladı hám shártnaması bar. Endi onı satpaqshı. Onda múlik iyesiniń qaysı wákilligi joq?",
      [["Tasarruf etish", "Tasarrıf etiw"], ["Foydalanish", "Paydalanıw"], ["Egalik qilish", "Iyelik etiw"], ["Hammasi bor, u ta'mirlagan", "Hámmesi bar, ol remontlaǵan"]], 0,
      "Ijarachi uyni egallab turadi va undan foydalanadi, lekin uning taqdirini mulkdor hal qiladi.",
      "Ijarashı úydi iyelep turadı hám onnan paydalanadı, biraq onıń táǵdirin múlik iyesi sheshedi.")
  ],

  jinoyat: [
    P("Jasur do'konda sotuvchi qaramaganda telefonni cho'ntagiga soldi. Eshik oldida sotuvchi ko'rib qolib, qichqirdi. Jasur telefonni tashlamay, hech kimga tegmasdan qochib ketdi. Bu qaysi jinoyat?",
      "Jasur dúkanda satıwshı qaramaǵanda telefondı qaltasına saldı. Esik aldında satıwshı kórip qalıp, baqırdı. Jasur telefondı taslamay, hesh kimge timesten qashıp ketti. Bul qaysı jınayat?",
      [["Talonchilik", "Talawshılıq"], ["O'g'rilik", "Urlıq"], ["Bosqinchilik", "Basqınshılıq"], ["Firibgarlik", "Alayaqlıq"]], 0,
      "Yashirin boshlangan harakat fosh bo'lgach, ochiqcha davom etsa, talonchilikka aylanadi. Kuch ishlatilmagani uchun bosqinchilik emas.",
      "Jasırın baslanǵan háreket áshkara bolǵannan keyin ashıq dawam etse, talawshılıqqa aylanadı. Kúsh isletilmegeni ushın basqınshılıq emes."),
    P("Botir seyfni ochish uchun asbob sotib oldi, bino chizmasini topdi va sherigi bilan vaqtni kelishdi. Binoga kirmasidan oldin qo'lga olindi. Uning harakati qanday baholanadi?",
      "Batır seyfti ashıw ushın ásbap satıp aldı, imarat sızılmasın taptı hám sherigi menen waqıttı kelisti. Imaratqa kirmesten burın qolǵa alındı. Onıń háreketi qalay bahalanadı?",
      [["Jinoyatga tayyorgarlik ko'rish", "Jınayatqa tayarlıq kóriw"], ["Jinoyatga suiqasd qilish", "Jınayatqa qast etiw"], ["Jinoyatdan ixtiyoriy qaytish", "Jınayattan óz erki menen qaytıw"], ["Tugallangan o'g'rilik", "Tamamlanǵan urlıq"]], 0,
      "U hali o'g'rilikni bevosita boshlamagan. Seyfni ocha boshlaganda ushlansa, suiqasd bo'lardi.",
      "Ol ele urlıqtı tikkeley baslamaǵan. Seyfti asha baslaǵanda uslansa, qast etiw bolar edi."),
    P("Jinoiy javobgarlik 14 yoshdan boshlanadigan jinoyatlarni aniqlang.\n1) o'g'rilik;\n2) firibgarlik;\n3) talonchilik;\n4) bosqinchilik;\n5) ehtiyotsizlik orqasida odam o'ldirish.",
      "Jınayıy juwapkershilik 14 jastan baslanatuǵın jınayatlardı anıqlań.\n1) urlıq;\n2) alayaqlıq;\n3) talawshılıq;\n4) basqınshılıq;\n5) abaysızlıq aqıbetinde adam óltiriw.",
      [["1, 3, 4", "1, 3, 4"], ["1, 2, 3", "1, 2, 3"], ["2, 3, 4", "2, 3, 4"], ["3, 4, 5", "3, 4, 5"]], 0,
      "Firibgarlik va ehtiyotsizlik orqasida odam o'ldirish uchun umumiy yosh, 16 yosh qo'llanadi.",
      "Alayaqlıq hám abaysızlıq aqıbetinde adam óltiriw ushın ulıwma jas, 16 jas qollanıladı."),
    P("To'rt kishi bitta o'g'rilikda qatnashdi. Rollarini moslashtiring.\n1) guruhni yig'ib, rejani tuzdi;\n2) seyfdan pulni o'zi oldi;\n3) ikkilanib turgan sherigini «qo'rqma, ol» deb ko'ndirdi;\n4) bino kalitining nusxasini berdi;\na) yordamchi;\nb) tashkilotchi;\nc) bajaruvchi;\nd) dalolatchi.",
      "Tórt adam bir urlıqta qatnastı. Rollerin sáykeslendiriń.\n1) topardı jıynap, rejeni dúzdi;\n2) seyften puldı ózi aldı;\n3) ekilenip turǵan sherigin «qorqpa, al» dep kóndirdi;\n4) imarat giltiniń nusqasın berdi;\na) járdemshi;\nb) shólkemlestiriwshi;\nc) orınlawshı;\nd) úgitlewshi.",
      [["1-b, 2-c, 3-d, 4-a", "1-b, 2-c, 3-d, 4-a"], ["1-d, 2-c, 3-b, 4-a", "1-d, 2-c, 3-b, 4-a"], ["1-b, 2-c, 3-a, 4-d", "1-b, 2-c, 3-a, 4-d"], ["1-c, 2-b, 3-d, 4-a", "1-c, 2-b, 3-d, 4-a"]], 0,
      "Dalolatchi odamni jinoyatga qiziqtiradi, yordamchi esa vosita yoki maslahat beradi.",
      "Úgitlewshi adamdı jınayatqa qızıqtıradı, járdemshi bolsa qural yamasa másláhát beredi."),
    P("Uch holatda zarar yetkazildi, lekin jinoyat hisoblanmaydi. Asosini moslashtiring.\n1) hujum qilgan odamning qo'lini qayirib, pichog'ini oldi;\n2) yong'in butun ko'chaga o'tmasligi uchun qo'shnining shiyponini buzdi;\n3) qochayotgan o'g'rini yiqitib, ichki ishlar organiga topshirdi;\na) jinoyat qilgan shaxsni ushlash;\nb) zaruriy mudofaa;\nc) oxirgi zarurat.",
      "Úsh jaǵdayda zıyan jetkizildi, biraq jınayat esaplanbaydı. Tiykarın sáykeslendiriń.\n1) hújim etken adamnıń qolın qayırıp, pıshaǵın aldı;\n2) órt pútkil kóshege ótpewi ushın qońsısınıń shertegin buzdı;\n3) qashıp baratırǵan urını jıǵıtıp, ishki isler organına tapsırdı;\na) jınayat islegen shaxstı uslaw;\nb) zárúrli qorǵanıw;\nc) aqırǵı zárúrlik.",
      [["1-b, 2-c, 3-a", "1-b, 2-c, 3-a"], ["1-c, 2-b, 3-a", "1-c, 2-b, 3-a"], ["1-a, 2-c, 3-b", "1-a, 2-c, 3-b"], ["1-b, 2-a, 3-c", "1-b, 2-a, 3-c"]], 0,
      "Mudofaada zarar hujumchiga, oxirgi zaruratda esa begona odamga yetadi.",
      "Qorǵanıwda zıyan hújim etiwshige, aqırǵı zárúrlikte bolsa biytárep adamǵa jetedi.")
  ],

  mehnat: [
    P("Homilador Malika ishga kirdi. Shartnomaga uch oylik sinov yozildi, Malika o'z xohishi bilan imzo qo'ydi. Sinov sharti haqida nima deyish mumkin?",
      "Hámledar Malika jumısqa kirdi. Shártnamaǵa úsh aylıq sınaw jazıldı, Malika óz qálewi menen qol qoydı. Sınaw shárti haqqında ne dewge boladı?",
      [["Homiladorga sinov belgilanmaydi", "Hámledarǵa sınaw belgilenbeydi"], ["Qonuniy, Malika imzo qo'ygan", "Nızamlı, Malika qol qoyǵan"], ["Qonuniy, sinov uch oydan oshmagan", "Nızamlı, sınaw úsh aydan aspaǵan"], ["Noqonuniy, sinov bir oydan oshmasligi kerak", "Nızamsız, sınaw bir aydan aspawı kerek"]], 0,
      "Mehnat kodeksining 129-moddasiga ko'ra homilador ayollarga sinov qo'yilmaydi, uning roziligi buni o'zgartirmaydi.",
      "Miynet kodeksiniń 129-statyasına kóre hámledar hayallarǵa sınaw qoyılmaydı, onıń razılıǵı bunı ózgertpeydi."),
    P("Xodim bir marta sababsiz ishga kelmadi. Direktor unga hayfsan berdi, o'sha qilmish uchun oyligining 20 foizicha jarima ham soldi. Xodim aybini tan oldi. Direktorning xatosi nimada?",
      "Xızmetker bir ret sebepsiz jumısqa kelmedi. Direktor oǵan sógis berdi, sol is-háreket ushın aylıǵınıń 20 procentindey járiyma da saldı. Xızmetker ayıbın moyınladı. Direktordıń qátesi nede?",
      [["Bitta qilmishga ikkita jazo bergan", "Bir is-háreketke eki jaza bergen"], ["Jarima 10 foizdan oshmasligi kerak edi", "Járiyma 10 procentten aspawı kerek edi"], ["Hayfsanni faqat sud berishi mumkin edi", "Sógisti tek sud beriwi múmkin edi"], ["Xatosi yo'q, xodim aybini tan olgan", "Qátesi joq, xızmetker ayıbın moyınlaǵan"]], 0,
      "Har bir intizomiy qilmish uchun bitta jazo qo'llanadi. Jarima 30 foizgacha bo'lishi mumkin, lekin hayfsan bilan birga emas.",
      "Hár bir intizamiy is-háreket ushın bir jaza qollanıladı. Járiyma 30 procentke shekem bolıwı múmkin, biraq sógis penen birge emes."),
    P("Zavod 17 yoshli Jamshidni tungi smenaga olmoqchi. Jamshid rozi, otasi yozma rozilik berdi, ish haqi ikki baravar. Bunga ruxsat bormi?",
      "Zavod 17 jaslı Jámshidti túngi smenaǵa almaqshı. Jámshid razı, ákesi jazba razılıq berdi, is haqı eki ese. Buǵan ruqsat bar ma?",
      [["Yo'q, 18 yoshgacha tungi ish taqiqlangan", "Yaq, 18 jasqa shekem túngi jumıs qadaǵan etilgen"], ["Yo'q, onasining ham yozma roziligi kerak", "Yaq, anasınıń da jazba razılıǵı kerek"], ["Ha, Jamshid ishga qabul yoshidan o'tgan", "Awa, Jámshid jumısqa qabıllaw jasınan ótken"], ["Ha, otasi rozi va haq ikki baravar", "Awa, ákesi razı hám haqı eki ese"]], 0,
      "Rozilik ham, qo'shimcha haq ham taqiqni bekor qilmaydi.",
      "Razılıq ta, qosımsha haqı da qadaǵandı biykar etpeydi."),
    P("Quyidagilardan qaysilari odam mehnat shartnomasi bo'yicha ishlayotganini ko'rsatadi?\n1) ichki tartib qoidalariga bo'ysunadi;\n2) faqat tayyor natija uchun bir marta haq oladi;\n3) har yili haq to'lanadigan ta'tilga chiqadi;\n4) muayyan lavozimda doimiy ishlaydi;\n5) ishni xohlagan vaqtida, istalgan odamga bajartiradi.",
      "Tómendegilerden qaysıları adamnıń miynet shártnaması boyınsha islep atırǵanın kórsetedi?\n1) ishki tártip qaǵıydalarına baǵınadı;\n2) tek tayar nátiyje ushın bir ret haqı aladı;\n3) hár jılı haqı tólenetuǵın miynet dem alısına shıǵadı;\n4) belgili lawazımda turaqlı isleydi;\n5) jumıstı qálegen waqtında, qálegen adamǵa isletedi.",
      [["1, 3, 4", "1, 3, 4"], ["1, 2, 4", "1, 2, 4"], ["2, 3, 5", "2, 3, 5"], ["1, 4, 5", "1, 4, 5"]], 0,
      "2 va 5 pudratga xos: u yerda jarayon emas, natija muhim.",
      "2 hám 5 podryadqa tán: ol jerde process emes, nátiyje áhmiyetli."),
    P("Dastlabki sinov kimlarga belgilanishi mumkin?\n1) 35 yoshli bosh hisobchiga;\n2) 17 yoshli kuryerga;\n3) ikki yoshli bolasi bor ayolga;\n4) 40 yoshli haydovchiga;\n5) homilador ayolga.",
      "Dáslepki sınaw kimlerge belgileniwi múmkin?\n1) 35 jaslı bas esapshıǵa;\n2) 17 jaslı kuryerge;\n3) eki jaslı balası bar hayalǵa;\n4) 40 jaslı aydawshıǵa;\n5) hámledar hayalǵa.",
      [["1, 4", "1, 4"], ["1, 2, 4", "1, 2, 4"], ["3, 4", "3, 4"], ["1, 3", "1, 3"]], 0,
      "18 yoshga to'lmaganlar, homiladorlar va 3 yoshgacha bolasi bor ayollar sinovsiz qabul qilinadi.",
      "18 jasqa tolmaǵanlar, hámledarlar hám 3 jasqa shekemgi balası bar hayallar sınawsız qabıllanadı.")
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
    P("Bitta velosiped, to'rt xil kelishuv. Har birini shartnoma turi bilan moslashtiring.\n1) Ali uni Valiga pulga berdi, endi u Valiniki;\n2) Ali uni ukasiga tekinga berdi, endi u ukasiniki;\n3) Ali uni sayyohga bir kunga haq evaziga berdi;\n4) Ali uni do'stining gitarasiga almashtirdi;\na) ijara;\nb) hadya;\nc) ayirboshlash;\nd) oldi-sotdi.",
      "Bir velosiped, tórt túrli kelisiw. Hár birin shártnama túri menen sáykeslendiriń.\n1) Áli onı Wálige pulǵa berdi, endi ol Wáliniki;\n2) Áli onı inisine biypul berdi, endi ol inisiniki;\n3) Áli onı turistke bir kúnge haqı ushın berdi;\n4) Áli onı dostınıń gitarasına almastırdı;\na) ijara;\nb) sawǵa etiw;\nc) ayırbaslaw;\nd) aldı-sattı.",
      [["1-d, 2-b, 3-a, 4-c", "1-d, 2-b, 3-a, 4-c"], ["1-c, 2-b, 3-a, 4-d", "1-c, 2-b, 3-a, 4-d"], ["1-d, 2-a, 3-b, 4-c", "1-d, 2-a, 3-b, 4-c"], ["1-a, 2-b, 3-d, 4-c", "1-a, 2-b, 3-d, 4-c"]], 0,
      "Ikki savol bering: mulk egasi almashdimi va evaziga nima berildi (80–81-bet).",
      "Eki soraw beriń: múlik iyesi almastı ma hám ornına ne berildi (80–81-bet)."),
    P("Er-xotin ajrashyapti. Ularning umumiy mulkiga kiradiganlarini aniqlang.\n1) nikoh davrida xotinga otasi hadya qilgan uy;\n2) erning maoshiga olingan mashina, xotin o'sha paytda uyda bola boqqan;\n3) er to'ydan oldin o'zi olgan dala hovli;\n4) nikoh davrida er maoshidan o'z nomiga ochgan omonat.",
      "Erli-zayıp ajırasıp atır. Olardıń ulıwma múlkine kiretuǵınların anıqlań.\n1) neke dáwirinde hayalına ákesi sawǵa etken úy;\n2) eriniń aylıǵına alınǵan mashina, hayalı sol waqıtta úyde bala baqqan;\n3) eri toydan burın ózi alǵan dala háwli;\n4) neke dáwirinde eri aylıǵınan óz atına ashqan amanat.",
      [["2, 4", "2, 4"], ["1, 2, 4", "1, 2, 4"], ["2, 3", "2, 3"], ["1, 4", "1, 4"]], 0,
      "Kimning nomida ekani va kim ishlagani emas, qachon va qanday olingani muhim (53-bet).",
      "Kimniń atında ekeni hám kim islegeni emes, qashan hám qalay alınǵanı áhmiyetli (53-bet)."),
    P("Kim O'zbekiston Prezidenti saylovida ovoz bera oladi?\n1) Turkiyada o'qiyotgan 20 yoshli O'zbekiston fuqarosi;\n2) 30 yildan beri Nukusda yashaydigan, fuqaroligi yo'q odam;\n3) 17 yoshli olimpiada g'olibi, O'zbekiston fuqarosi;\n4) Toshkentda zavodi bor Qozog'iston fuqarosi;\n5) 80 yoshli, nogironligi bor O'zbekiston fuqarosi.",
      "Kim Ózbekstan Prezidenti saylawında dawıs bere aladı?\n1) Turkiyada oqıp atırǵan 20 jaslı Ózbekstan puqarası;\n2) 30 jıldan beri Nókiste jasaytuǵın, puqaralıǵı joq adam;\n3) 17 jaslı olimpiada jeńimpazı, Ózbekstan puqarası;\n4) Tashkentte zavodı bar Qazaqstan puqarası;\n5) 80 jaslı, mayıplıǵı bar Ózbekstan puqarası.",
      [["1, 5", "1, 5"], ["1, 3, 5", "1, 3, 5"], ["2, 5", "2, 5"], ["1, 2, 5", "1, 2, 5"]], 0,
      "Ikki shart kerak: fuqarolik va 18 yosh. Yashash muddati, mulk va yutuqlar hisobga olinmaydi (15, 118-bet).",
      "Eki shárt kerek: puqaralıq hám 18 jas. Jasaw múddeti, múlik hám jetiskenlikler esapqa alınbaydı (15, 118-bet)."),
    P("Davlatlarning qaysi harakatlari BMT nizomiga zid emas?\n1) bostirib kirgan qo'shinga qurolli qarshilik ko'rsatish;\n2) qarzini undirish uchun qo'shnisining portini askarlar bilan egallash;\n3) hujum qilgan davlatga BMT orqali iqtisodiy sanksiya qo'llash;\n4) boyliklarini olish uchun qo'shnisiga hujum qilish;\n5) chegara nizosini xalqaro sudga topshirish.",
      "Mámleketlerdiń qaysı háreketleri BMT ustavına qarsı emes?\n1) basıp kirgen áskerge qurallı qarsılıq kórsetiw;\n2) qarızın óndiriw ushın qońsısınıń portın áskerler menen iyelew;\n3) hújim etken mámleketke BMT arqalı ekonomikalıq sankciya qollanıw;\n4) baylıqların alıw ushın qońsısına hújim etiw;\n5) shegara dawın xalıqaralıq sudqa tapsırıw.",
      [["1, 3, 5", "1, 3, 5"], ["1, 2, 3", "1, 2, 3"], ["3, 5", "3, 5"], ["1, 4, 5", "1, 4, 5"]], 0,
      "O'zini himoya qilish kuch ishlatmaslik tamoyilidan istisno, iqtisodiy sanksiya esa kuch ishlatish hisoblanmaydi (104–105-bet).",
      "Ózin qorǵaw kúsh isletpew principinen tıs jaǵday, ekonomikalıq sankciya bolsa kúsh isletiw esaplanbaydı (104–105-bet)."),
    P("Ota oyiga 8 million so'm oladi, sobiq xotini 5 million so'm. Ikki farzandi onasi bilan yashaydi: biri 20 yoshli sog'lom talaba, ikkinchisi 10 yoshda. Kelishuv yo'q. Sud umumiy tartibda otadan oyiga qancha aliment undiradi?",
      "Ákesi ayına 8 million som aladı, burınǵı hayalı 5 million som. Eki perzenti anası menen jasaydı: biri 20 jaslı saw student, ekinshisi 10 jasta. Kelisim joq. Sud ulıwma tártipte ákesinen ayına qansha aliment óndiredi?",
      [["2 million so'm", "2 million som"], ["4 million so'm", "4 million som"], ["3,25 million so'm", "3,25 million som"], ["2,67 million so'm", "2,67 million som"]], 0,
      "Voyaga yetgan sog'lom talaba hisobga kirmaydi. Bitta bola uchun daromadning to'rtdan biri undiriladi (61-bet).",
      "Er jetken saw student esapqa kirmeydi. Bir bala ushın dáramattıń tórtten biri óndiriledi (61-bet).")
  ],
  sinf11: [
    P("To'rt nizo, to'rt sud. Moslashtiring.\n1) ajrashgan er-xotin uyni bo'la olmayapti;\n2) ikki firma yetkazib berilgan tovar puli ustida tortishyapti;\n3) fuqaro hokimning qaroridan norozi;\n4) bir kishi firibgarlikda ayblanyapti;\na) ma'muriy sud;\nb) jinoyat ishlari bo'yicha sud;\nc) fuqarolik ishlari bo'yicha sud;\nd) iqtisodiy sud.",
      "Tórt daw, tórt sud. Sáykeslendiriń.\n1) ajırasqan erli-zayıp úydi bóle almay atır;\n2) eki firma jetkerip berilgen tovar pulı ústinde tartısıp atır;\n3) puqara hákimniń qararınan narazı;\n4) bir adam alayaqlıqta ayıplanıp atır;\na) hákimshilik sud;\nb) jınayat isleri boyınsha sud;\nc) puqaralıq isler boyınsha sud;\nd) ekonomikalıq sud.",
      [["1-c, 2-d, 3-a, 4-b", "1-c, 2-d, 3-a, 4-b"], ["1-c, 2-a, 3-d, 4-b", "1-c, 2-a, 3-d, 4-b"], ["1-d, 2-c, 3-a, 4-b", "1-d, 2-c, 3-a, 4-b"], ["1-a, 2-d, 3-c, 4-b", "1-a, 2-d, 3-c, 4-b"]], 0,
      "Davlat organi qaroridan norozi bo'linsa, ma'muriy sudga, firmalar o'zaro tortishsa, iqtisodiy sudga murojaat qilinadi.",
      "Mámleketlik organ qararınan narazı bolınsa, hákimshilik sudqa, firmalar óz ara tartıssa, ekonomikalıq sudqa múrájat etiledi."),
    P("Qonun qabul qilinish bosqichlarini to'g'ri tartibda joylashtiring.\n1) Senat ma'qullaydi;\n2) loyiha Qonunchilik palatasiga kiritiladi;\n3) Prezident imzolaydi;\n4) Qonunchilik palatasi qabul qiladi;\n5) rasman e'lon qilinadi.",
      "Nızam qabıl etiliw basqıshların durıs tártipte jaylastırıń.\n1) Senat maqullaydı;\n2) joybar Nızamshılıq palatasına kirgiziledi;\n3) Prezident qol qoyadı;\n4) Nızamshılıq palatası qabıl etedi;\n5) rásmiy járiyalanadı.",
      [["2, 4, 1, 3, 5", "2, 4, 1, 3, 5"], ["2, 1, 4, 3, 5", "2, 1, 4, 3, 5"], ["2, 4, 3, 1, 5", "2, 4, 3, 1, 5"], ["4, 2, 1, 5, 3", "4, 2, 1, 5, 3"]], 0,
      "Senat qonunni quyi palatadan keyin ko'radi, imzosiz qonun e'lon qilinmaydi.",
      "Senat nızamdı tómengi palatadan keyin kóredi, qol qoyılmaǵan nızam járiyalanbaydı."),
    P("Idora boshlig'i qonunga zid ravishda tanlov o'tkazmay, jiyanini ishga oldi. U hech kimdan pul yoki sovg'a olmagan, jiyani esa ishni yaxshi bajaryapti. Bu korrupsiyami?",
      "Mákeme baslıǵı nızamǵa qarsı túrde tańlaw ótkermey, jiyenin jumısqa aldı. Ol hesh kimnen pul yamasa sawǵa almaǵan, jiyeni bolsa jumıstı jaqsı orınlap atır. Bul korrupciya ma?",
      [["Ha, u mansabini jiyani foydasiga ishlatgan", "Awa, ol lawazımın jiyeni paydasına isletken"], ["Ha, lekin javobgarlik jiyanining zimmasida", "Awa, biraq juwapkershilik jiyeniniń moynında"], ["Yo'q, u evaziga pul ham, sovg'a ham olmagan", "Yaq, ol ornına pul da, sawǵa da almaǵan"], ["Yo'q, jiyani ishni yaxshi bajaryapti, zarar yo'q", "Yaq, jiyeni jumıstı jaqsı orınlap atır, zıyan joq"]], 0,
      "Korrupsiya uchun pora shart emas: mansabdan o'zgalar manfaati uchun noqonuniy foydalanish ham unga kiradi.",
      "Korrupciya ushın para shárt emes: lawazımnan ózgelerdiń mápi ushın nızamsız paydalanıw da oǵan kiredi."),
    P("Jinoyat fevralda sodir etildi. Mayda shu jinoyat uchun jazoni yengillashtiradigan qonun kuchga kirdi, sud iyunda bo'ldi. Jabrlanuvchi eski qonunni qo'llashni talab qildi. Sud qaysi qonunni qo'llaydi?",
      "Jınayat fevralda islendi. Mayda usı jınayat ushın jazanı jeńilletetuǵın nızam kúshke kirdi, sud iyunda boldı. Jábirleniwshi eski nızamdı qollanıwdı talap etti. Sud qaysı nızamdı qollanadı?",
      [["Yangisini, u jazoni yengillashtiradi", "Jańasın, ol jazanı jeńilletedi"], ["Yangisini, sud uning davrida bo'lgan", "Jańasın, sud onıń dáwirinde bolǵan"], ["Eskisini, jinoyat fevralda qilingan", "Eskisin, jınayat fevralda islengen"], ["Eskisini, jabrlanuvchi shuni talab qilgan", "Eskisin, jábirleniwshi sonı talap etken"]], 0,
      "Jazoni yengillashtiradigan qonun orqaga qaytish kuchiga ega. Og'irlashtirganda esa eskisi qo'llanar edi.",
      "Jazanı jeńilletetuǵın nızam artqa qaytıw kúshine iye. Awırlastırǵanda bolsa eskisi qollanılar edi."),
    P("Raqam nimani bildiradi? Moslashtiring.\n1) 150;\n2) 65;\n3) 7;\n4) 5;\na) Prezident vakolatining muddati, yil;\nb) Senat a'zolarining soni;\nc) Qonunchilik palatasi vakolatining muddati, yil;\nd) Qonunchilik palatasi deputatlarining soni.",
      "San neni bildiredi? Sáykeslendiriń.\n1) 150;\n2) 65;\n3) 7;\n4) 5;\na) Prezident wákilliginiń múddeti, jıl;\nb) Senat aǵzalarınıń sanı;\nc) Nızamshılıq palatası wákilliginiń múddeti, jıl;\nd) Nızamshılıq palatası deputatlarınıń sanı.",
      [["1-d, 2-b, 3-a, 4-c", "1-d, 2-b, 3-a, 4-c"], ["1-b, 2-d, 3-a, 4-c", "1-b, 2-d, 3-a, 4-c"], ["1-d, 2-b, 3-c, 4-a", "1-d, 2-b, 3-c, 4-a"], ["1-d, 2-a, 3-b, 4-c", "1-d, 2-a, 3-b, 4-c"]], 0,
      "2023-yilgi Konstitutsiyadan keyin Senat a'zolari 100 nafardan 65 nafarga qisqartirilgan.",
      "2023-jılǵı Konstituciyadan keyin Senat aǵzaları 100 den 65 ke qısqartırılǵan.")
  ]
};
