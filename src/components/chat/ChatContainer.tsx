'use client';

import { useState } from 'react';
import { Message } from '@/types/chat';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

export default function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsGenerating(true);

    // 임시 응답 로직 (나중에 실제 AI API로 교체)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `앱 생성 요청을 받았습니다: "${content}"\n\n현재 임시 응답입니다. 곧 실제 AI가 연결되어 앱을 생성할 예정입니다.`,
        role: 'assistant',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <MessageList messages={messages} isGenerating={isGenerating} />
      <MessageInput 
        onSendMessage={handleSendMessage} 
        disabled={isGenerating} 
      />
    </div>
  );
}