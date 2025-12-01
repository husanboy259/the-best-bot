const TelegramBot = require('node-telegram-bot-api');

const token = '8375447511:AAEJ150c927VRwbcf2blh7Cet0ROXK_w-xY';
const bot = new TelegramBot(token, { polling: true });

// 20 ta savol
const questions = [
  { question: "O‘zbekiston Konstitutsiyasi qaysi yilda qabul qilingan?", options: ["1990","1991","1992","1993"], answer: "1992" },
  { question: "O‘zbekiston prezidenti qancha muddatga saylanadi?", options: ["4 yil","5 yil","6 yil","7 yil"], answer: "5 yil" },
  { question: "O‘zbekiston davlat tili qaysi?", options: ["rus tili","o‘zbek tili","ingliz tili","qozoq tili"], answer: "o‘zbek tili" },
  { question: "O‘zbekiston mustaqillik kuni qaysi sana?", options: ["31 avgust","1 sentyabr","1 oktyabr","1 noyabr"], answer: "1 sentyabr" },
  { question: "O‘zbekiston poytaxti qaysi shahar?", options: ["Samarqand","Toshkent","Buxoro","Nukus"], answer: "Toshkent" },
  { question: "O‘zbekiston Prezidenti kim?", options: ["Shavkat Mirziyoyev","Islom Karimov","Abdulla Aripov","Rustam Azimov"], answer: "Shavkat Mirziyoyev" },
  { question: "O‘zbekiston qaysi qit’da joylashgan?", options: ["Yevropa","Osiyo","Afrika","Amerika"], answer: "Osiyo" },
  { question: "O‘zbekiston milliy valyutasi?", options: ["so‘m","somoni","rubl","dollar"], answer: "so‘m" },
  { question: "O‘zbekiston mustaqillik deklaratsiyasi qachon qabul qilingan?", options: ["1990","1991","1992","1993"], answer: "1991" },
  { question: "Konstitutsiyada nechta bob mavjud?", options: ["10","12","14","15"], answer: "14" },
  { question: "O‘zbekiston parlamenti qanday nomlanadi?", options: ["Senat","Oliy Majlis","Majlis","Shura"], answer: "Oliy Majlis" },
  { question: "Prezident qonunlarni imzolaydi yoki rad etadi?", options: ["Faqat imzolaydi","Faqat rad etadi","Imzolaydi va rad etadi","Hech qaysi"], answer: "Imzolaydi va rad etadi" },
  { question: "Inson huquqlari kafolatlanganmi?", options: ["Ha","Yo‘q","Faqat ayrimlari","Faqat davlat xizmatchilari uchun"], answer: "Ha" },
  { question: "Hududi taxminan qancha km²?", options: ["400 000","448 900","500 000","550 000"], answer: "448 900" },
  { question: "Davlat ramzi emas?", options: ["Bayroq","Gerb","Anthem","Konstitutsiya"], answer: "Konstitutsiya" },
  { question: "Prezident kim tomonidan saylanadi?", options: ["Oliy Majlis","Xalq","Vazirlar Mahkamasi","Sudlar"], answer: "Xalq" },
  { question: "Qaysi davlat bilan chegaradosh emas?", options: ["Qozog‘iston","Tojikiston","Rossiya","Qirg‘iziston"], answer: "Rossiya" },
  { question: "Hukumat qanday shaklda?", options: ["Prezidentlik","Parlamentlik","Monarxiya","Sotsialistik"], answer: "Prezidentlik" },
  { question: "Mustaqil davlat sifatida e'lon qilinganda qaysi yil?", options: ["1990","1991","1992","1993"], answer: "1991" },
  { question: "Konstitutsiya qaysi oyda qabul qilingan?", options: ["Dekabr","Yanvar","Fevral","Mart"], answer: "Dekabr" },
];

// Foydalanuvchi uchun progress saqlash
const userProgress = {}; // { chatId: { current: 0, score: 0 } }

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, `Salom ${msg.from.first_name}! Men Konstitutsiya botiman. Savol olish uchun /savol ni bosing.`);
});

bot.onText(/\/savol/, (msg) => {
  const chatId = msg.chat.id;
  userProgress[chatId] = { current: 0, score: 0 }; // startdan boshlash
  sendQuestion(chatId);
});

function sendQuestion(chatId) {
  const progress = userProgress[chatId];
  if (progress.current >= questions.length) {
    bot.sendMessage(chatId, `Savollar tugadi! Siz ${progress.score} ta to‘g‘ri javob berdingiz.`);
    return;
  }

  const q = questions[progress.current];
  bot.sendMessage(chatId, q.question, {
    reply_markup: {
      keyboard: [q.options],
      one_time_keyboard: true
    }
  });

  bot.once('message', (msg) => {
    // Javobni tekshirish
    if (msg.text.toLowerCase() === q.answer.toLowerCase()) {
      bot.sendMessage(chatId, "To‘g‘ri javob! ✅");
      progress.score++;
    } else {
      bot.sendMessage(chatId, `Noto‘g‘ri javob ❌. To‘g‘ri javob: ${q.answer}`);
    }
    progress.current++;
    sendQuestion(chatId); // keyingi savol
  });
}

// Xatoliklarda to‘xtamaslik
bot.on('polling_error', (error) => {
    console.error('Polling error:', error.code, error.message);
    setTimeout(() => {
        bot.startPolling();
    }, 5000);
});
