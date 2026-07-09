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
        <section className="hero-panel">
          <span className="hero-eyebrow">Infobip live chat</span>
          <h1>{chatTitle}</h1>
          <p className="hero-copy">
            Give customers a fast path to answers, support, and live chat from a single
            banking-friendly experience.
          </p>

          {/* <div className="status-card" aria-live="polite">
            <div>
              <span className={`status-dot ${hasChatbot ? 'online' : 'offline'}`} />
              <strong>
                {hasChatbot ? 'Chatbot connected' : 'Chatbot setup required'}
              </strong>
            </div>
            <p>
              {hasChatbot
                ? 'Your Infobip chatbot is embedded below and ready for visitors.'
                : needsPublishedUrlHelp
                  ? 'The configured URL looks like an Infobip API endpoint, not a published chatbot page. Use the public web chat page URL instead.'
                  : 'Add your Infobip web chat URL in the environment file to enable live chat.'}
            </p>
          </div>

          <div className="info-grid">
            <article>
              <h2>What this includes</h2>
              <ul>
                <li>Embedded chatbot window for real-time conversations</li>
                <li>Responsive layout for desktop and tablet usage</li>
                <li>Fallback instructions when chatbot configuration is missing</li>
              </ul>
            </article>

            <article>
              <h2>Need a hand?</h2>
              <p>
                If your Infobip deployment uses a different URL or iframe policy, update the
                configuration and test with your published chatbot page.
              </p>
              <a className="support-link" href={`mailto:${supportEmail}`}>
                Contact support
              </a>
            </article>
          </div> */}
        </section>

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
            <div className="chat-placeholder">
              {isReady && <button onClick={openChat}>Open Chat</button>}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
