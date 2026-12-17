(function () {
  "use strict";

  var tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); tg.setHeaderColor("#0F1E3D"); tg.setBackgroundColor("#0F1E3D"); } catch (e) {} }

  // ---------- Matnlar (uz / kk) ----------
  var I18N = {
    uz: {
      appName: "Huquq Test",
      tabs: { home: "Bosh", topics: "Testlar", rating: "Reyting", profile: "Profil" },
      hello: function (n) { return "Salom, " + n; },
      helloSub: "Bugun ham bilimingizni sinab ko'ring.",
      best: "eng yaxshi natija", avg: "o'rtacha natija", attempts: "jami urinish", streak: "kunlik seriya", dayWord: "kun",
      yourResults: "Natijalaringiz", lastN: function (n) { return "oxirgi " + n + " urinish"; }, noResults: "Hali test topshirilmagan.",
      startTest: "Test boshlash",
      pickTopic: "Mavzuni tanlang",
      topicHint: "Savollar aralashtiriladi. Har bir savolga 1 daqiqa vaqt beriladi.",
      questionsN: function (n) { return n + " ta savol"; },
      mixed: "Aralash testni boshlash", mixedName: "Aralash test",
      questionOf: function (i, n) { return "Savol " + i + " / " + n; },
      marked: function (a, n) { return a + "/" + n + " belgilandi"; },
      prev: "Oldingi", next: "Keyingi", finish: "Tugatish", finishTest: "Testni tugatish",
      questions: "Savollar", sheetSub: function (a, n) { return a + "/" + n + " ta savolga javob belgilandi"; }, close: "Yopish", gridLabel: "Savollar ro'yxati",
      finishAsk: function (k) { return k + " ta savolga javob berilmagan. Testni tugatasizmi?"; },
      finishAskAll: "Testni tugatasizmi?",
      correctAnswer: "To'g'ri javob: ", noAnswer: "Javob berilmagan",
      resultTitle: "natija",
      verdict: function (p) { return p >= 85 ? "Ajoyib natija!" : p >= 60 ? "Yaxshi natija!" : "Yana urinib ko'ring"; },
      verdictSub: function (p) { return "Siz " + p + "% to'g'ri javob berdingiz."; },
      rightAnswers: "to'g'ri javob", spent: "sarflangan vaqt", points: "ball",
      mistakesTitle: "Xatolar tahlili", retry: "Qayta urinish", toTopics: "Testlarga qaytish", noMistakes: "Xato yo'q. Barakalla!",
      mistakeN: function (n) { return n + "-savol"; },
      ratingTitle: "Reyting", ratingHint: "Har bir mavzu bo'yicha eng yaxshi natijangiz.", ratingNone: "natija yo'q",
      profileTitle: "Profil", total: "jami ball", tests: "topshirilgan test",
      language: "Til", languageHint: "Tanlangan til menyu va test savollariga qo'llanadi.",
      guest: "Foydalanuvchi",
      back: "Orqaga", comingSoon: "Tez orada", sectionHint: "Tayyorgarlik bo'limini tanlang.", mixedSection: "Aralash test",
      paidLabel: "Pullik", unlocked: "Ochilgan", payTitle: "Blokni ochish", payPrice: "Narxi", cardLabel: "Karta raqami",
      payStep1: "Narxni yuqoridagi kartaga o'tkazing.", payStep2: "«To'lov qildim» tugmasini bosib, chek rasmini botga yuboring.",
      payStep3: "To'lov tasdiqlangach blok avtomatik ochiladi.", iPaid: "To'lov qildim", copy: "Nusxalash", copied: "Karta raqami nusxalandi",
      loading: "Yuklanmoqda...", loadErr: "Yuklab bo'lmadi. Keyinroq urinib ko'ring.", unlockedMsg: "Blok ochildi!",
      mine: "Mening testlarim", mineDesc: "Sotib olinganlar va ishlanganlar", bought: "Sotib olinganlar", doneTab: "Ishlanganlar", noBought: "Hali sotib olingan test yo'q.",
      ratingAll: "Umumiy", ratingTopics: "Mavzular", lbHint: "Eng ko'p ball to'plagan foydalanuvchilar.", lbEmpty: "Reyting hozircha bo'sh.", lbErr: "Reytingni yuklab bo'lmadi.",
      you: "siz", testsN: function (n) { return n + " ta test"; },
      syncOn: "Natijalar qurilmalar o'rtasida sinxronlanadi.", syncOff: "Sinxronlash va reyting uchun botga /start yuboring va chatdagi menyu tugmasi orqali oching.",
      previewBtn: "Bepul sinab ko'rish", previewName: "sinov", previewMore: function (n) { return "Blokda shu darajadagi yana " + n + " ta savol bor."; }, buyFull: "To'liq blokni ochish", pickTest: "Testni tanlang", bestLbl: "eng yaxshi", exitTest: "Testdan chiqish", exitBtn: "Chiqish", rights: "Barcha huquqlar himoyalangan. Test va savollarni ruxsatsiz nusxalash, tarqatish va sotish taqiqlanadi.", exitAsk: "Testdan chiqasizmi? Keyin qolgan joyingizdan davom ettirasiz.",
      resume: "Davom ettirish", resumeDrop: "Boshlangan testni o'chirish", resumeGone: "Bu testning savollari yangilangan. Testni boshidan boshlang.",
      pickMode: "Rejimni tanlang", practice: "Mashq", practiceDesc: "Javob darhol tekshiriladi, vaqt cheklanmagan.", exam: "Imtihon", examDesc: function (n) { return n + " daqiqa vaqt, natija oxirida chiqadi."; },
      right: "To'g'ri!", wrongIs: "Noto'g'ri. To'g'ri javob: ", testsQ: function (a, b) { return a + " ta test · " + b + " ta savol"; }, doneOf: function (a, b) { return a + "/" + b + " test ishlangan"; },
      inside: "Blok ichida", insideModes: "Mashq va imtihon rejimi", insideMistakes: "Har testdan keyin xatolar tahlili", offerTop: "Bir marta to'laysiz va olasiz", offerQ: "ta savol, hammasi birdan ochiladi", offerGo: function (n) { return n + " ta savolni ochish"; }, offerTests: function (a, b) { return a + " ta test, jami " + b + " ta savol"; }, offerAgain: "Xohlagancha qayta ishlaysiz", offerTerm: "Oylik to'lov yo'q, attestatsiya mavsumi tugaguncha ochiq", offerOne: function (p) { return "Bitta savol taxminan " + p + " so'm"; }, payHow: "Qanday ochiladi",
      inviteCard: "3 do'st chaqiring, 1 test sovg'a", inviteCount: function (n) { return n + " / " + GIFT_FRIENDS + " do'st qo'shildi"; }, inviteTitle: "Do'stlarni taklif qilish", inviteSub: "3 ta do'stingiz botga kirib, bittadan test ishlasa, sizga Sovg'a testi bepul ochiladi: 20 ta savol.",
      inviteJoined: "Qo'shilganlar", inviteNone: "Hali hech kim qo'shilmadi.", inviteSend: "Do'stga yuborish", inviteRule: "Faqat botga birinchi marta kirgan do'st hisoblanadi. Testni tugatgach, bir necha daqiqada shu yerda ko'rinadi.", inviteReady: "Sovg'angiz tayyor", inviteReadySub: "Sovg'a testi ochildi: 20 ta savol.", inviteGo: "Testni boshlash",
      inviteText: "Huquq fanidan attestatsiyaga tayyorlanish uchun bepul testlar bor ekan. Sen ham sinab ko'r!", inviteCardReady: "Sovg'a testi ochildi",
      onlyWrong: function (n) { return "Faqat xatolarni ishlash (" + n + ")"; }, wrongName: "xatolar ustida", share: "Do'stga ulashish",
      shareText: function (name, a, b) { return "«" + name + "» testida " + b + " tadan " + a + " ta to'g'ri javob berdim. Siz ham sinab ko'ring!"; },
      myPlace: "Sizning natijangiz", toTop: function (n) { return "Kuchli 20 talikka " + n + " ball qoldi"; }, notInLb: "Test ishlang, bir necha daqiqada reytingda paydo bo'lasiz.",
      firstTitle: "Birinchi testni ishlang", firstSub: "Bir necha daqiqada darajangizni bilib oling.", firstGo: "Boshlash", about: function (n) { return "taxminan " + n + " daqiqa"; }, firstNote: "Natijalaringiz shu yerda chiqadi.", otherTest: "Boshqa test tanlash",
      size: "Savol matni o'lchami", sizeSample: "Savollar va javoblar shunday o'lchamda chiqadi.",
      guardTitle: "Bu savollar faqat sizga ochilgan", guardList: ["Har savol ustida sizning ID raqamingiz yozilgan.", "Skrinshot tarqalsa, kimdan chiqqani ko'rinadi.", "Savollar tarqatilsa, blok yopiladi."], guardOk: "Tushundim, boshlash",
      payRule: "Blok faqat sizga ochiladi. Savollarni tarqatsangiz, blok yopiladi.", payTerm: "Attestatsiya mavsumi tugaguncha ochiq turadi.", closedMsg: "Bu blok yopilgan. Davom etish uchun qayta sotib oling. Savolingiz bo'lsa, Yordam bo'limidan adminga yozing.",
      byTopic: "Mavzular bo'yicha", weak: "Zaif", middle: "O'rtacha", strong: "Kuchli", otherTopic: "Boshqa savollar", fewQ: "Savoli 3 tadan kam mavzuga baho berilmaydi.", drillWeak: function (x, n) { return "Zaif mavzuni ishlash: " + x + " (" + n + ")"; },
      examSet: "Attestatsiya sanasini belgilang", examSetHint: "Necha kun qolganini ko'rib turasiz", examTitle: "Attestatsiya sanasi", examHint: "Sana faqat sizga ko'rinadi. Istalgan payt o'zgartirasiz.",
      daysWord: "kun", examLeft: "Attestatsiyaga qoldi", examToday: "Bugun attestatsiya. Omad!", examPast: "Attestatsiya sanasi o'tdi", examPastHint: "Yangi sanani belgilang", save: "Saqlash", removeDate: "Sanani o'chirish", badDate: "Bugundan boshlab 3 yil ichidagi sanani tanlang.", change: "O'zgartirish",
      help: "Yordam", helpDesc: "To'lov, savol-javoblar, admin bilan aloqa", helpPay: "Qanday to'lanadi", helpFaq: "Ko'p so'raladigan savollar", helpAsk: "Adminga yozish", helpAskDesc: "Bot ochiladi, savolingizni yozasiz. Javob ham shu botga keladi.", helpLink: "Savolingiz bormi?",
      helpSteps: ["«Testlar» bo'limida kerakli blokni tanlang.", "Ko'rsatilgan narxni kartaga o'tkazing.", "«To'lov qildim» tugmasini bosing, bot ochiladi.", "Chek rasmini botga yuboring.", "Admin tasdiqlagach, botga «Blok ochildi» xabari keladi. Undagi tugmani bosing."],
      faq: [
        ["To'lovdan oldin savollarni ko'rsa bo'ladimi?", "Ha. Blokni bossangiz, «Bepul sinov savollari» tugmasi chiqadi."],
        ["To'ladim, blok qachon ochiladi?", "Admin to'lovni tekshirib tasdiqlagach ochiladi va botdan xabar keladi. Uzoq kutsangiz, adminga yozing."],
        ["Chekni yubordim, lekin bot qabul qilmadi.", "Ilovada blokni ochib, «To'lov qildim» tugmasini qayta bosing, keyin chek rasmini yuboring."],
        ["Blok ochildi, lekin ilovada ko'rinmayapti.", "Botdagi «Blok ochildi» xabari ostidagi tugma orqali kiring. Xabarni topolmasangiz, adminga yozing."],
        ["Boshqa telefonda ham ishlaydimi?", "Ha, o'sha Telegram hisobingiz bilan kirsangiz, ochilgan bloklar saqlanadi."],
        ["Mashq va Imtihon nima bilan farq qiladi?", "Mashqda javob darhol tekshiriladi, vaqt cheklanmagan. Imtihonda har savolga 1 daqiqa beriladi, natija oxirida chiqadi."],
        ["Reytingda ismimni yashirsam bo'ladimi?", "Ha, botga /yashirish deb yozing. Kundalik eslatmani o'chirish uchun /eslatma deb yozing."],
        ["Savolda xato topdim.", "Adminga yozing: qaysi sinf, qaysi test va savol matnini ko'rsating."]
      ]
    },
    kk: {
      appName: "Huqıq Test",
      tabs: { home: "Bas", topics: "Testler", rating: "Reyting", profile: "Profil" },
      hello: function (n) { return "Sálem, " + n; },
      helloSub: "Búgin de bilimińizdi sınap kóriń.",
      best: "eń jaqsı nátiyje", avg: "ortasha nátiyje", attempts: "jámi urınıs", streak: "kúnlik seriya", dayWord: "kún",
      yourResults: "Nátiyjelerińiz", lastN: function (n) { return "sońǵı " + n + " urınıs"; }, noResults: "Ele test tapsırılmaǵan.",
      startTest: "Test baslaw",
      pickTopic: "Temanı saylań",
      topicHint: "Sorawlar aralastırıladı. Hár bir sorawǵa 1 minut waqıt beriledi.",
      questionsN: function (n) { return n + " soraw"; },
      mixed: "Aralas testti baslaw", mixedName: "Aralas test",
      questionOf: function (i, n) { return "Soraw " + i + " / " + n; },
      marked: function (a, n) { return a + "/" + n + " belgilendi"; },
      prev: "Aldınǵı", next: "Keyingi", finish: "Tamamlaw", finishTest: "Testti tamamlaw",
      questions: "Sorawlar", sheetSub: function (a, n) { return a + "/" + n + " sorawǵa juwap belgilendi"; }, close: "Jabıw", gridLabel: "Sorawlar dizimi",
      finishAsk: function (k) { return k + " sorawǵa juwap berilmegen. Testti tamamlaysızba?"; },
      finishAskAll: "Testti tamamlaysızba?",
      correctAnswer: "Durıs juwap: ", noAnswer: "Juwap berilmegen",
      resultTitle: "nátiyje",
      verdict: function (p) { return p >= 85 ? "Ájayıp nátiyje!" : p >= 60 ? "Jaqsı nátiyje!" : "Jáne urınıp kóriń"; },
      verdictSub: function (p) { return "Siz " + p + "% durıs juwap berdińiz."; },
      rightAnswers: "durıs juwap", spent: "sarıplanǵan waqıt", points: "bal",
      mistakesTitle: "Qátelikler talqılawı", retry: "Qayta urınıw", toTopics: "Testlerge qaytıw", noMistakes: "Qátelik joq. Baraka!",
      mistakeN: function (n) { return n + "-soraw"; },
      ratingTitle: "Reyting", ratingHint: "Hár bir tema boyınsha eń jaqsı nátiyjeńiz.", ratingNone: "nátiyje joq",
      profileTitle: "Profil", total: "jámi bal", tests: "tapsırılǵan test",
      language: "Til", languageHint: "Saylanǵan til menyu hám test sorawlarına qollanıladı.",
      guest: "Paydalanıwshı",
      back: "Artqa", comingSoon: "Jaqında", sectionHint: "Tayarlıq bólimin saylań.", mixedSection: "Aralas test",
      paidLabel: "Pullı", unlocked: "Ashılǵan", payTitle: "Blokti ashıw", payPrice: "Bahası", cardLabel: "Karta nomeri",
      payStep1: "Bahasın joqarıdaǵı kartaǵa ótkeriń.", payStep2: "«Tólem ettim» túymesin basıp, chek suwretin botqa jiberiń.",
      payStep3: "Tólem tastıyıqlanǵannan keyin blok avtomat túrde ashıladı.", iPaid: "Tólem ettim", copy: "Kóshiriw", copied: "Karta nomeri kóshirildi",
      loading: "Júklenbekte...", loadErr: "Júklep bolmadı. Keyinirek urınıp kóriń.", unlockedMsg: "Blok ashıldı!",
      mine: "Meniń testlerim", mineDesc: "Satıp alınǵanlar hám islengenler", bought: "Satıp alınǵanlar", doneTab: "Islengenler", noBought: "Ele satıp alınǵan test joq.",
      ratingAll: "Ulıwma", ratingTopics: "Temalar", lbHint: "Eń kóp bal toplaǵan paydalanıwshılar.", lbEmpty: "Reyting házirshe bos.", lbErr: "Reytingti júklep bolmadı.",
      you: "siz", testsN: function (n) { return n + " test"; },
      syncOn: "Nátiyjeler qurılmalar arasında sinxronlanadı.", syncOff: "Sinxronlaw hám reyting ushın botqa /start jiberip, chattaǵı menyu túymesi arqalı ashıń.",
      previewBtn: "Biypul sınap kóriw", previewName: "sınaq", previewMore: function (n) { return "Blokta usı dárejedegi jáne " + n + " soraw bar."; }, buyFull: "Tolıq blokti ashıw", pickTest: "Testti saylań", bestLbl: "eń jaqsı", exitTest: "Testten shıǵıw", exitBtn: "Shıǵıw", rights: "Barlıq huqıqlar qorǵalǵan. Test hám sorawlardı ruxsatsız kóshiriw, tarqatıw hám satıw qadaǵan etiledi.", exitAsk: "Testten shıǵasızba? Keyin qalǵan jerińizden dawam ettiresiz.",
      resume: "Dawam ettiriw", resumeDrop: "Baslanǵan testti óshiriw", resumeGone: "Bul testtiń sorawları jańalanǵan. Testti basınan baslań.",
      pickMode: "Rejimdi saylań", practice: "Shınıǵıw", practiceDesc: "Juwap birden tekseriledi, waqıt sheklenbegen.", exam: "Imtixan", examDesc: function (n) { return n + " minut waqıt, nátiyje aqırında shıǵadı."; },
      right: "Durıs!", wrongIs: "Qáte. Durıs juwap: ", testsQ: function (a, b) { return a + " test · " + b + " soraw"; }, doneOf: function (a, b) { return a + "/" + b + " test islengen"; },
      inside: "Blok ishinde", insideModes: "Shınıǵıw hám imtixan rejimi", insideMistakes: "Hár testten keyin qátelikler talqılawı", offerTop: "Bir ret tóleysiz hám alasız", offerQ: "soraw, hámmesi birden ashıladı", offerGo: function (n) { return n + " sorawdı ashıw"; }, offerTests: function (a, b) { return a + " test, jámi " + b + " soraw"; }, offerAgain: "Qálegeninshe qayta isleysiz", offerTerm: "Aylıq tólem joq, attestatsiya máwsimi tamamlanǵansha ashıq", offerOne: function (p) { return "Bir soraw shama menen " + p + " som"; }, payHow: "Qalay ashıladı",
      inviteCard: "3 dos shaqırıń, 1 test sawǵa", inviteCount: function (n) { return n + " / " + GIFT_FRIENDS + " dos qosıldı"; }, inviteTitle: "Doslardı shaqırıw", inviteSub: "3 dosıńız botqa kirip, bir testten islese, sizge Sawǵa testi biypul ashıladı: 20 soraw.",
      inviteJoined: "Qosılǵanlar", inviteNone: "Ele hesh kim qosılmadı.", inviteSend: "Dosqa jiberiw", inviteRule: "Tek botqa birinshi márte kirgen dos esaplanadı. Testti tamamlaǵannan keyin, birneshe minutta usı jerde kórinedi.", inviteReady: "Sawǵańız tayar", inviteReadySub: "Sawǵa testi ashıldı: 20 soraw.", inviteGo: "Testti baslaw",
      inviteText: "Huqıq páninen attestatsiyaǵa tayarlanıw ushın biypul testler bar eken. Sen de sınap kór!", inviteCardReady: "Sawǵa testi ashıldı",
      onlyWrong: function (n) { return "Tek qátelerdi islew (" + n + ")"; }, wrongName: "qáteler ústinde", share: "Dosqa jiberiw",
      shareText: function (name, a, b) { return "«" + name + "» testinde " + b + " sorawdan " + a + " ine durıs juwap berdim. Siz de sınap kóriń!"; },
      myPlace: "Sizdiń nátiyjeńiz", toTop: function (n) { return "Eń kúshli 20 lıqqa " + n + " bal qaldı"; }, notInLb: "Test isleń, birneshe minutta reytingde payda bolasız.",
      firstTitle: "Birinshi testti isleń", firstSub: "Birneshe minutta dárejeńizdi bilip alıń.", firstGo: "Baslaw", about: function (n) { return "shama menen " + n + " minut"; }, firstNote: "Nátiyjelerińiz usı jerde shıǵadı.", otherTest: "Basqa test saylaw",
      size: "Soraw teksti ólshemi", sizeSample: "Sorawlar hám juwaplar usınday ólshemde shıǵadı.",
      guardTitle: "Bul sorawlar tek sizge ashılǵan", guardList: ["Hár soraw ústinde sizdiń ID nomerińiz jazılǵan.", "Skrinshot tarqalsa, kimnen shıqqanı kórinedi.", "Sorawlar tarqatılsa, blok jabıladı."], guardOk: "Túsindim, baslaw",
      payRule: "Blok tek sizge ashıladı. Sorawlardı tarqatsańız, blok jabıladı.", payTerm: "Attestatsiya máwsimi tamamlanǵansha ashıq turadı.", closedMsg: "Bul blok jabılǵan. Dawam etiw ushın qayta satıp alıń. Sorawıńız bolsa, Járdem bóliminen adminge jazıń.",
      byTopic: "Temalar boyınsha", weak: "Hálsiz", middle: "Ortasha", strong: "Kúshli", otherTopic: "Basqa sorawlar", fewQ: "Sorawı 3 ten az temaǵa baha berilmeydi.", drillWeak: function (x, n) { return "Hálsiz temanı islew: " + x + " (" + n + ")"; },
      examSet: "Attestatsiya sánesin belgileń", examSetHint: "Neshe kún qalǵanın kórip turasız", examTitle: "Attestatsiya sánesi", examHint: "Sáne tek sizge kórinedi. Qálegen waqıtta ózgertesiz.",
      daysWord: "kún", examLeft: "Attestatsiyaǵa qaldı", examToday: "Búgin attestatsiya. Áwmet!", examPast: "Attestatsiya sánesi ótti", examPastHint: "Jańa sáneni belgileń", save: "Saqlaw", removeDate: "Sáneni óshiriw", badDate: "Búginnen baslap 3 jıl ishindegi sáneni saylań.", change: "Ózgertiw",
      help: "Járdem", helpDesc: "Tólem, soraw-juwaplar, admin menen baylanıs", helpPay: "Qalay tólenedi", helpFaq: "Kóp soralatuǵın sorawlar", helpAsk: "Adminge jazıw", helpAskDesc: "Bot ashıladı, sorawıńızdı jazasız. Juwap ta usı botqa keledi.", helpLink: "Sorawıńız bar ma?",
      helpSteps: ["«Testler» bóliminde kerekli blokti saylań.", "Kórsetilgen bahanı kartaǵa ótkeriń.", "«Tólem ettim» túymesin basıń, bot ashıladı.", "Chek suwretin botqa jiberiń.", "Admin tastıyıqlaǵannan keyin botqa «Blok ashıldı» xabarı keledi. Ondaǵı túymeni basıń."],
      faq: [
        ["Tólemnen aldın sorawlardı kóriwge bola ma?", "Awa. Blokti bassańız, «Biypul sınaq sorawları» túymesi shıǵadı."],
        ["Tóledim, blok qashan ashıladı?", "Admin tólemdi tekserip tastıyıqlaǵannan keyin ashıladı hám bottan xabar keledi. Uzaq kútseńiz, adminge jazıń."],
        ["Chekti jiberdim, biraq bot qabıllamadı.", "Qosımshada blokti ashıp, «Tólem ettim» túymesin qayta basıń, keyin chek suwretin jiberiń."],
        ["Blok ashıldı, biraq qosımshada kórinbey atır.", "Bottaǵı «Blok ashıldı» xabarı astındaǵı túyme arqalı kiriń. Xabardı taba almasańız, adminge jazıń."],
        ["Basqa telefonda da isley me?", "Awa, sol Telegram akkauntıńız benen kirseńiz, ashılǵan bloklar saqlanadı."],
        ["Shınıǵıw hám Imtixannıń ayırmashılıǵı nede?", "Shınıǵıwda juwap birden tekseriledi, waqıt sheklenbegen. Imtixanda hár sorawǵa 1 minut beriledi, nátiyje aqırında shıǵadı."],
        ["Reytingde atımdı jasırsam bola ma?", "Awa, botqa /yashirish dep jazıń. Kúnlik eskertiwdi óshiriw ushın /eslatma dep jazıń."],
        ["Sorawda qáte taptım.", "Adminge jazıń: qaysı klass, qaysı test hám soraw tekstin kórsetiń."]
      ]
    }
  };

  // ---------- Ikonkalar ----------
  function svg(inner, size, color) {
    return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="' + (color || "currentColor") +
      '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  }
  // Bot rasmidagi tarozi. index.html dagi yuklanish ekranida ham shu chizma turadi.
  var LOGO = '<circle cx="512" cy="512" r="500" fill="#0B1733"/><circle cx="512" cy="512" r="482" fill="none" stroke="#C9A24B" stroke-width="26"/><g transform="translate(0 132)"><g stroke="#DDB75F" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M512 196V640M400 654H624" stroke-width="42"/><path d="M262 268C350 268 430 236 512 236S674 268 762 268" stroke-width="38"/><path d="M262 272L176 462M262 272L348 462M762 272L676 462M762 272L848 462" stroke-width="18"/></g><circle cx="512" cy="162" r="40" fill="#EACB7F"/><path d="M146 458H378C378 534 326 576 262 576S146 534 146 458Z" fill="#D2AA52"/><path d="M646 458H878C878 534 826 576 762 576S646 534 646 458Z" fill="#D2AA52"/><circle cx="262" cy="384" r="66" fill="#0B1733" stroke="#F6F1E4" stroke-width="14"/><path d="M236 416L262 350L288 416M245 396H279" fill="none" stroke="#F6F1E4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><circle cx="762" cy="384" r="73" fill="#2FA866"/><path d="M729 387L753 412L797 360" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></g>';
  function logo(size) { return '<svg class="mark" width="' + size + '" height="' + size + '" viewBox="0 0 1024 1024" aria-hidden="true">' + LOGO + "</svg>"; }
  // Mavzu belgisi: sinflarda katta raqam, qolganlarida ikonka
  function topicIco(tp) { return tp.num ? '<div class="ico num-ico">' + tp.num + "</div>" : '<div class="ico">' + svg(ICON[tp.icon] || ICON.doc, 22, "#C9A24B") + "</div>"; }
  var ICON = {
    scales: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0z"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7"/><path d="M9 17h7"/>',
    handshake: '<path d="M3 12l4-4 4 3 4-3 6 5"/><path d="M3 12v5l5 3 4-2 5 2 4-3v-5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><path d="M3 13h18"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    tests: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 12h6"/><path d="M9 16h4"/>',
    cup: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a3 3 0 0 0 3 3"/><path d="M16 6h4v1a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M9 20h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M9 3h6"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    gridsq: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    x: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    book: '<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 5h-7"/><path d="M20 5v13h-7"/>',
    clipcheck: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16"/><path d="M8 3v4"/><path d="M16 3v4"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9.5a2 2 0 0 1 4 0V11"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7"/><path d="M12 17h.01"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8"/><path d="M8 12h5"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    gift: '<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M6 13v7h12v-7"/><path d="M12 9v11"/><path d="M12 9C9 9 7 8 7 6.2 7 5 8 4 9.2 4 11 4 12 6 12 9c0-3 1-5 2.8-5C16 4 17 5 17 6.2 17 8 15 9 12 9z"/>',
    share: '<path d="M12 15V4"/><path d="M8 8l4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.8"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    list: '<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="M4 6h.01"/><path d="M4 12h.01"/><path d="M4 18h.01"/>'
  };

  // ---------- Holat ----------
  var STORE_KEY = "huquq_test_v1";
  var GIFT = "sovga", GIFT_FRIENDS = 3;  // bot.py dagi GIFT_FRIENDS bilan bir xil bo'lsin
  var LANG_KEY = "huquq_test_lang";

  function safeGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }

  function detectLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "uz" || q === "kk") { safeSet(LANG_KEY, q); return q; }
    return safeGet(LANG_KEY) === "kk" ? "kk" : "uz";
  }
  function loadHistory() {
    try { var h = JSON.parse(safeGet(STORE_KEY) || "[]"); return Array.isArray(h) ? h : []; } catch (e) { return []; }
  }
  function saveHistory(h) { safeSet(STORE_KEY, JSON.stringify(h.slice(-200))); }

  var state = { lang: detectLang(), tab: "home", section: null, grants: {}, pay: null, view: "tabs", quiz: null, result: null, sheet: false, history: loadHistory(), timer: null };

  function t() { return I18N[state.lang]; }
  function L(obj) { return obj[state.lang] || obj.uz; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function fmt(sec) { sec = Math.max(0, sec); var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
  function topicById(id) { return window.TOPICS.filter(function (x) { return x.id === id; })[0]; }
  function sectionById(id) { return (window.SECTIONS || []).filter(function (x) { return x.id === id; })[0]; }
  function qCount(id) { return (window.QUESTIONS[id] || []).length; }
  function hasQ(tp) { return qCount(tp.id) > 0; }
  function copyright() {
    var a = (window.CONFIG && window.CONFIG.author) || "Huquq Test";
    return '<p class="copyr">© ' + new Date().getFullYear() + " " + esc(a) + ". " + t().rights + "</p>";
  }
  function baseId(id) { return String(id).split("#")[0]; }
  function topicTitle(id) {
    if (id.indexOf("mixed") === 0) { return t().mixedName; }
    if (id.indexOf("preview:") === 0) { var pt = topicById(id.slice(8)); return (pt ? L(pt.title) : id) + " (" + t().previewName + ")"; }
    if (id.indexOf("#") > 0) {
      if (baseId(id) === GIFT) return L(topicById(GIFT).title);
      var parts = id.split("#"), bt = topicById(parts[0]), tl = (state.tests[parts[0]] || []).filter(function (x) { return x.id === parts[1]; })[0];
      return (bt ? L(bt.title) : parts[0]) + " · " + (tl && tl.title ? L(tl.title) : parts[1].replace(/^t(\d+)$/, "Test-$1"));
    }
    var tp = topicById(id);
    return tp ? L(tp.title) : id;
  }
  function pctOf(r) { return Math.round((r.correct / r.total) * 100); }
  function haptic(kind) { try { tg && tg.HapticFeedback && tg.HapticFeedback.impactOccurred(kind || "light"); } catch (e) {} }
  function answeredCount(qz) { return qz.items.filter(function (i) { return i.picked !== null; }).length; }
  function userName() {
    var u = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
    return u ? ([u.first_name, u.last_name].filter(Boolean).join(" ") || t().guest) : t().guest;
  }

  // ---------- Pullik bloklar (Firebase) ----------
  var GRANTS_KEY = "grants";
  var fsdb = null;
  function db() {
    if (fsdb) return fsdb;
    var cfg = window.CONFIG && window.CONFIG.firebase;
    if (!window.firebase || !cfg || !cfg.projectId) return null;
    try { if (!window.firebase.apps.length) window.firebase.initializeApp(cfg); fsdb = window.firebase.firestore(); } catch (e) { return null; }
    return fsdb;
  }
  function notify(msg) { try { if (tg && tg.showAlert) { tg.showAlert(msg); return; } } catch (e) {} window.alert(msg); }
  function priceOf(id) { var p = window.CONFIG && window.CONFIG.prices; return p && p[id] ? p[id] : ""; }
  function cloud() { return tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast("6.9") ? tg.CloudStorage : null; }
  function parseGrants(s) { try { var o = JSON.parse(s || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
  function loadGrants(done) {
    var c = cloud();
    if (!c) { done(parseGrants(safeGet(GRANTS_KEY))); return; }
    try { c.getItem(GRANTS_KEY, function (err, v) { done(err || !v ? parseGrants(safeGet(GRANTS_KEY)) : parseGrants(v)); }); }
    catch (e) { done(parseGrants(safeGet(GRANTS_KEY))); }
  }
  function saveGrants() {
    var s = JSON.stringify(state.grants);
    safeSet(GRANTS_KEY, s);
    var c = cloud(); if (c) { try { c.setItem(GRANTS_KEY, s, function () {}); } catch (e) {} }
  }
  function fetchGrant(key, cb) {
    var d = db(); if (!d) { cb("nodb"); return; }
    d.collection("grants").doc(key).get().then(function (snap) {
      if (!snap.exists) cb("missing"); else cb(null, snap.data());
    }).catch(function () { cb("error"); });
  }
  // Qaysi blokda savol borligini bot yozib turadi: savoli bor blok o'zi sotuvga ochiladi, bo'shi "Tez orada" bo'ladi.
  // O'qib bo'lmasa, questions.js dagi soon qiymati qoladi.
  function loadCatalog() {
    fetchGrant("public-catalog", function (err, data) {
      if (err || !data || !data.blocks) return;
      var changed = false;
      window.TOPICS.forEach(function (tp) {
        if (!tp.paid || tp.gift) return;
        var b = data.blocks[tp.id], soon = !(b && b.questions > 0);
        tp.soon = soon; tp.info = soon ? null : b; changed = true;
      });
      if (changed && state.view === "tabs" && state.tab === "topics" || state.view === "pay") renderKeepScroll();
    });
  }
  function openBot(param) {
    var bot = window.CONFIG && window.CONFIG.botUsername;
    var url = "https://t.me/" + bot + "?start=" + param;
    try { if (tg && tg.openTelegramLink) { tg.openTelegramLink(url); return; } } catch (e) {}
    window.open(url, "_blank");
  }
  function copyText(text) {
    var done = function () { notify(t().copied); };
    try { navigator.clipboard.writeText(text).then(done, function () {}); } catch (e) {}
  }
  function initGrants() {
    loadGrants(function (g) {
      state.grants = g;
      if (state.view === "tabs") render();
      var key = new URLSearchParams(window.location.search).get("grant");
      if (key && /^[A-Za-z0-9_-]{16,64}$/.test(key)) {
        fetchGrant(key, function (err, data) {
          if (err || !data || !data.topicId) return;
          state.grants[data.topicId] = key; saveGrants();
          var sec = (window.SECTIONS || []).filter(function (s) { return s.topics.indexOf(data.topicId) >= 0; })[0];
          if (data.topicId === GIFT) { state.view = "invite"; state.inviteFrom = "home"; }
          else { state.tab = "topics"; state.view = "tabs"; state.section = sec ? sec.id : null; }
          render(); notify(t().unlockedMsg);
        });
      }
    });
  }

  // ---------- Natijalarni sinxronlash va umumiy reyting (Firebase) ----------
  var UKEY_KEY = "ukey";
  function initUkey() {
    var k = new URLSearchParams(window.location.search).get("k");
    if (k && /^[A-Za-z0-9_-]{16,64}$/.test(k)) { safeSet(UKEY_KEY, k); return k; }
    var s = safeGet(UKEY_KEY);
    return s && /^[A-Za-z0-9_-]{16,64}$/.test(s) ? s : null;
  }
  state.tests = {}; state.testsFor = null; state.ukey = initUkey(); state.ratingTab = "all"; state.lb = null; state.myLb = null;

  function hashKey(key, cb, len) {
    try {
      window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join("");
        cb(hex.slice(0, len || 16));
      }, function () { cb(null); });
    } catch (e) { cb(null); }
  }
  function entryOf(r) { return { topicId: String(r.topicId), correct: r.correct, total: r.total, secs: r.secs, points: r.points, date: r.date }; }
  function mergeHistory(a, b) {
    var seen = {}, out = [];
    a.concat(b).forEach(function (r) {
      if (!r || typeof r.date !== "number" || !r.total || r.topicId == null) return;
      var k = r.date + "|" + r.topicId;
      if (!seen[k]) { seen[k] = true; out.push(entryOf(r)); }
    });
    out.sort(function (x, y) { return x.date - y.date; });
    return out.slice(-200);
  }
  function pushHistory() {
    var d = db(); if (!d || !state.ukey) return;
    try {
      d.collection("histories").doc(state.ukey).set({
        entries: state.history.map(entryOf),
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      }).then(function () { state.sync = "ok"; }).catch(function () { state.sync = "err"; });
    } catch (e) {}
  }
  function pullHistory() {
    var d = db(); if (!d || !state.ukey) return;
    d.collection("histories").doc(state.ukey).get().then(function (snap) {
      var remote = snap.exists && Array.isArray(snap.data().entries) ? snap.data().entries : [];
      var merged = mergeHistory(state.history, remote);
      var changed = merged.length !== state.history.length || merged.length !== remote.length;
      state.history = merged; saveHistory(merged);
      state.sync = "ok";
      if (changed) pushHistory();
      if (state.view === "tabs") render();
    }).catch(function () { state.sync = "err"; });
  }
  // Do'stlarni taklif qilish: nechta do'st qo'shilganini bot shaxsiy hujjatga yozib turadi
  state.inv = { n: 0, names: [] };
  function loadInvite() {
    if (!state.ukey || !db()) return;
    hashKey("taklif:" + state.ukey, function (id) {
      if (!id) return;
      fetchGrant(id, function (err, x) {
        if (err || !x) return;
        state.inv = { n: x.n || 0, names: x.names || [] };
        if (x.grant && state.grants[GIFT] !== x.grant) { state.grants[GIFT] = x.grant; saveGrants(); }
        if (state.view === "invite" || state.view === "tabs" && state.tab === "home") renderKeepScroll();
      });
    }, 32);
  }
  function botLink() {
    var id = state.ukey ? tgId() : "";
    return "https://t.me/" + (window.CONFIG && window.CONFIG.botUsername) + (id ? "?start=ref_" + (+id).toString(36) : "");
  }
  function shareLink(text) {
    var url = "https://t.me/share/url?url=" + encodeURIComponent(botLink()) + "&text=" + encodeURIComponent(text);
    try { if (tg && tg.openTelegramLink) { tg.openTelegramLink(url); return; } } catch (e) {}
    window.open(url, "_blank");
  }
  function loadLeaderboard() {
    var d = db(); if (!d) { state.lb = { err: true }; return; }
    state.lb = { loading: true };
    if (state.ukey && !state.myLb) hashKey(state.ukey, function (h) { state.myLb = h; if (state.lb && state.lb.rows) { loadMyRow(); if (state.tab === "rating" && state.view === "tabs") render(); } });
    d.collection("leaderboard").orderBy("points", "desc").limit(20).get().then(function (qs) {
      var rows = []; qs.forEach(function (doc) { var x = doc.data(); x.id = doc.id; rows.push(x); });
      state.lb = { rows: rows };
      loadMyRow();
      if (state.tab === "rating" && state.view === "tabs") render();
    }).catch(function () { state.lb = { err: true }; if (state.tab === "rating" && state.view === "tabs") render(); });
  }

  // Kuchli 20 talikka kirmagan foydalanuvchining o'z qatori
  function loadMyRow() {
    var lb = state.lb;
    if (!state.myLb || !lb || !lb.rows || lb.me || lb.rows.some(function (r) { return r.id === state.myLb; })) return;
    db().collection("leaderboard").doc(state.myLb).get().then(function (snap) {
      lb.me = snap.exists ? snap.data() : { none: true };
      if (state.lb === lb && state.tab === "rating" && state.view === "tabs") renderKeepScroll();
    }).catch(function () {});
  }

  // ---------- Test ----------
  // Testning barcha savollari (davom ettirishda saqlangan savollar ham shu yerdan qidiriladi)
  function poolOf(topicId) {
    if (topicId.indexOf("preview:") === 0) return (window.PREVIEW || {})[topicId.slice(8)] || [];
    if (topicId.indexOf("mixed") !== 0) return window.QUESTIONS[topicId] || [];
    var sec = sectionById(topicId.split(":")[1]), pool = [];
    (sec ? sec.topics : []).forEach(function (id) { pool = pool.concat(window.QUESTIONS[id] || []); });
    return pool;
  }
  // mode: "practice" (javob darhol tekshiriladi) yoki "exam". only: faqat shu savollar (xatolar ustida ishlash)
  // name: only bitta mavzu savollari bo'lsa, o'sha mavzu nomi
  function buildQuiz(topicId, mode, only, name) {
    var pool = only || poolOf(topicId);
    if (topicId.indexOf("preview:") !== 0) pool = shuffle(pool);  // namunada tartib saqlanadi: eng qizig'i birinchi
    if (!only && topicId.indexOf("mixed") === 0) pool = pool.slice(0, 10);
    var items = pool.map(function (q) { return { q: q, order: shuffle(q.o.map(function (_, i) { return i; })), picked: null }; });
    return { topicId: topicId, mode: mode, sub: only ? name || true : false, items: items, i: 0, startedAt: Date.now(), limit: items.length * 60000 };
  }
  // Savolning mavzusi: Word'dagi «Mavzu:» qatori, aralash testda esa bo'lim nomi. Bo'lmasa null.
  function themeOf(topicId, q) {
    if (q.m && q.m.uz) return { key: q.m.uz, name: L(q.m) };
    if (topicId.indexOf("mixed") !== 0) return null;
    var sec = sectionById(topicId.split(":")[1]), id = (sec ? sec.topics : []).filter(function (x) { return (window.QUESTIONS[x] || []).indexOf(q) >= 0; })[0];
    return id ? { key: id, name: L(topicById(id).title) } : null;
  }
  // Natijani mavzularga bo'ladi: avval eng zaifi. 3 tadan kam savolli mavzuga baho berilmaydi (level yo'q).
  function splitThemes(qz) {
    var by = {}, list = [];
    qz.items.forEach(function (it) {
      var th = themeOf(qz.topicId, it.q), key = th ? "t" + th.key : "";
      if (!by[key]) { by[key] = { key: th ? th.key : "", name: th ? th.name : t().otherTopic, right: 0, total: 0 }; list.push(by[key]); }
      by[key].total++;
      if (it.picked !== null && it.order[it.picked] === it.q.a) by[key].right++;
    });
    if (list.filter(function (x) { return x.key; }).length < 2) return [];
    list.forEach(function (x) { x.pct = Math.round(x.right / x.total * 100); x.level = x.key && x.total >= 3 ? (x.pct < 50 ? "weak" : x.pct < 80 ? "middle" : "strong") : ""; });
    return list.sort(function (a, b) { return (a.level ? 0 : 1) - (b.level ? 0 : 1) || (a.key ? 0 : 1) - (b.key ? 0 : 1) || a.pct - b.pct; });
  }
  function leftSec(qz) { return Math.round((qz.startedAt + qz.limit - Date.now()) / 1000); }
  function clockText(qz) { return fmt(qz.mode === "exam" ? leftSec(qz) : Math.min(5999, Math.round((Date.now() - qz.startedAt) / 1000))); }
  function isLate(qz) { return qz.mode === "exam" && qz.limit > 60000 && leftSec(qz) <= 60; }

  // ---------- Boshlangan testni saqlash ----------
  // Savol matni saqlanmaydi, faqat belgisi: pullik savollar qurilmada qolib ketmasin.
  var QUIZ_KEY = "huquq_test_quiz";
  function tgId() { var u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user; return u ? String(u.id) : ""; }
  function qKey(q) { var s = q.q.uz + "|" + q.o.map(function (o) { return o.uz; }).join("|"), h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + "." + s.length; }
  function saveQuiz() {
    var qz = state.quiz; if (!qz || !answeredCount(qz)) return;
    safeSet(QUIZ_KEY, JSON.stringify({
      u: tgId(), topicId: qz.topicId, title: quizTitle(qz), mode: qz.mode, sub: qz.sub, i: qz.i, at: Date.now(), spent: Date.now() - qz.startedAt, limit: qz.limit,
      items: qz.items.map(function (it) { return { k: qKey(it.q), o: it.order, p: it.picked }; })
    }));
  }
  function dropSaved() { safeSet(QUIZ_KEY, ""); }
  function savedQuiz() {
    try {
      var s = JSON.parse(safeGet(QUIZ_KEY) || "null");
      return s && s.u === tgId() && Array.isArray(s.items) && s.items.length && Date.now() - s.at < 7 * 86400000 ? s : null;
    } catch (e) { return null; }
  }
  function resumeQuiz() {
    var s = savedQuiz(); if (!s) { render(); return; }
    withQuestions(s.topicId, function () {
      var byKey = {}; poolOf(s.topicId).forEach(function (q) { byKey[qKey(q)] = q; });
      var items = s.items.map(function (x) { return { q: byKey[x.k], order: x.o, picked: x.p }; });
      if (items.some(function (it) { return !it.q; })) { dropSaved(); state.view = "tabs"; render(); notify(t().resumeGone); return; }
      runQuiz({ topicId: s.topicId, mode: s.mode, sub: s.sub, items: items, i: Math.min(s.i, items.length - 1), startedAt: Date.now() - s.spent, limit: s.limit });
    });
  }
  function quizTitle(qz) { return topicTitle(qz.topicId) + (qz.sub === true ? " (" + t().wrongName + ")" : qz.sub ? " · " + qz.sub : ""); }

  function normalizeTests(data) {
    if (data.tests && data.tests.length) return data.tests.filter(function (x) { return x && x.questions && x.questions.length; });
    if (data.questions && data.questions.length) return [{ id: "t1", title: { uz: "Test-1", kk: "Test-1" }, questions: data.questions }];
    return [];
  }
  function ensureTests(base, cb) {
    if (state.tests[base]) { cb(null, state.tests[base]); return; }
    var key = state.grants[base]; if (!key) { cb("missing"); return; }
    fetchGrant(key, function (err, data) {
      if (err) { cb(err); return; }
      var tests = normalizeTests(data);
      if (!tests.length) { cb("empty"); return; }
      state.tests[base] = tests; cb(null, tests);
    });
  }

  // ---------- Ogohlantirish: sotib olingan blok birinchi marta ochilganda ----------
  function guardKey() { return "guard" + tgId(); }
  function loadGuard() {
    state.guard = parseGrants(safeGet(guardKey()));
    var c = cloud(); if (!c) return;
    try { c.getItem("guard", function (err, v) { if (!err && v) { var o = parseGrants(v); Object.keys(o).forEach(function (k) { state.guard[k] = 1; }); } }); } catch (e) {}
  }
  function acceptGuard(base) {
    state.guard[base] = 1;
    var v = JSON.stringify(state.guard); safeSet(guardKey(), v);
    var c = cloud(); if (c) { try { c.setItem("guard", v, function () {}); } catch (e) {} }
  }

  // Savollar tayyor bo'lgach cb() chaqiriladi. Pullik blok ochilmagan bo'lsa, to'lov oynasi chiqadi.
  function withQuestions(topicId, cb) {
    var base = baseId(topicId), tp = topicById(base);
    if (!tp || !tp.paid) { cb(); return; }
    if (!state.grants[base]) {
      if (tp.gift) { openInvite(); return; }
      if (tp.soon) { notify(t().comingSoon); return; }
      state.pay = base; state.view = "pay"; render(); return;
    }
    if (!state.guard[base]) {
      state.guardFor = base; state.guardNext = function () { withQuestions(topicId, cb); };
      state.view = "guard"; render(); window.scrollTo(0, 0); return;
    }
    state.view = "loading"; render();
    ensureTests(base, function (err, tests) {
      if (err) {
        if (err === "missing" && tp.gift) { delete state.grants[base]; saveGrants(); state.view = "invite"; notify(t().loadErr); }
        else if (err === "missing") { delete state.grants[base]; saveGrants(); state.pay = base; state.view = "pay"; notify(t().closedMsg); }
        else { state.view = "tabs"; notify(t().loadErr); }
        render(); return;
      }
      var tid = topicId.indexOf("#") > 0 ? topicId.split("#")[1] : null;
      if (tp.gift && !tid) { startQuiz(base + "#" + tests[0].id); return; }
      var test = tid ? tests.filter(function (x) { return x.id === tid; })[0] : null;
      if (!test) { state.testsFor = base; state.view = "tests"; render(); return; }
      window.QUESTIONS[topicId] = test.questions;
      cb();
    });
  }
  function startQuiz(topicId) {
    withQuestions(topicId, function () {
      if (!poolOf(topicId).length) { state.view = "tabs"; state.tab = "topics"; render(); return; }
      state.modeFor = topicId; state.view = "mode"; render(); window.scrollTo(0, 0);
    });
  }
  function beginQuiz(topicId, mode, only, name) {
    var qz = buildQuiz(topicId, mode, only, name);
    if (qz.items.length) runQuiz(qz);
  }
  function runQuiz(qz) {
    stopTimer();
    state.quiz = qz; state.view = "quiz"; state.sheet = false;
    render(); window.scrollTo(0, 0);
    state.timer = setInterval(tick, 1000);
    tick();
  }
  function stopTimer() { if (state.timer) { clearInterval(state.timer); state.timer = null; } }

  function tick() {
    if (!state.quiz) { stopTimer(); return; }
    var el = document.getElementById("timer");
    if (el) { el.textContent = clockText(state.quiz); el.parentNode.classList.toggle("late", isLate(state.quiz)); }
    if (state.quiz.mode === "exam" && leftSec(state.quiz) <= 0) finishQuiz();
    else if (Math.round((Date.now() - state.quiz.startedAt) / 1000) % 5 === 0) saveQuiz();
  }

  function finishQuiz() {
    var qz = state.quiz; if (!qz) return;
    stopTimer(); dropSaved();
    var correct = 0, wrong = [];
    qz.items.forEach(function (it, idx) {
      if (it.picked !== null && it.order[it.picked] === it.q.a) correct++;
      else wrong.push({ n: idx + 1, it: it });
    });
    var total = qz.items.length;
    var secs = Math.min(Math.round((Date.now() - qz.startedAt) / 1000), qz.mode === "exam" ? total * 60 : 5999);
    var res = { topicId: qz.topicId, correct: correct, total: total, secs: secs, points: correct * 10, date: Date.now() };
    if (qz.topicId.indexOf("preview:") !== 0 && !qz.sub) { state.history.push(res); saveHistory(state.history); pushHistory(); state.lb = null; }
    state.result = { res: res, wrong: wrong, mode: qz.mode, sub: qz.sub, title: quizTitle(qz), themes: splitThemes(qz) };
    state.fresh = true;
    state.quiz = null; state.sheet = false; state.view = "result";
    render(); window.scrollTo(0, 0);
  }

  // Testdan chiqish: javob berilgan bo'lsa, keyin davom ettirish uchun saqlanadi
  function exitQuiz() {
    var qz = state.quiz; if (!qz) return;
    if (answeredCount(qz) && !window.confirm(t().exitAsk)) return;
    saveQuiz(); stopTimer();
    var base = baseId(qz.topicId), tp = topicById(base);
    state.quiz = null; state.sheet = false;
    if (qz.topicId.indexOf("#") > 0 && tp && tp.paid && !tp.gift && state.tests[base]) { state.testsFor = base; state.view = "tests"; }
    else { state.view = "tabs"; }
    render(); window.scrollTo(0, 0);
  }
  function shareResult() {
    var r = state.result.res;
    shareLink(t().shareText(state.result.title, r.correct, r.total));
  }

  function requestFinish() {
    var qz = state.quiz; if (!qz) return;
    var left = qz.items.length - answeredCount(qz);
    if (!left && qz.mode === "practice") { finishQuiz(); return; }  // mashqda hammasi ishlangan: qayta so'ramaymiz
    var msg = left > 0 ? t().finishAsk(left) : t().finishAskAll;
    if (window.confirm(msg)) finishQuiz();
  }

  // ---------- Savol matni o'lchami: A, A+, A++ ----------
  var SIZE_KEY = "textSize", SIZES = [1, 1.15, 1.3];
  function applySize(i) { state.size = SIZES[i] ? +i : 0; document.documentElement.style.setProperty("--z", SIZES[state.size]); }

  // ---------- Attestatsiya sanasi ----------
  // "2027-03-15" ko'rinishida saqlanadi: Telegram hisobida (CloudStorage) va shu qurilmada.
  function examKey() { return "examDate" + tgId(); }
  function parseDay(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
  }
  function isoDay(d) { var p = function (x) { return (x < 10 ? "0" : "") + x; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function lastDay() { var d = today(); d.setFullYear(d.getFullYear() + 3); return d; }
  function daysLeft(v) { var d = parseDay(v); return d ? Math.round((d - today()) / 86400000) : null; }
  function loadExam() {
    state.exam = safeGet(examKey()) || "";
    var c = cloud(); if (!c) return;
    try {
      c.getItem("examDate", function (err, v) {
        if (err || (v || "") === state.exam) return;
        if (!v) { c.setItem("examDate", state.exam, function () {}); return; }
        state.exam = v === "-" ? "" : v; safeSet(examKey(), state.exam);
        if (state.view === "tabs" && state.tab === "home") renderKeepScroll();
      });
    } catch (e) {}
  }
  function saveExam(v) {
    state.exam = v; safeSet(examKey(), v);
    var c = cloud(); if (c) { try { c.setItem("examDate", v || "-", function () {}); } catch (e) {} }
  }

  // ---------- Kunlik seriya ----------
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); }
  function streakDays() {
    var set = {}; state.history.forEach(function (h) { set[dayKey(h.date)] = true; });
    var d = new Date(); var n = 0;
    if (!set[dayKey(d.getTime())]) d.setDate(d.getDate() - 1);
    while (set[dayKey(d.getTime())]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // ---------- Ko'rinishlar ----------
  function fmtDate(ts) { var d = new Date(ts); var p = function (x) { return (x < 10 ? "0" : "") + x; }; return p(d.getDate()) + "." + p(d.getMonth() + 1) + "." + d.getFullYear(); }

  // Savol matni: "1) ... 2) ..." va "a) ... b) ..." bandlari alohida qatorlarga ajratiladi
  function questionHtml(text) {
    var re = /(^|[\s;:,.])(\d{1,2}|[a-h])\)\s*/g, m, found = [], next = { n: 1, l: 97 };
    while ((m = re.exec(text))) {
      var num = /\d/.test(m[2]), val = num ? +m[2] : m[2].charCodeAt(0);
      if (val !== (num ? next.n : next.l)) continue;
      next[num ? "n" : "l"]++;
      found.push({ num: num, label: m[2], start: m.index + m[1].length, body: re.lastIndex });
    }
    var parts = found.filter(function (x) { return x.num ? next.n > 2 : next.l > 98; });
    var stem = (parts.length ? text.slice(0, parts[0].start) : text).trim();
    var html = '<h1 class="q-title' + (stem.length > 110 ? " long" : "") + '">' + esc(stem) + "</h1>", after = "";
    parts.forEach(function (x, i) {
      var body = text.slice(x.body, i + 1 < parts.length ? parts[i + 1].start : text.length);
      if (i + 1 === parts.length && body.indexOf("\n") > 0) { after = body.slice(body.indexOf("\n")).trim(); body = body.slice(0, body.indexOf("\n")); }
      if (i === 0 || parts[i - 1].num !== x.num) html += (i ? "</div>" : "") + '<div class="bands">';
      html += '<div class="band"><b>' + x.label + "</b><span>" + esc(body.trim().replace(/[;.,]$/, "")) + "</span></div>";
    });
    return html + (parts.length ? "</div>" : "") + (after ? '<p class="sub">' + esc(after) + "</p>" : "");
  }
  function progress(pct) { return '<div class="bar thin"><i style="width:' + pct + '%"></i></div>'; }
  function backRow(act, label) {
    return '<div class="row" style="gap:8px"><button class="xbtn" data-act="' + act + '" aria-label="' + t().back + '">' + svg(ICON.left, 20) +
      '</button><div class="meta" style="font-size:14px;font-weight:600;color:var(--ink-2)">' + label + "</div></div>";
  }

  function viewResume() {
    var s = savedQuiz(); if (!s) return "";
    var done = s.items.filter(function (x) { return x.p !== null; }).length;
    return '<div class="lead resume"><button class="resume-x" data-act="resumeDrop" aria-label="' + t().resumeDrop + '">' + svg(ICON.x, 18) + '</button><div class="grow"><div class="name">' + esc(s.title || topicTitle(s.topicId)) +
      '</div><div class="meta">' + (s.mode === "exam" ? t().exam : t().practice) + " · " + done + "/" + s.items.length + "</div>" + progress(Math.round(done / s.items.length * 100)) +
      '</div><button class="btn gold" data-act="resume">' + t().resume + "</button></div>";
  }

  function viewCountdown() {
    var n = daysLeft(state.exam);
    if (n === null) return '<button class="card exam-set" data-act="exam"><div class="ico">' + svg(ICON.calendar, 22, "#C9A24B") + '</div><div class="grow"><div class="name">' + t().examSet + '</div><div class="meta">' + t().examSetHint + "</div></div>" + svg(ICON.right, 20, "#AAB3CC") + "</button>";
    var name = n > 0 ? t().examLeft : n === 0 ? t().examToday : t().examPast;
    return '<button class="count' + (n >= 0 && n <= 7 ? " soon" : "") + '" data-act="exam" aria-label="' + name + (n > 0 ? ": " + n + " " + t().daysWord : "") + ". " + t().change + '">' +
      (n > 0 ? '<div class="count-n"><b>' + n + "</b><span>" + t().daysWord + "</span></div>" : '<div class="ico">' + svg(ICON.calendar, 22, "#C9A24B") + "</div>") +
      '<div class="grow"><div class="name">' + name + '</div><div class="meta">' + (n < 0 ? t().examPastHint : fmtDate(+parseDay(state.exam))) + "</div></div>" + svg(ICON.calendar, 20, "#AAB3CC") + "</button>";
  }

  function openInvite() { if (state.view !== "invite") state.inviteFrom = state.tab; state.view = "invite"; render(); window.scrollTo(0, 0); loadInvite(); }
  // Bosh sahifadagi karta. Sovg'a testi ishlangach yo'qoladi, Profilda esa doim turadi.
  function inviteCard() {
    var open = !!state.grants[GIFT];
    return '<button class="card" data-act="invite"><div class="ico">' + svg(ICON.gift, 22, "#C9A24B") + '</div><div class="grow"><div class="name">' + (open ? t().inviteCardReady : t().inviteCard) +
      '</div><div class="meta">' + t().inviteCount(Math.min(GIFT_FRIENDS, state.inv.n)) + "</div></div>" + svg(ICON.right, 20, "#AAB3CC") + "</button>";
  }
  function giftDone() { return state.history.some(function (r) { return baseId(r.topicId) === GIFT; }); }
  function viewInvite() {
    var n = Math.min(GIFT_FRIENDS, state.inv.n), open = !!state.grants[GIFT], steps = "";
    for (var i = 0; i < GIFT_FRIENDS; i++) steps += '<i class="' + (i < n || open ? "on" : "") + '"></i>';
    return '<div class="screen">' + backRow("inviteBack", t().back) + '<div class="list" style="gap:8px"><h1 style="font-size:28px">' + t().inviteTitle + '</h1><p class="sub">' + t().inviteSub + "</p></div>" +
      (open ? '<div class="lead"><div class="sec-t">' + t().inviteReady + '</div><div class="meta" style="font-size:14px">' + t().inviteReadySub + '</div><button class="btn gold" data-act="start" data-id="' + GIFT + '">' + t().inviteGo + "</button></div>" : "") +
      '<div class="lead"><div class="row topbar"><div class="name">' + t().inviteJoined + '</div><div class="name" style="color:var(--gold)">' + n + " / " + GIFT_FRIENDS + '</div></div><div class="steps">' + steps + "</div>" +
      (state.inv.names.length ? state.inv.names.map(function (x) { return '<div class="row" style="gap:10px">' + svg(ICON.check, 18, "#5FD39A") + "<span>" + esc(x) + "</span></div>"; }).join("") : '<div class="meta">' + t().inviteNone + "</div>") + "</div>" +
      '<button class="btn ' + (open ? "ghost" : "gold") + '" data-act="inviteSend">' + t().inviteSend + '</button><p class="sub" style="font-size:13px">' + (state.ukey ? t().inviteRule : t().syncOff) + "</p></div>";
  }

  function viewExam() {
    var has = parseDay(state.exam);
    return '<div class="screen">' + backRow("examBack", t().back) + '<div class="list" style="gap:8px"><h1 style="font-size:28px">' + t().examTitle + '</h1><p class="sub">' + t().examHint + "</p></div>" +
      '<input id="examDate" class="date" type="date" aria-label="' + t().examTitle + '" min="' + isoDay(today()) + '" max="' + isoDay(lastDay()) + '" value="' + (has && daysLeft(state.exam) >= 0 ? state.exam : "") + '">' +
      '<div class="list"><button class="btn gold" data-act="examSave">' + t().save + "</button>" + (has ? '<button class="btn ghost" data-act="examDrop">' + t().removeDate + "</button>" : "") + "</div></div>";
  }

  function viewGuard() {
    return '<div class="screen">' + backRow("guardBack", topicTitle(state.guardFor)) +
      '<div class="list center" style="gap:14px;padding-top:12px"><div class="sico gold" style="width:72px;height:72px;border-radius:36px">' + svg(ICON.shield, 34, "#0F1E3D") + '</div><h1 style="font-size:26px">' + t().guardTitle + "</h1></div>" +
      '<div class="bands">' + t().guardList.map(function (x, i) { return '<div class="band"><b>' + (i + 1) + "</b><span>" + x + "</span></div>"; }).join("") + "</div>" +
      '<button class="btn gold spacer" data-act="guardOk">' + t().guardOk + "</button></div>";
  }

  function viewMode() {
    var id = state.modeFor, pool = poolOf(id), n = id.indexOf("mixed") === 0 ? Math.min(10, pool.length) : pool.length;
    var card = function (mode, icon, name, desc) {
      return '<button class="sec' + (mode === "practice" ? " first" : "") + '" data-act="begin" data-mode="' + mode + '"><div class="row" style="gap:14px;width:100%"><div class="sico' + (mode === "practice" ? " gold" : "") +
        '" style="margin:0;flex-shrink:0">' + svg(ICON[icon], 22, mode === "practice" ? "#0F1E3D" : "#C9A24B") + '</div><div class="grow"><div class="sec-t">' + name + '</div><div class="meta" style="font-size:14px">' + desc + "</div></div>" +
        svg(ICON.right, 20, "#C9A24B") + "</div></button>";
    };
    return '<div class="screen">' + backRow("modeBack", t().back) +
      '<div class="list" style="gap:8px"><h1 style="font-size:28px">' + esc(topicTitle(id)) + '</h1><p class="sub">' + t().questionsN(n) + " · " + t().pickMode + "</p></div>" +
      '<div class="list" style="gap:14px">' + card("practice", "book", t().practice, t().practiceDesc) + card("exam", "clock", t().exam, t().examDesc(n)) + "</div></div>";
  }

  function firstTopic() {
    var free = window.TOPICS.filter(function (tp) { return !tp.paid && hasQ(tp); }), pick = window.CONFIG && window.CONFIG.firstTopic;
    return free.filter(function (tp) { return tp.id === pick; })[0] || free[0];
  }
  // Har holatda bitta tilla tugma: tugallanmagan test -> Davom ettirish, yangi odam -> Boshlash, qolganlar -> Test boshlash
  function viewHome() {
    var h = state.history, n = h.length, resume = viewResume(), first = !n && !resume ? firstTopic() : null;
    var head = '<div class="screen"><div class="row topbar"><div class="row brand">' + logo(48) + t().appName + '</div><button class="xbtn" data-act="help" aria-label="' + t().help + '">' + svg(ICON.help, 22) + "</button></div>" +
      '<div class="list" style="gap:6px"><h1>' + esc(t().hello(userName())) + '</h1><p class="sub">' + (first ? t().firstSub : t().helloSub) + "</p></div>";
    var other = '<button class="card" data-act="tab" data-tab="topics"><div class="ico">' + svg(ICON.tests, 22, "#C9A24B") + '</div><div class="grow"><div class="name">' + t().otherTest + "</div></div>" + svg(ICON.right, 20, "#AAB3CC") + "</button>";
    if (first) {
      var q = qCount(first.id);
      return head + '<div class="lead"><div class="sec-t">' + t().firstTitle + '</div><div class="meta" style="font-size:14px">' + esc(L(first.title)) + " · " + t().questionsN(q) + " · " + t().about(q) +
        '</div><button class="btn gold" data-act="first">' + t().firstGo + "</button></div>" + viewCountdown() + other + '<p class="sub center" style="font-size:14px;padding:8px 0">' + t().firstNote + "</p></div>";
    }
    var html = head + viewCountdown() + (resume ? resume + other : '<button class="btn gold" data-act="tab" data-tab="topics">' + t().startTest + "</button>") + (giftDone() ? "" : inviteCard());
    if (!n) return html + '<p class="sub center" style="font-size:14px;padding:8px 0">' + t().firstNote + "</p></div>";
    var best = Math.max.apply(null, h.map(pctOf)), avg = Math.round(h.reduce(function (s, r) { return s + r.correct / r.total; }, 0) / n * 100);
    var recent = h.slice(-5).reverse();
    return html + '<div class="strip">' + [[best + "%", t().best], [avg + "%", t().avg], [n, t().attempts], [streakDays() + " " + t().dayWord, t().streak]].map(function (x) {
      return "<div><b>" + x[0] + "</b><span>" + x[1] + "</span></div>";
    }).join("") + '</div><div class="row topbar" style="margin-top:6px"><div class="name">' + t().yourResults + '</div><div class="meta">' + t().lastN(recent.length) + '</div></div><div class="list">' + recent.map(function (r) {
      return '<div class="card"><div class="grow"><div class="name">' + esc(topicTitle(r.topicId)) + '</div><div class="meta">' + fmtDate(r.date) + " · " + fmt(r.secs) +
        " · " + r.correct + "/" + r.total + '</div></div><div class="pct">' + pctOf(r) + "%</div></div>";
    }).join("") + "</div></div>";
  }

  function viewTopics() {
    if (state.section === "mine") return viewMine();
    var sec = state.section ? sectionById(state.section) : null;
    if (sec && sec.soon) sec = state.section = null;
    if (!sec) {
      var cards = (window.SECTIONS || []).map(function (s, idx) {
        var first = idx === 0;
        return '<button class="sec' + (first ? " first" : "") + '" data-act="section" data-id="' + s.id + '"' + (s.soon ? " disabled" : "") + '><div class="row" style="justify-content:space-between;width:100%">' +
          '<div class="sico' + (first ? " gold" : "") + '" style="width:52px;height:52px">' + svg(ICON[s.icon] || ICON.doc, 26, first ? "#0F1E3D" : "#C9A24B") + "</div>" + (s.soon ? '<span class="soonb">' + t().comingSoon + "</span>" : svg(ICON.right, 22, "#C9A24B")) + "</div>" +
          '<div class="sec-t">' + esc(L(s.title)) + '</div><div class="meta" style="font-size:14px">' + esc(L(s.desc)) + "</div></button>";
      }).join("");
      return '<div class="screen"><div class="list" style="gap:8px"><h1>' + t().tabs.topics + '</h1><p class="sub">' + t().sectionHint + "</p></div>" +
        '<div class="list" style="gap:14px">' + cards +
        '<button class="card" data-act="section" data-id="mine"><div class="ico">' + svg(ICON.list, 22, "#C9A24B") + '</div><div class="grow"><div class="name">' + t().mine +
        '</div><div class="meta">' + t().mineDesc + "</div></div>" + svg(ICON.right, 20, "#AAB3CC") + "</button></div></div>";
    }
    var tps = sec.topics.map(topicById).filter(Boolean);
    var total = tps.reduce(function (s, tp) { return s + qCount(tp.id); }, 0);
    var rows = tps.map(function (tp) {
      var n = qCount(tp.id), paid = !!tp.paid, open = paid && !!state.grants[tp.id], soon = paid && !open && !!tp.soon;
      var enabled = paid ? !soon : n > 0;
      var info = paid && tp.info, best = null, done = {};
      state.history.forEach(function (r) { if (baseId(r.topicId) === tp.id) { done[r.topicId] = 1; best = Math.max(best || 0, pctOf(r)); } });
      var doneN = info ? Math.min(info.tests, Object.keys(done).length) : 0, pct = open && info ? Math.round(doneN / info.tests * 100) : !paid && best !== null ? best : null;
      var meta = soon ? t().comingSoon : info ? t().testsQ(info.tests, info.questions) + (open ? "<br>" + t().doneOf(doneN, info.tests) : priceOf(tp.id) ? "<br>" + esc(priceOf(tp.id)) : "") : paid ? (open ? t().unlocked : t().paidLabel + (priceOf(tp.id) ? " · " + priceOf(tp.id) : "")) : (n ? t().questionsN(n) + (best !== null ? " · " + t().bestLbl + " " + best + "%" : "") : t().comingSoon);
      var tail = soon ? "" : paid ? (open ? svg(ICON.check, 20, "#5FD39A") : svg(ICON.lock, 20, "#C9A24B")) : (n ? svg(ICON.right, 20, "#AAB3CC") : "");
      return '<button class="card" data-act="start" data-id="' + tp.id + '"' + (enabled ? "" : " disabled") + '>' + topicIco(tp) + '<div class="grow"><div class="name">' + esc(L(tp.title)) + '</div><div class="meta">' + meta + "</div>" + (pct !== null ? progress(pct) : "") + "</div>" + tail + "</button>";
    }).join("");
    return '<div class="screen"><div class="row" style="gap:8px"><button class="xbtn" data-act="sectionBack" aria-label="' + t().back + '">' + svg(ICON.left, 20) + '</button><div class="meta" style="font-size:14px;font-weight:600;color:var(--ink-2)">' + t().tabs.topics + "</div></div>" +
      '<div class="list" style="gap:8px"><h1 style="font-size:28px">' + esc(L(sec.title)) + '</h1><p class="sub">' + t().pickTopic + "</p></div>" +
      '<div class="list">' + rows + "</div>" +
      (total ? '<button class="btn gold spacer" data-act="start" data-id="mixed:' + sec.id + '">' + t().mixedSection + "</button>" : "") + "</div>";
  }

  var MARK_OK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="✓"><path class="draw" d="M5 12l5 5 9-10"/></svg>';
  var MARK_BAD = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" role="img" aria-label="×"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function viewQuiz() {
    var qz = state.quiz, it = qz.items[qz.i], n = qz.items.length;
    var keys = ["A", "B", "C", "D", "E", "F"];
    var shown = qz.mode === "practice" && it.picked !== null;  // mashqda javob berilgan savol darhol tekshiriladi
    var rightPos = it.order.indexOf(it.q.a), good = it.picked === rightPos;
    var ans = answeredCount(qz);
    var pct = Math.round((ans / n) * 100);
    var opts = it.order.map(function (orig, pos) {
      var cls = shown ? (pos === rightPos ? " ok" : pos === it.picked ? " bad" : " dim") : pos === it.picked ? " sel" : "";
      return '<button class="opt' + cls + '" data-act="pick" data-pos="' + pos + '"' + (shown ? " disabled" : "") + '><span class="key">' + (shown && pos === rightPos ? MARK_OK : shown && pos === it.picked ? MARK_BAD : keys[pos]) +
        "</span><span>" + esc(L(it.q.o[orig])) + "</span></button>";
    }).join("");
    var verdict = shown ? '<div class="note ' + (good ? "ok" : "bad") + '" role="status"><b>' + (good ? t().right : t().wrongIs + esc(L(it.q.o[it.q.a]))) + "</b>" + (L(it.q.e) ? "<span>" + esc(L(it.q.e)) + "</span>" : "") + "</div>" : "";
    var first = qz.i === 0, last = qz.i === n - 1;
    var html = '<div class="screen' + (shown && state.justPicked ? " go" : "") + '" style="padding-bottom:12px"><div class="row topbar"><div class="row" style="gap:10px"><button class="exitb" data-act="exitQuiz" aria-label="' + t().exitTest + '">' + t().exitBtn + '</button><div class="chip timer' + (isLate(qz) ? " late" : "") + '">' + svg(ICON.clock, 18) + '<span id="timer">' + clockText(qz) + "</span></div></div>" +
      (last ? "" : '<button class="finish" data-act="finish">' + t().finish + "</button>") + "</div>" +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="row topbar"><div class="meta" style="font-size:14px"><b style="color:var(--ink)">' + t().questionOf(qz.i + 1, n).replace(/(\d+)/, "$1") + '</b></div><div class="meta">' + t().marked(ans, n) + "</div></div>" +
      '<div class="meta" style="margin-top:-8px">' + esc(quizTitle(qz)) + " · " + (qz.mode === "exam" ? t().exam : t().practice) + "</div>" +
      questionHtml(L(it.q.q)) +
      '<div class="list">' + opts + verdict + "</div></div>" +
      '<div class="qbar"><button class="qb prev" data-act="prev"' + (first ? " disabled" : "") + ">" + svg(ICON.left, 18) + t().prev + "</button>" +
      '<button class="qb gridbtn" data-act="grid" aria-label="' + t().gridLabel + '">' + svg(ICON.gridsq, 22) + "</button>" +
      (last ? '<button class="qb nextb last" data-act="finish">' + t().finishTest + "</button></div>" : '<button class="qb nextb" data-act="next">' + t().next + svg(ICON.right, 18, "currentColor") + "</button></div>");
    if (state.sheet) html += viewSheet(qz, ans, n);
    return html;
  }

  function viewSheet(qz, ans, n) {
    var cells = qz.items.map(function (it, idx) {
      var cls = "num" + (idx === qz.i ? " cur" : it.picked === null ? "" : qz.mode === "exam" ? " done" : it.order[it.picked] === it.q.a ? " ok" : " bad");
      return '<button class="' + cls + '" data-act="jump" data-i="' + idx + '">' + (idx + 1) + "</button>";
    }).join("");
    return '<div class="sheet-back" data-act="closeSheet"><div class="sheet" role="dialog" aria-label="' + t().questions + '">' +
      '<div class="row topbar"><div class="list" style="gap:4px"><div class="name" style="font-size:20px">' + t().questions + '</div><div class="meta">' + t().sheetSub(ans, n) +
      '</div></div><button class="xbtn" data-act="closeSheet" aria-label="' + t().close + '">' + svg(ICON.x, 20) + "</button></div>" +
      '<div class="nums">' + cells + "</div>" +
      '<button class="btn green" data-act="finish">' + svg(ICON.check, 20) + '<span style="margin-left:8px">' + t().finishTest + "</span></button></div></div>";
  }

  function viewThemes(list) {
    if (!list.length) return "";
    return '<div class="note themes"><b>' + t().byTopic + "</b>" + list.map(function (x, i) {
      return '<div class="theme ' + x.level + '"><div class="theme-top"><span>' + esc(x.name) + '</span><span class="meta">' + (x.level ? "<em>" + t()[x.level] + "</em> · " : "") + x.right + "/" + x.total +
        '</span></div><div class="bar"><i style="width:' + x.pct + "%;animation-delay:" + (350 + Math.min(i, 8) * 130) + 'ms"></i></div></div>';
    }).join("") + (list.some(function (x) { return x.key && !x.level; }) ? '<span class="meta">' + t().fewQ + "</span>" : "") + "</div>";
  }
  function weakTheme() {
    var w = state.result.themes[0];
    if (!w || !w.level || w.level === "strong") return null;
    w.qs = poolOf(state.result.res.topicId).filter(function (q) { var th = themeOf(state.result.res.topicId, q); return th && th.key === w.key; });
    return w;
  }
  // O'rtadagi son halqa bilan birga sanaladi
  function countUp(el, to, total) {
    var start = null;
    var step = function (now) {
      if (start === null) start = now;
      var k = Math.min(1, (now - start) / 1000);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + "/" + total;
      if (k < 1 && document.body.contains(el)) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }

  function viewResult() {
    var r = state.result.res, pct = pctOf(r), wrong = state.result.wrong;
    var isPrev = r.topicId.indexOf("preview:") === 0, weak = weakTheme(), arc = 2 * Math.PI * 76;
    var mistakes = wrong.length ? wrong.map(function (w) {
      var it = w.it;
      var mine = it.picked === null ? t().noAnswer : esc(L(it.q.o[it.order[it.picked]]));
      return '<div class="note bad"><b>' + t().mistakeN(w.n) + "</b><span style=\"color:var(--ink);font-weight:500;white-space:pre-line\">" + esc(L(it.q.q)) + "</span>" +
        '<span style="color:var(--bad)">× ' + mine + "</span><span style=\"color:var(--ok)\">✓ " + esc(L(it.q.o[it.q.a])) + "</span>" + (L(it.q.e) ? "<span>" + esc(L(it.q.e)) + "</span>" : "") + "</div>";
    }).join("") : '<div class="note ok"><b>' + t().noMistakes + "</b></div>";
    return '<div class="screen' + (state.fresh ? " run" : "") + '"><div class="brand row" style="font-size:14px;font-weight:600;color:var(--ink-2)">' + esc(state.result.title) + ": " + t().resultTitle + "</div>" +
      '<div class="score" role="img" aria-label="' + r.correct + "/" + r.total + " " + t().rightAnswers + '"><svg width="160" height="160" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="76" fill="none" stroke="var(--line)" stroke-width="8"/>' +
      (r.correct ? '<circle class="ring" style="--arc:' + arc.toFixed(1) + '" cx="80" cy="80" r="76" fill="none" stroke="' + (pct >= 60 ? "var(--gold)" : "var(--bad)") + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + arc.toFixed(1) + '" stroke-dashoffset="' + (arc * (1 - pct / 100)).toFixed(1) + '" transform="rotate(-90 80 80)"/>' : "") +
      '</svg><strong id="scoreN">' + r.correct + "/" + r.total + "</strong><span>" + t().rightAnswers + "</span></div>" +
      '<div class="list center" style="gap:8px"><h1 style="font-size:28px">' + t().verdict(pct) + '</h1><p class="sub">' + t().verdictSub(pct) + "</p></div>" +
      '<div class="stats"><div class="stat"><b>' + fmt(r.secs) + "</b><span>" + t().spent + "</span></div>" + (isPrev || state.result.sub ? "" : '<div class="stat"><b>+' + r.points + "</b><span>" + t().points + "</span></div>") + "</div>" +
      viewThemes(state.result.themes) +
      (weak ? '<button class="btn gold tall" data-act="drillWeak">' + esc(t().drillWeak(weak.name, weak.qs.length)) + "</button>" : "") +
      (wrong.length && wrong.length < r.total ? '<button class="btn ' + (weak ? "ghost" : "gold") + '" data-act="retryWrong">' + t().onlyWrong(wrong.length) + "</button>" : "") +
      (state.result.sub ? "" : '<button class="btn ghost" data-act="share">' + svg(ICON.share, 18) + '<span style="margin-left:8px">' + t().share + "</span></button>") +
      (wrong.length ? '<div class="name">' + t().mistakesTitle + "</div>" : "") + '<div class="list">' + mistakes + "</div>" +
      '<div class="list spacer">' + (isPrev && topicById(r.topicId.slice(8)) && !state.grants[r.topicId.slice(8)] ? (topicById(r.topicId.slice(8)).info ? '<p class="sub center">' + t().previewMore(topicById(r.topicId.slice(8)).info.questions) + "</p>" : "") + '<button class="btn gold" data-act="buyFromPreview" data-id="' + esc(r.topicId.slice(8)) + '">' + t().buyFull + "</button>" : "") +
      '<button class="btn ' + (isPrev || weak || wrong.length && wrong.length < r.total ? "ghost" : "gold") + '" data-act="retry">' + t().retry + '</button><button class="btn ghost" data-act="goTopics">' + t().toTopics + "</button></div></div>";
  }

  function viewRating() {
    var tab = state.ratingTab === "topics" ? "topics" : "all";
    var seg = '<div class="seg"><button data-act="ratingTab" data-tab="all" class="' + (tab === "all" ? "on" : "") + '">' + t().ratingAll +
      '</button><button data-act="ratingTab" data-tab="topics" class="' + (tab === "topics" ? "on" : "") + '">' + t().ratingTopics + "</button></div>";
    if (tab === "topics") return viewTopicRating(seg);
    if (!state.lb) loadLeaderboard();
    var body, lb = state.lb || {};
    if (lb.loading || !lb.rows && !lb.err) body = '<div class="empty">' + t().loading + "</div>";
    else if (lb.err) body = '<div class="empty">' + t().lbErr + "</div>";
    else if (!lb.rows.length) body = '<div class="empty">' + t().lbEmpty + "</div>";
    else {
      var row = function (r, place, me) {
        return '<div class="card' + (me ? " me" : "") + '"><div class="place">' + place + '</div><div class="grow"><div class="name">' + esc(r.name || "?") + (me ? ' <span class="meta">(' + t().you + ")</span>" : "") +
          '</div><div class="meta">' + t().testsN(+r.tests || 0) + " · " + (+r.avg || 0) + '%</div></div><div class="pct">' + (+r.points || 0) + "</div></div>";
      };
      var isMe = function (r) { return !!state.myLb && r.id === state.myLb; };
      var podium = lb.rows.length >= 3 ? [1, 0, 2] : [];
      body = (podium.length ? '<div class="podium">' + podium.map(function (i) {
        var r = lb.rows[i];
        return '<div class="pod p' + (i + 1) + (isMe(r) ? " me" : "") + '"><div class="medal">' + (i + 1) + '</div><div class="name">' + esc(r.name || "?") + "</div>" + (isMe(r) ? '<div class="meta">(' + t().you + ")</div>" : "") +
          '<div class="pct">' + (+r.points || 0) + '</div><div class="meta">' + (+r.avg || 0) + "%</div></div>";
      }).join("") + "</div>" : "") + '<div class="list">' + lb.rows.slice(podium.length).map(function (r, i) { return row(r, i + podium.length + 1, isMe(r)); }).join("") + "</div>";
      if (lb.me) {
        var lastPts = +lb.rows[lb.rows.length - 1].points || 0;
        body += '<div class="mine"><div class="label">' + t().myPlace + "</div>" + (lb.me.none ? '<div class="card me"><div class="meta">' + t().notInLb + "</div></div>" :
          row(lb.me, "20+", true) + '<div class="meta">' + t().toTop(Math.max(10, lastPts - (+lb.me.points || 0) + 10)) + "</div>") + "</div>";
      }
    }
    return '<div class="screen"><div class="list" style="gap:8px"><h1>' + t().ratingTitle + '</h1><p class="sub">' + t().lbHint + "</p></div>" + seg + body + "</div>";
  }

  function viewTopicRating(seg) {
    var rows = window.TOPICS.filter(function (tp) {
      return hasQ(tp) || state.history.some(function (r) { return baseId(r.topicId) === tp.id; });
    }).map(function (tp) {
      var best = null;
      state.history.forEach(function (r) { if (baseId(r.topicId) === tp.id) { var p = pctOf(r); if (best === null || p > best) best = p; } });
      return '<div class="card">' + topicIco(tp) + '<div class="grow"><div class="name">' + esc(L(tp.title)) +
        '</div></div><div class="pct">' + (best === null ? '<span class="meta">' + t().ratingNone + "</span>" : best + "%") + "</div></div>";
    }).join("");
    return '<div class="screen"><div class="list" style="gap:8px"><h1>' + t().ratingTitle + '</h1><p class="sub">' + t().ratingHint + "</p></div>" + seg + '<div class="list">' + rows + "</div></div>";
  }

  function viewProfile() {
    var u = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
    var name = userName();
    var handle = u && u.username ? "@" + u.username : "";
    var pts = state.history.reduce(function (s, h) { return s + h.points; }, 0);
    var n = state.history.length;
    var avg = n ? Math.round(state.history.reduce(function (s, h) { return s + h.correct / h.total; }, 0) / n * 100) : 0;
    return '<div class="screen"><h1>' + t().profileTitle + "</h1>" +
      '<div class="row" style="gap:14px"><div class="avatar">' + esc((name || "?").charAt(0).toUpperCase()) + '</div><div class="grow"><div class="name" style="font-size:18px">' + esc(name) +
      '</div><div class="meta">' + esc(handle) + "</div></div></div>" +
      '<div class="stats"><div class="stat"><b>' + pts + "</b><span>" + t().total + '</span></div><div class="stat"><b>' + n + "</b><span>" + t().tests +
      '</span></div><div class="stat"><b>' + avg + "%</b><span>" + t().avg + "</span></div></div>" +
      '<div class="list" style="gap:10px"><div class="label">' + t().language + '</div><div class="seg"><button data-act="lang" data-lang="uz" class="' + (state.lang === "uz" ? "on" : "") +
      '">O\'zbekcha</button><button data-act="lang" data-lang="kk" class="' + (state.lang === "kk" ? "on" : "") + '">Qaraqalpaqsha</button></div><p class="sub" style="font-size:13px">' + t().languageHint + "</p></div>" +
      '<div class="list" style="gap:10px"><div class="label">' + t().size + '</div><div class="seg">' + ["A", "A+", "A++"].map(function (x, i) {
        return '<button data-act="size" data-i="' + i + '" aria-pressed="' + (state.size === i) + '" class="' + (state.size === i ? "on" : "") + '" style="font-size:' + (15 + i * 3) + 'px">' + x + "</button>";
      }).join("") + '</div><p class="sample">' + t().sizeSample + "</p></div>" +
      inviteCard() + '<button class="card" data-act="help"><div class="ico">' + svg(ICON.help, 22, "#C9A24B") + '</div><div class="grow"><div class="name">' + t().help + '</div><div class="meta">' + t().helpDesc + "</div></div>" + svg(ICON.right, 20, "#AAB3CC") + "</button>" +
      '<p class="sub" style="font-size:13px">' + (state.ukey ? t().syncOn : t().syncOff) + "</p>" + copyright() + "</div>";
  }

  function viewHelp() {
    return '<div class="screen">' + backRow("helpBack", t().back) + '<h1 style="font-size:28px">' + t().help + "</h1>" +
      '<button class="cta" data-act="askAdmin"><div class="sico gold">' + svg(ICON.chat, 22, "#0F1E3D") + '</div><div class="grow"><div class="name">' + t().helpAsk + '</div><div class="meta">' + t().helpAskDesc + "</div></div>" + svg(ICON.right, 20, "#C9A24B") + "</button>" +
      '<div class="list" style="gap:10px"><div class="label">' + t().helpPay + '</div><div class="bands">' + t().helpSteps.map(function (x, i) { return '<div class="band"><b>' + (i + 1) + "</b><span>" + x + "</span></div>"; }).join("") + "</div></div>" +
      '<div class="list" style="gap:10px"><div class="label">' + t().helpFaq + "</div>" + t().faq.map(function (x) {
        return '<details class="faq"><summary><span>' + x[0] + "</span>" + svg(ICON.right, 18, "#C9A24B") + "</summary><p>" + x[1] + "</p></details>";
      }).join("") + "</div></div>";
  }

  function viewTests() {
    var base = state.testsFor, tp = topicById(base), tests = state.tests[base] || [];
    var rows = tests.map(function (x, i) {
      var id = base + "#" + x.id, best = null;
      state.history.forEach(function (r) { if (r.topicId === id) { var p = pctOf(r); if (best === null || p > best) best = p; } });
      var meta = t().questionsN(x.questions.length) + (best !== null ? " · " + t().bestLbl + " " + best + "%" : "");
      var title = x.title ? L(x.title) : "Test-" + (i + 1);
      return '<button class="card" data-act="start" data-id="' + esc(id) + '"><div class="ico">' + svg(ICON.clipcheck, 22, "#C9A24B") +
        '</div><div class="grow"><div class="name">' + esc(title) + '</div><div class="meta">' + meta + "</div></div>" +
        (best !== null ? svg(ICON.check, 20, "#5FD39A") : svg(ICON.right, 20, "#AAB3CC")) + "</button>";
    }).join("");
    return '<div class="screen"><div class="row" style="gap:8px"><button class="xbtn" data-act="testsBack" aria-label="' + t().back + '">' + svg(ICON.left, 20) +
      '</button><div class="meta" style="font-size:14px;font-weight:600;color:var(--ink-2)">' + t().tabs.topics + "</div></div>" +
      '<div class="list" style="gap:8px"><h1 style="font-size:28px">' + esc(tp ? L(tp.title) : base) + '</h1><p class="sub">' + t().pickTest + "</p></div>" +
      '<div class="list">' + rows + "</div>" + copyright() + "</div>";
  }

  function viewMine() {
    var tab = state.mineTab === "done" ? "done" : "bought";
    var boughtTopics = window.TOPICS.filter(function (tp) { return tp.paid && state.grants[tp.id]; });
    var doneList = state.history.slice().reverse().slice(0, 50);
    var body;
    if (tab === "bought") {
      body = boughtTopics.length ? '<div class="list">' + boughtTopics.map(function (tp) {
        return '<button class="card" data-act="start" data-id="' + tp.id + '">' + topicIco(tp) + '<div class="grow"><div class="name">' + esc(L(tp.title)) + '</div><div class="meta">' + t().unlocked + "</div></div>" + svg(ICON.check, 20, "#5FD39A") + "</button>";
      }).join("") + "</div>" : '<div class="empty">' + t().noBought + "</div>";
    } else {
      body = doneList.length ? '<div class="list">' + doneList.map(function (r) {
        return '<button class="card" data-act="start" data-id="' + esc(r.topicId) + '"><div class="grow"><div class="name">' + esc(topicTitle(r.topicId)) + '</div><div class="meta">' +
          fmtDate(r.date) + " · " + fmt(r.secs) + " · " + r.correct + "/" + r.total + '</div></div><div class="pct">' + pctOf(r) + "%</div></button>";
      }).join("") + "</div>" : '<div class="empty">' + t().noResults + "</div>";
    }
    return '<div class="screen"><div class="row" style="gap:8px"><button class="xbtn" data-act="sectionBack" aria-label="' + t().back + '">' + svg(ICON.left, 20) +
      '</button><div class="meta" style="font-size:14px;font-weight:600;color:var(--ink-2)">' + t().tabs.topics + "</div></div>" +
      '<h1 style="font-size:28px">' + t().mine + "</h1>" +
      '<div class="seg"><button data-act="mineTab" data-tab="bought" class="' + (tab === "bought" ? "on" : "") + '">' + t().bought + " (" + boughtTopics.length +
      ')</button><button data-act="mineTab" data-tab="done" class="' + (tab === "done" ? "on" : "") + '">' + t().doneTab + " (" + state.history.length + ")</button></div>" + body + "</div>";
  }

  function viewPay() {
    var tp = topicById(state.pay), card = (window.CONFIG && window.CONFIG.card) || {};
    var price = priceOf(tp.id), info = tp.info && tp.info.questions > 0 ? tp.info : null;  // sonlar bazadan; yuklanmasa raqamsiz ko'rinadi
    var sum = +String(price).replace(/\D/g, ""), one = info && sum ? Math.round(sum / info.questions) : 0;
    return '<div class="screen"><div class="row" style="gap:8px"><button class="xbtn" data-act="payBack" aria-label="' + t().back + '">' + svg(ICON.left, 20) +
      '</button><div class="meta" style="font-size:14px;font-weight:600;color:var(--ink-2)">' + t().payTitle + "</div></div>" +
      '<div class="list center" style="gap:12px">' + (tp.num ? '<div class="ico num-ico big">' + tp.num + "</div>" : '<div class="sico gold" style="width:64px;height:64px;border-radius:32px">' + svg(ICON.lock, 30, "#0F1E3D") + "</div>") +
      '<h1 style="font-size:26px">' + esc(L(tp.title)) + "</h1>" +
      "</div>" +
      '<div class="offer">' + (info ? '<span class="meta" style="font-size:14px">' + t().offerTop + "</span><b>" + info.questions + '</b><span class="name">' + t().offerQ + "</span>" : "") +
      (price ? '<div class="offer-p"><span class="meta" style="font-size:14px">' + t().payPrice + '</span><span class="name" style="font-size:20px">' + esc(price) + "</span></div>" : "") +
      (one ? '<span class="meta one">' + t().offerOne(one) + "</span>" : "") + "</div>" +
      '<div class="note"><b>' + t().inside + "</b>" + [info ? t().offerTests(info.tests, info.questions) : "", t().offerAgain, t().insideModes, t().insideMistakes, t().offerTerm].filter(Boolean).map(function (x) {
        return '<span class="tick">' + svg(ICON.check, 16, "#5FD39A") + x + "</span>";
      }).join("") + "</div>" +
      '<button class="btn gold" data-act="payGo">' + (info ? t().offerGo(info.questions) : t().buyFull) + "</button>" +
      (window.PREVIEW && window.PREVIEW[tp.id] && window.PREVIEW[tp.id].length ? '<button class="btn ghost" data-act="preview" data-id="' + tp.id + '">' + t().previewBtn + ": " + t().questionsN(window.PREVIEW[tp.id].length) + "</button>" : "") +
      '<div class="label" id="payHow">' + t().payHow + "</div>" +
      '<div class="card" style="justify-content:space-between"><div class="grow"><div class="meta">' + t().cardLabel + '</div><div class="name" style="font-size:20px;letter-spacing:1px">' +
      esc(card.number || "") + '</div><div class="meta">' + esc(card.owner || "") + '</div></div><button class="xbtn" data-act="copy" data-text="' + esc(card.number || "") +
      '" aria-label="' + t().copy + '">' + svg(ICON.copy, 20) + "</button></div>" +
      '<div class="note"><span>1. ' + t().payStep1 + "</span><span>2. " + t().payStep2 + "</span><span>3. " + t().payStep3 + "</span></div>" + '<p class="sub" style="font-size:13px">' + t().payRule + "</p>" +
      '<button class="btn gold spacer" data-act="iPaid" data-id="' + tp.id + '">' + t().iPaid + '</button><button class="link" data-act="help">' + t().helpLink + " " + t().help + "</button>" + copyright() + "</div>";
  }

  function viewNav() {
    var tabs = [["home", ICON.home], ["topics", ICON.tests], ["rating", ICON.cup], ["profile", ICON.user]];
    return '<nav aria-label="menu">' + tabs.map(function (x) {
      var on = state.tab === x[0] && state.view === "tabs";
      return '<button data-act="tab" data-tab="' + x[0] + '" class="' + (on ? "on" : "") + '">' + svg(x[1], 24, on ? "#C9A24B" : "#AAB3CC") + t().tabs[x[0]] + "</button>";
    }).join("") + "</nav>";
  }

  function render() {
    var app = document.getElementById("app");
    document.documentElement.lang = state.lang === "kk" ? "kk" : "uz";
    var html;
    if (state.view === "quiz" && state.quiz) html = viewQuiz();
    else if (state.view === "result" && state.result) html = viewResult() + viewNav();
    else if (state.view === "pay" && state.pay) html = viewPay() + viewNav();
    else if (state.view === "guard" && state.guardFor) html = viewGuard() + viewNav();
    else if (state.view === "exam") html = viewExam() + viewNav();
    else if (state.view === "invite") html = viewInvite() + viewNav();
    else if (state.view === "help") html = viewHelp() + viewNav();
    else if (state.view === "mode" && state.modeFor) html = viewMode() + viewNav();
    else if (state.view === "tests" && state.testsFor) html = viewTests() + viewNav();
    else if (state.view === "loading") html = '<div class="screen"><div class="splash">' + logo(112) + "<span>" + t().loading + "</span></div></div>" + viewNav();
    else {
      state.view = "tabs";
      html = { home: viewHome, topics: viewTopics, rating: viewRating, profile: viewProfile }[state.tab]() + viewNav();
    }
    var pid = state.view === "quiz" && state.quiz ? state.quiz.topicId : state.view === "result" && state.result ? state.result.res.topicId : "";
    var ptp = pid ? topicById(baseId(pid)) : null;
    var protectedView = !!(ptp && ptp.paid);
    document.body.classList.toggle("prot", protectedView);
    app.innerHTML = html + (protectedView ? watermark() : "");
    if (state.fresh && state.view === "result") {  // harakat faqat natija birinchi chiqqanda
      state.fresh = false;
      var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!still && state.result.res.correct) countUp(document.getElementById("scoreN"), state.result.res.correct, state.result.res.total);
    }
  }

  // Pullik savollar ustida foydalanuvchi belgisi (suv belgisi): rasm tarqalsa, kim tarqatgani bilinadi
  function watermark() {
    var u = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
    var label = u ? (u.id + " " + (u.username ? "@" + u.username : (u.first_name || ""))) : (state.ukey ? "ID " + state.ukey.slice(0, 6) : "huquq-test");
    var txt = esc(label).replace(/&#39;/g, "'");
    var svgTxt = '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="140"><text x="10" y="80" fill="#ffffff" fill-opacity="0.09" font-size="15" font-family="sans-serif" transform="rotate(-25 110 70)">' + txt + "</text></svg>";
    return '<div class="wm" style="background:url(\'data:image/svg+xml;utf8,' + encodeURIComponent(svgTxt).replace(/'/g, "%27") + "')\"></div>";
  }

  function renderKeepScroll() { var y = window.scrollY; render(); window.scrollTo(0, y); }

  // ---------- Hodisalar ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var act = el.getAttribute("data-act");
    // Oyna fonini bosganda yopiladi, lekin ichidagi tugmalar yopmasin
    if (act === "closeSheet" && el.classList.contains("sheet-back") && e.target !== el) return;
    if (act === "tab") { state.tab = el.getAttribute("data-tab"); state.view = "tabs"; state.section = null; if (state.tab === "rating") state.lb = null; render(); window.scrollTo(0, 0); }
    else if (act === "testsBack") { state.view = "tabs"; state.tab = "topics"; render(); window.scrollTo(0, 0); }
    else if (act === "ratingTab") { state.ratingTab = el.getAttribute("data-tab"); render(); }
    else if (act === "buyFromPreview") { state.pay = el.getAttribute("data-id"); state.view = "pay"; render(); window.scrollTo(0, 0); }
    else if (act === "preview") { beginQuiz("preview:" + el.getAttribute("data-id"), "practice"); }
    else if (act === "begin") { beginQuiz(state.modeFor, el.getAttribute("data-mode")); }
    else if (act === "modeBack") { if (baseId(state.modeFor) === GIFT) { state.view = "invite"; } else if (state.modeFor.indexOf("#") > 0) { state.testsFor = baseId(state.modeFor); state.view = "tests"; } else { state.view = "tabs"; state.tab = "topics"; } render(); window.scrollTo(0, 0); }
    else if (act === "guardOk") { acceptGuard(state.guardFor); state.guardNext(); window.scrollTo(0, 0); }
    else if (act === "guardBack") { state.view = "tabs"; render(); window.scrollTo(0, 0); }
    else if (act === "exam") { state.view = "exam"; render(); window.scrollTo(0, 0); }
    else if (act === "examBack") { state.view = "tabs"; render(); window.scrollTo(0, 0); }
    else if (act === "examSave") {
      var day = document.getElementById("examDate").value, n = daysLeft(day);
      if (n === null || n < 0 || parseDay(day) > lastDay()) { notify(t().badDate); return; }
      saveExam(day); haptic("light"); state.view = "tabs"; render(); window.scrollTo(0, 0);
    }
    else if (act === "examDrop") { saveExam(""); state.view = "tabs"; render(); window.scrollTo(0, 0); }
    else if (act === "help") { state.helpFrom = state.view; state.view = "help"; render(); window.scrollTo(0, 0); }
    else if (act === "helpBack") { state.view = state.helpFrom === "pay" ? "pay" : "tabs"; render(); window.scrollTo(0, 0); }
    else if (act === "askAdmin") { openBot("help"); }
    else if (act === "resume") { resumeQuiz(); }
    else if (act === "resumeDrop") { dropSaved(); render(); }
    else if (act === "share") { shareResult(); }
    else if (act === "invite") { openInvite(); }
    else if (act === "inviteBack") { state.view = "tabs"; state.tab = state.inviteFrom || "home"; render(); window.scrollTo(0, 0); }
    else if (act === "inviteSend") { if (!state.ukey) { notify(t().syncOff); return; } shareLink(t().inviteText); }
    else if (act === "retryWrong") { beginQuiz(state.result.res.topicId, state.result.mode, state.result.wrong.map(function (w) { return w.it.q; })); }
    else if (act === "drillWeak") { var w = weakTheme(); if (w) beginQuiz(state.result.res.topicId, "practice", w.qs, w.name); }
    else if (act === "retry") { beginQuiz(state.result.res.topicId, state.result.mode); }
    else if (act === "section") { state.section = el.getAttribute("data-id"); render(); window.scrollTo(0, 0); }
    else if (act === "sectionBack") { state.section = null; render(); window.scrollTo(0, 0); }
    else if (act === "payGo") { var ph = document.getElementById("payHow"); if (ph) ph.scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (act === "iPaid") { openBot("pay_" + el.getAttribute("data-id")); }
    else if (act === "payBack") { state.view = "tabs"; render(); window.scrollTo(0, 0); }
    else if (act === "copy") { copyText(el.getAttribute("data-text")); }
    else if (act === "mineTab") { state.mineTab = el.getAttribute("data-tab"); render(); }
    else if (act === "start") { startQuiz(el.getAttribute("data-id")); window.scrollTo(0, 0); }
    else if (act === "goTopics") { state.view = "tabs"; state.tab = "topics"; render(); window.scrollTo(0, 0); }
    else if (act === "pick") { 
      var cur = state.quiz.items[state.quiz.i];
      cur.picked = +el.getAttribute("data-pos"); haptic("light"); saveQuiz();
      state.justPicked = true; renderKeepScroll(); state.justPicked = false;
      var note = document.querySelector(".note[role=status]"); if (note) note.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    else if (act === "prev") { if (state.quiz.i > 0) { state.quiz.i--; render(); window.scrollTo(0, 0); } }
    else if (act === "next") { if (state.quiz.i < state.quiz.items.length - 1) { state.quiz.i++; render(); window.scrollTo(0, 0); } }
    else if (act === "grid") { state.sheet = true; render(); }
    else if (act === "closeSheet") { state.sheet = false; render(); }
    else if (act === "jump") { state.quiz.i = +el.getAttribute("data-i"); state.sheet = false; render(); window.scrollTo(0, 0); }
    else if (act === "finish") { requestFinish(); }
    else if (act === "exitQuiz") { exitQuiz(); }
    else if (act === "size") { applySize(el.getAttribute("data-i")); safeSet(SIZE_KEY, state.size); renderKeepScroll(); }
    else if (act === "first") { beginQuiz(firstTopic().id, "practice"); }
    else if (act === "lang") { state.lang = el.getAttribute("data-lang"); safeSet(LANG_KEY, state.lang); render(); }
  });

  document.addEventListener("contextmenu", function (e) { if (document.body.classList.contains("prot")) e.preventDefault(); });
  // Ilova yopilayotganda yoki orqaga o'tganda joriy testni saqlab qo'yamiz
  document.addEventListener("visibilitychange", function () { if (document.hidden) saveQuiz(); });
  window.addEventListener("pagehide", saveQuiz);
  applySize(safeGet(SIZE_KEY)); loadExam(); loadGuard();
  render();
  initGrants();
  loadCatalog();
  loadInvite();
  pullHistory();
})();
