// useInfobipLiveChat.ts
import { useEffect, useState } from "react";

interface UseInfobipLiveChatOptions {
    scriptUrl?: string; // exact URL from your Infobip snippet
}

export function useInfobipLiveChat(
    widgetId: string,
    options: UseInfobipLiveChatOptions = {}
): boolean {
    const {
        scriptUrl = "https://8v13vd.api.infobip.com",
    } = options;

    const [isReady, setIsReady] = useState<boolean>(false);

    useEffect(() => {
        if (!widgetId) return;

        const existingScript = document.getElementById(
            "infobip-livechat-script"
        ) as HTMLScriptElement | null;

        if (existingScript) {
            if (window.LiveChatWidget) {
                setIsReady(true);
            }
            return;
        }

        const script = document.createElement("script");
        script.id = "infobip-livechat-script";
        script.src = scriptUrl;
        script.async = true;

        script.onload = () => {
            if (window.LiveChatWidget) {
                window.LiveChatWidget.call("init", widgetId);
                setIsReady(true);
            }
        };

        script.onerror = () => {
            console.error("Failed to load Infobip Live Chat widget script.");
        };

        document.body.appendChild(script);

        return () => {
            // optional: remove script + widget DOM on unmount
            // document.getElementById("infobip-livechat-script")?.remove();
        };
    }, [widgetId, scriptUrl]);

    return isReady;
}