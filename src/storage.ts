import fs from 'fs';
import path from 'path';
import { config } from './config';
import { Message } from './openclaw';

interface SessionData {
  messages: Message[];
  lastInteraction: number;
}

export class Storage {
  private data: Record<string, SessionData> = {};
  private filePath: string;

  constructor() {
    this.filePath = path.resolve(config.storagePath);
    this.load();
  }

  private load() {
    if (fs.existsSync(this.filePath)) {
      try {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        this.data = JSON.parse(raw);
      } catch (e) {
        console.error('Failed to load storage:', e);
        this.data = {};
      }
    }
  }

  private save() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
  }

  getHistory(userId: string): Message[] {
    return this.data[userId]?.messages || [];
  }

  addMessage(userId: string, message: Message) {
    if (!this.data[userId]) {
      this.data[userId] = { messages: [], lastInteraction: Date.now() };
    }
    this.data[userId].messages.push(message);
    this.data[userId].lastInteraction = Date.now();
    
    // Limit history length to prevent token overflow (e.g., last 20 messages)
    if (this.data[userId].messages.length > 20) {
      this.data[userId].messages = this.data[userId].messages.slice(-20);
    }
    
    this.save();
  }

  clearHistory(userId: string) {
    delete this.data[userId];
    this.save();
  }
}
