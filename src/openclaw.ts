import axios from 'axios';
import { config } from './config';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class OpenClawClient {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = config.openClawUrl;
    this.apiKey = config.openClawApiKey;
  }

  /**
   * Sends a message to the OpenClaw agent and returns the response.
   * This is a simplified version of what an OpenClaw request might look like.
   */
  async sendMessage(userId: string, messages: Message[]): Promise<string> {
    try {
      // Note: Adjust the endpoint and payload based on the specific OpenClaw Gateway version/API.
      // Usually, OpenClaw follows an OpenAI-compatible chat completions format.
      const response = await axios.post(`${this.baseUrl}/v1/chat/completions`, {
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
    } catch (error: any) {
      console.error('OpenClaw API Error:', error.response?.data || error.message);
      throw new Error('Failed to communicate with OpenClaw agent');
    }
  }
}
