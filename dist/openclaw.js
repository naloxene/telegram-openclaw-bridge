"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenClawClient = void 0;
const axios_1 = __importDefault(require("axios"));
const config_1 = require("./config");
class OpenClawClient {
    baseUrl;
    apiKey;
    constructor() {
        this.baseUrl = config_1.config.openClawUrl;
        this.apiKey = config_1.config.openClawApiKey;
    }
    /**
     * Sends a message to the OpenClaw agent and returns the response.
     * This is a simplified version of what an OpenClaw request might look like.
     */
    async sendMessage(userId, messages) {
        try {
            // Note: Adjust the endpoint and payload based on the specific OpenClaw Gateway version/API.
            // Usually, OpenClaw follows an OpenAI-compatible chat completions format.
            const response = await axios_1.default.post(`${this.baseUrl}/v1/chat/completions`, {
                model: 'openclaw-agent', // Target agent model name
                messages: messages,
                user: userId,
            }, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });
            return response.data.choices[0].message.content;
        }
        catch (error) {
            console.error('OpenClaw API Error:', error.response?.data || error.message);
            throw new Error('Failed to communicate with OpenClaw agent');
        }
    }
}
exports.OpenClawClient = OpenClawClient;
