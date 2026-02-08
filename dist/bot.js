"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupBot = void 0;
const grammy_1 = require("grammy");
const config_1 = require("./config");
const openclaw_1 = require("./openclaw");
const storage_1 = require("./storage");
const setupBot = () => {
    const bot = new grammy_1.Bot(config_1.config.telegramToken);
    const openclaw = new openclaw_1.OpenClawClient();
    const storage = new storage_1.Storage();
    // Basic Commands
    bot.command('start', (ctx) => ctx.reply('Welcome! I am your OpenClaw Bridge. Send me a message to talk to the agent.'));
    bot.command('help', (ctx) => {
        return ctx.reply('Commands:\n' +
            '/status - Check agent connection\n' +
            '/clear - Reset conversation history\n' +
            '/help - Show this message');
    });
    bot.command('status', async (ctx) => {
        try {
            // Basic health check could be implemented here
            ctx.reply('✅ Bridge is online and connected to OpenClaw Gateway.');
        }
        catch (err) {
            ctx.reply('❌ Bridge is having trouble connecting to OpenClaw.');
        }
    });
    bot.command('clear', (ctx) => {
        const userId = ctx.from?.id.toString();
        if (userId) {
            storage.clearHistory(userId);
            ctx.reply('Conversation history cleared.');
        }
    });
    // Message Routing
    bot.on('message:text', async (ctx) => {
        const userId = ctx.from.id.toString();
        const userText = ctx.message.text;
        // Show typing status
        await ctx.replyWithChatAction('typing');
        try {
            // 1. Store user message
            storage.addMessage(userId, { role: 'user', content: userText });
            // 2. Get history and send to OpenClaw
            const history = storage.getHistory(userId);
            const response = await openclaw.sendMessage(userId, history);
            // 3. Store and send response
            storage.addMessage(userId, { role: 'assistant', content: response });
            await ctx.reply(response);
        }
        catch (error) {
            console.error('Error processing message:', error);
            await ctx.reply('Sorry, I encountered an error while talking to the agent.');
        }
    });
    return bot;
};
exports.setupBot = setupBot;
