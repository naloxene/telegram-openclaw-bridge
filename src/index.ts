import { setupBot } from './bot';

async function main() {
  const bot = setupBot();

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
