import { Message } from '@/types/chat';
import MessageItem from './MessageItem';
import { useEffect, useRef } from 'react';

interface MessageListProps {
  messages: Message[];
  isGenerating: boolean;
}

export default function MessageList({ messages, isGenerating }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6">
              <span className="text-white font-bold text-xl">🚀</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              ChatApp Builder
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-md">
              채팅으로 앱을 만들어보세요. 아이디어를 말씀해주시면 바로 웹앱으로 만들어드립니다.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-lg">
              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <div className="text-sm font-medium text-gray-900 mb-1">💡 예시</div>
                <div className="text-sm text-gray-600">"할일 관리 앱을 만들어주세요"</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <div className="text-sm font-medium text-gray-900 mb-1">🎨 예시</div>
                <div className="text-sm text-gray-600">"포트폴리오 사이트를 만들어주세요"</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((message) => (
              <MessageItem key={message.id} message={message} />
            ))}
          </div>
        )}
        
        {isGenerating && (
          <div className="group relative mb-8 mr-12">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 text-white font-medium text-sm">
                AI
              </div>
              <div className="flex-1">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-md shadow-sm px-4 py-3 max-w-[85%]">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-[15px] text-gray-700">앱을 생성하고 있습니다...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div ref={messagesEndRef} />
    </div>
  );
}