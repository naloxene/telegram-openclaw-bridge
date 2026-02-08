"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const config_1 = require("./config");
class Storage {
    data = {};
    filePath;
    constructor() {
        this.filePath = path_1.default.resolve(config_1.config.storagePath);
        this.load();
    }
    load() {
        if (fs_1.default.existsSync(this.filePath)) {
            try {
                const raw = fs_1.default.readFileSync(this.filePath, 'utf-8');
                this.data = JSON.parse(raw);
            }
            catch (e) {
                console.error('Failed to load storage:', e);
                this.data = {};
            }
        }
    }
    save() {
        const dir = path_1.default.dirname(this.filePath);
        if (!fs_1.default.existsSync(dir)) {
            fs_1.default.mkdirSync(dir, { recursive: true });
        }
        fs_1.default.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
    }
    getHistory(userId) {
        return this.data[userId]?.messages || [];
    }
    addMessage(userId, message) {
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
    clearHistory(userId) {
        delete this.data[userId];
        this.save();
    }
}
exports.Storage = Storage;
