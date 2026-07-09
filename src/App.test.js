import { render, screen } from '@testing-library/react';
import App from './App';

test('renders chatbot setup instructions when chat url is missing', () => {
  const originalChatUrl = process.env.REACT_APP_INFOBIP_CHATBOT_URL;
  delete process.env.REACT_APP_INFOBIP_CHATBOT_URL;

  render(<App />);

  expect(screen.getByText(/infobip live chat/i)).toBeInTheDocument();
  expect(screen.getByText(/connect your infobip chatbot/i)).toBeInTheDocument();

  process.env.REACT_APP_INFOBIP_CHATBOT_URL = originalChatUrl;
});

test('renders setup guidance when chat url points to an infobip api host', () => {
  const originalChatUrl = process.env.REACT_APP_INFOBIP_CHATBOT_URL;
  process.env.REACT_APP_INFOBIP_CHATBOT_URL = 'https://dn8rr.api.infobip.com';

  render(<App />);

  expect(screen.getByText(/chatbot setup required/i)).toBeInTheDocument();
  expect(screen.getByText(/looks like an infobip api endpoint/i)).toBeInTheDocument();
  expect(screen.getByText(/replace the current api url in \.env/i)).toBeInTheDocument();

  process.env.REACT_APP_INFOBIP_CHATBOT_URL = originalChatUrl;
});
