
import React from 'react';
import { Header } from './components/Header';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { useChat } from './hooks/useChat';
import { BotIcon } from './components/icons/BotIcon';

const App: React.FC = () => {
  const { messages, sendMessage, isLoading, error } = useChat();
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <div className="flex flex-col-reverse">
            {messages.length === 0 && !isLoading && (
                <div className="text-center text-gray-400">
                    <div className="inline-block p-4 bg-gray-800 rounded-full mb-4">
                        <BotIcon className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-semibold">AI Agent with Memory</h2>
                    <p>Start the conversation. I'll remember what we talk about.</p>
                </div>
            )}
            {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
        </div>
      </main>
      <footer className="bg-gray-900/50 backdrop-blur-sm border-t border-gray-700/50 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          {error && <p className="text-red-500 text-center mb-2">{error}</p>}
          <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
