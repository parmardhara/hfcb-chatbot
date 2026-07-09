// livechat.d.ts
export { };

declare global {
    interface Window {
        LiveChatWidget?: {
            call: (command: string, ...args: unknown[]) => void;
        };
    }
}