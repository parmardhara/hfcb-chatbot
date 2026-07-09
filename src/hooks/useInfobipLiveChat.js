import { useEffect, useState } from 'react';

export function useInfobipLiveChat(widgetId, options = {}) {
    const {
        scriptUrl = 'https://portal.infobip.com/widget/widget.js',
    } = options;

    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        if (!widgetId) {
            return undefined;
        }

        const existingScript = document.getElementById('infobip-livechat-script');

        if (existingScript) {
            if (window.LiveChatWidget) {
                setIsReady(true);
            }
            return undefined;
        }

        const script = document.createElement('script');
        script.id = 'infobip-livechat-script';
        script.src = scriptUrl;
        script.async = true;

        script.onload = () => {
            if (window.LiveChatWidget) {
                window.LiveChatWidget.call('init', widgetId);
                setIsReady(true);
            }
        };

        script.onerror = () => {
            console.error('Failed to load Infobip Live Chat widget script.');
        };

        document.body.appendChild(script);

        return undefined;
    }, [widgetId, scriptUrl]);

    return isReady;
}
