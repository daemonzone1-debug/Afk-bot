const mineflayer = require('mineflayer')

const botArgs = {
    host: 'WearySea7954.aternos.me', // ضع رابط سيرفرك هنا
    port: 45504,                   // ضع بورت سيرفرك هنا
    username: 'AFK_Hero_Bot',      // اسم البوت
    version: false                 // سيجلب الإصدار تلقائياً
};

function createBot() {
    const bot = mineflayer.createBot(botArgs);

    bot.on('spawn', () => {
        console.log("✅ البوت دخل السيرفر وبدأ الحركة لمنع الطرد");
        
        // حلقة الحركة العشوائية
        setInterval(() => {
            const actions = ['forward', 'back', 'left', 'right', 'jump'];
            const action = actions[Math.floor(Math.random() * actions.length)];
            
            // يبدأ الحركة
            bot.setControlState(action, true);
            
            // يتوقف بعد ثانية ونصف ثم يلتفت
            setTimeout(() => {
                bot.clearControlStates();
                bot.look(Math.random() * Math.PI * 2, 0); // يلتفت يميناً أو يساراً
            }, 1500);

        }, 10000); // يكرر العملية كل 10 ثوانٍ
    });

    // إعادة اتصال تلقائي إذا تم طرده أو توقف السيرفر
    bot.on('end', () => {
        console.log("⚠️ انقطع الاتصال! محاولة دخول جديدة بعد 30 ثانية...");
        setTimeout(createBot, 30000);
    });

    bot.on('error', (err) => console.log("❌ خطأ: " + err));
}

createBot();

