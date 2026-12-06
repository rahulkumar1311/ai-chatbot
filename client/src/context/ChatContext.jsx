import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchKnowledge, sendChatMessage, submitLead as submitLeadApi } from '../lib/api';

const STORAGE_KEYS = {
  messages: 'sc_chat_messages_v1',
  theme: 'sc_theme_v1',
  leadStatus: 'sc_lead_status_v1',
};

const ChatContext = createContext(null);

function loadStoredMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.messages);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
  } catch {
    return false;
  }
}

function loadStoredLeadStatus() {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.leadStatus);
    return val === 'submitted' || val === 'dismissed' ? val : 'idle';
  } catch {
    return 'idle';
  }
}

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState(loadStoredMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [chatError, setChatError] = useState(null);
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(loadStoredTheme);
  const [leadStatus, setLeadStatus] = useState(loadStoredLeadStatus);
  const [showLeadSuccess, setShowLeadSuccess] = useState(false);

  const [knowledge, setKnowledge] = useState(null);
  const [knowledgeLoading, setKnowledgeLoading] = useState(true);
  const [knowledgeError, setKnowledgeError] = useState(null);

  const loadKnowledge = useCallback(async () => {
    setKnowledgeLoading(true);
    setKnowledgeError(null);
    try {
      const data = await fetchKnowledge();
      setKnowledge(data);
      if (data?.institute?.name) {
        document.title = `${data.institute.name} — AI Counsellor`;
      }
    } catch (err) {
      setKnowledgeError(err.message);
    } finally {
      setKnowledgeLoading(false);
    }
  }, []);

  useEffect(() => {
    loadKnowledge();
  }, [loadKnowledge]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.leadStatus, leadStatus);
    } catch {
      // Ignore storage quota errors
    }
  }, [leadStatus]);

  const botReplyCount = useMemo(
    () => messages.filter((msg) => msg.role === 'assistant').length,
    [messages]
  );

  const shouldShowLeadForm = botReplyCount >= 3 && (leadStatus === 'idle' || showLeadSuccess);

  const requestBotReply = useCallback(async (userText, priorMessages) => {
    setIsTyping(true);
    setChatError(null);
    try {
      const history = priorMessages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const data = await sendChatMessage({ message: userText, history });
      const botMessage = {
        id: `bot_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setChatError({
        message: err.message || 'Unable to get a response right now.',
        failedText: userText,
        priorMessages,
      });
    } finally {
      setIsTyping(false);
    }
  }, []);

  const sendMessage = useCallback(
    async (rawText) => {
      const text = typeof rawText === 'string' ? rawText.trim() : '';
      if (!text || isTyping) return;

      const userMessage = {
        id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        content: text,
        timestamp: new Date().toISOString(),
      };

      const priorMessages = messages;
      setMessages((prev) => [...prev, userMessage]);
      await requestBotReply(text, priorMessages);
    },
    [isTyping, messages, requestBotReply]
  );

  const retryLastMessage = useCallback(async () => {
    if (!chatError || isTyping) return;
    const { failedText, priorMessages } = chatError;
    await requestBotReply(failedText, priorMessages);
  }, [chatError, isTyping, requestBotReply]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setChatError(null);
    setShowLeadSuccess(false);
  }, []);

  const submitLead = useCallback(async (formData) => {
    const res = await submitLeadApi(formData);
    setLeadStatus('submitted');
    setShowLeadSuccess(true);
    return res;
  }, []);

  const dismissLeadForm = useCallback(() => {
    setLeadStatus('dismissed');
    setShowLeadSuccess(false);
  }, []);

  const value = {
    messages,
    isTyping,
    chatError,
    isWidgetOpen,
    setIsWidgetOpen,
    darkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    knowledge,
    knowledgeLoading,
    knowledgeError,
    reloadKnowledge: loadKnowledge,
    botReplyCount,
    leadStatus,
    showLeadSuccess,
    shouldShowLeadForm,
    sendMessage,
    retryLastMessage,
    clearChat,
    submitLead,
    dismissLeadForm,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChat must be used inside ChatProvider');
  }
  return ctx;
}
