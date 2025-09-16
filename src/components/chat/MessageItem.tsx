import { Message } from '@/types/chat';

interface MessageItemProps {
  message: Message;
}

export default function MessageItem({ message }: MessageItemProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`group relative mb-8 ${isUser ? 'ml-12' : 'mr-12'}`}>
      <div className="flex items-start gap-4">
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 text-white font-medium text-sm">
            AI
          </div>
        )}
        
        <div className={`flex-1 ${isUser ? 'flex justify-end' : ''}`}>
          <div
            className={`relative max-w-[85%] ${
              isUser
                ? 'bg-gray-900 text-white rounded-2xl rounded-br-md'
                : 'bg-white border border-gray-200 rounded-2xl rounded-tl-md shadow-sm'
            } px-4 py-3`}
          >
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </div>
          <span className="text-xs text-gray-500 mt-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        
        {isUser && (
          <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 text-white font-medium text-sm">
            You
          </div>
        )}
      </div>
    </div>
  );
}