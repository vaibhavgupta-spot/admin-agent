export interface ChatMessage {
    role: 'system' | 'user' | 'assistant' | string;
    content: string;
}
export interface ChatOptions {
    temperature?: number;
    n?: number;
    stream?: boolean;
    model?: string;
    apiVersion?: string;
}
export interface ChatCompletionResult {
    raw: any;
    assistant?: string;
}
export declare class AIClient {
    apiUrl: string;
    token?: string;
    /**
     * Create an AI client.
     * @param apiUrl Full URL to the chat/completions endpoint (including querystring if required). If not provided, reads process.env.AI_PROXY_URL.
     * @param token Header token to send as `token`. If not provided, reads process.env.AI_PROXY_TOKEN.
     */
    constructor(apiUrl?: string, token?: string);
    /**
     * Create a chat completion by sending messages to the proxy endpoint.
     * Returns both the parsed assistant text (if available) and the raw payload.
     */
    createChatCompletion(messages: ChatMessage[], opts?: ChatOptions): Promise<ChatCompletionResult>;
}
//# sourceMappingURL=aiClient.d.ts.map