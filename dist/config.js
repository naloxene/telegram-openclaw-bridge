"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
require("dotenv/config");
exports.config = {
    telegramToken: process.env.TELEGRAM_BOT_TOKEN || '',
    openClawUrl: process.env.OPENCLAW_GATEWAY_URL || 'http://localhost:8000',
    openClawApiKey: process.env.OPENCLAW_API_KEY || '',
    storagePath: process.env.STORAGE_PATH || './storage/sessions.json',
};
if (!exports.config.telegramToken) {
    console.error('TELEGRAM_BOT_TOKEN is required');
    process.exit(1);
}
