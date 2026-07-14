import './App.css';
import { useInfobipLiveChat } from './hooks/useInfobipLiveChat';

function App() {
  const chatUrl = process.env.REACT_APP_INFOBIP_CHATBOT_URL?.trim();
  const chatTitle = process.env.REACT_APP_INFOBIP_CHATBOT_TITLE?.trim() || 'HFCB Chatbot';
  const supportEmail = process.env.REACT_APP_SUPPORT_EMAIL?.trim() || 'test@test.com';
  const parsedChatUrl = chatUrl ? new URL(chatUrl) : null;
  const looksLikeInfobipApiUrl =
    parsedChatUrl?.hostname?.includes('api.infobip.com') ||
    parsedChatUrl?.pathname === '/' ||
    parsedChatUrl?.pathname === '';
  const hasChatbot = Boolean(chatUrl) && !looksLikeInfobipApiUrl;
  const needsPublishedUrlHelp = Boolean(chatUrl) && looksLikeInfobipApiUrl;

  const isReady = useInfobipLiveChat("YOUR_WIDGET_ID");

  const openChat = () => {
    window.LiveChatWidget?.call("maximize");
  };

  return (
    <div className="App">
      <main className="app-shell">
        <section className="chat-panel" aria-label="Infobip chatbot panel">
          {hasChatbot ? (
            <>
              <div className="chat-panel-header">
                <div>
                  <p className="chat-label">Live customer chat</p>
                  <h2>{chatTitle}</h2>
                </div>
                <a href={chatUrl} target="_blank" rel="noreferrer" className="open-chat-link">
                  Open in new tab
                </a>
              </div>

              <div className="chat-frame-wrapper">
                <iframe
                  title="Infobip chatbot"
                  src={chatUrl}
                  className="chat-frame"
                  allow="clipboard-write"
                />
              </div>
            </>
          ) : (
            <>
              <div className="chat-placeholder">
                <span className="hero-eyebrow">HFCB Livechat Chatbot</span>
                {isReady && <button onClick={openChat}>Open Chat</button>}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
