import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ChatProvider } from './context/ChatContext';
import Hero from './components/Hero';
import ChatWidget from './components/ChatWidget';
import ChatPage from './components/ChatPage';

function LandingPage() {
  return (
    <>
      <Hero />
      <ChatWidget />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ChatProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ChatProvider>
    </BrowserRouter>
  );
}
