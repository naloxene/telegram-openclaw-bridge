"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bot_1 = require("./bot");
async function main() {
    const bot = (0, bot_1.setupBot)();
    console.log('Starting Telegram-OpenClaw Bridge...');
    bot.start({
        onStart: (botInfo) => {
            console.log(`Bot @${botInfo.username} is running.`);
        },
    });
    // Graceful stop
    process.once('SIGINT', () => bot.stop());
    process.once('SIGTERM', () => bot.stop());
}
main().catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
});
