// Sozlamalar. Bu fayl GitHub'ga yuklanadi, shuning uchun bu yerga FAQAT ochiq ma'lumot yoziladi.
// (Bot tokeni va Firebase xizmat kaliti (serviceAccountKey.json) bu yerga YOZILMAYDI.)
window.CONFIG = {
  // Muallif / tashkilot nomi: mualliflik belgisi (©) shu nom bilan ko'rsatiladi
  author: "Temur Saypnazarov",

  // Botingiz username'i, @ belgisisiz. Masalan: "huquq_test_bot"
  botUsername: "huqiqtest_bot",

  // To'lov qabul qilinadigan karta (foydalanuvchiga ko'rsatiladi)
  card: { number: "5614 6865 0884 9695", owner: "Temur Saypnazarov" },

  // Yangi foydalanuvchiga bosh sahifada taklif qilinadigan birinchi bepul test (questions.js dagi mavzu id'si)
  firstTopic: "konst",

  // Har bir pullik blok narxi (matn ko'rinishida, ilovada shunday chiqadi)
  prices: { sinf8: "10 000 so'm", sinf9: "10 000 so'm", sinf10: "10 000 so'm", sinf11: "10 000 so'm" },

  // Firebase konsolida: Project settings > General > Your apps > Web app > SDK setup and configuration.
  // Bu qiymatlar ochiq bo'lishi mumkin (xavfsizlikni Firestore qoidalari ta'minlaydi).
  firebase: { apiKey: "AIzaSyCNRbiJgraFgSEk0jxVHf-27__cgnc9DlI", authDomain: "huqiqtest.firebaseapp.com", projectId: "huqiqtest", appId: "1:433332817580:web:67d2a3cb5dbac96c091909" }
};
