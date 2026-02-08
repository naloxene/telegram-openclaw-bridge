# Telegram-OpenClaw Bridge

A production-ready boilerplate for connecting a Telegram bot to an OpenClaw agent.

## Features

- **Message Routing**: Seamless Telegram ↔ OpenClaw communication.
- **Persistent History**: Keeps track of user conversations in a local storage (extensible to databases).
- **Concurrency Support**: Handles multiple users simultaneously with isolated conversation states.
- **Built-in Commands**: `/status`, `/help`, and `/clear` included.
- **TypeScript**: Fully typed for better development experience.
- **grammY Framework**: Built on the most modern and performant Node.js Telegram bot framework.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [OpenClaw Gateway](https://github.com/openclaw/openclaw) running locally or remotely.
- A Telegram Bot Token (from [@BotFather](https://t.me/BotFather)).

## Installation

1. Clone or copy this directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and provide your `TELEGRAM_BOT_TOKEN` and `OPENCLAW_GATEWAY_URL`.

## Deployment

### Development
To run with hot-reloading (via ts-node):
```bash
npm run dev
```

### Production
1. Build the project:
   ```bash
   npm run build
   ```
2. Start the compiled JavaScript:
   ```bash
   npm run serve
   ```

## Architecture

- `src/index.ts`: Entry point.
- `src/bot.ts`: Telegram bot handlers and logic.
- `src/openclaw.ts`: OpenClaw API client.
- `src/storage.ts`: Persistence layer for conversation history.
- `src/config.ts`: Configuration and environment management.

## Extending for Production

- **Database**: Replace `storage.ts` logic with a database like PostgreSQL or Redis for high-scale environments.
- **Webhooks**: For production Telegram bots, switch from long polling (`bot.start()`) to webhooks.
- **Agent Configuration**: Update `openclaw.ts` to support different model names or dynamic agent selection.

---
Created for the OpenClaw Ecosystem.
