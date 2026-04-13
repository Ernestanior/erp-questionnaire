'use client';

interface ChatMessageProps {
  type: 'bot' | 'user';
  content: string;
  section?: string;
  icon?: string;
}

export function ChatMessage({ type, content, section, icon }: ChatMessageProps) {
  if (type === 'bot') {
    return (
      <div className="flex gap-3 items-start animate-fadeIn">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
          AI
        </div>
        <div className="flex-1">
          {section && (
            <div className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full mb-2">
              <span>{icon}</span>
              <span>{section}</span>
            </div>
          )}
          <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-gray-100">
            <p className="text-gray-800 leading-relaxed">{content}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 items-start justify-end animate-fadeIn">
      <div className="flex-1 flex justify-end">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm max-w-[80%]">
          <p className="text-white leading-relaxed">{content}</p>
        </div>
      </div>
      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-sm flex-shrink-0">
        👤
      </div>
    </div>
  );
}
