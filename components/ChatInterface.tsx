'use client';

import { useState, useEffect, useRef } from 'react';
import { Question, Answer } from '@/lib/questions';
import { ChatMessage } from './ChatMessage';
import { QuestionInput } from './QuestionInput';

interface ChatInterfaceProps {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<string, Answer>;
  onAnswer: (questionId: string, answer: Answer) => void;
  onBack: () => void;
}

export function ChatInterface({
  questions,
  currentQuestionIndex,
  answers,
  onAnswer,
  onBack,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Array<{ type: 'bot' | 'user'; content: string; section?: string; icon?: string }>>([]);
  const [showQuestion, setShowQuestion] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentQuestion = questions[currentQuestionIndex];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showQuestion]);

  useEffect(() => {
    // Show typing indicator then question
    setShowQuestion(false);
    const timer = setTimeout(() => {
      setShowQuestion(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentQuestionIndex]);

  const handleAnswer = (answer: Answer) => {
    // Add user's answer to chat
    const answerText = Array.isArray(answer) ? answer.join(', ') : answer;
    setMessages(prev => [...prev, { type: 'user', content: answerText }]);

    // Add bot response if available
    if (currentQuestion.aiResponse) {
      setTimeout(() => {
        setMessages(prev => [...prev, { type: 'bot', content: currentQuestion.aiResponse! }]);
      }, 800);
    }

    onAnswer(currentQuestion.id, answer);
  };

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  // Calculate skipped questions
  const skippedCount = questions.slice(0, currentQuestionIndex).filter(q => 
    q.skipIf && q.skipIf(answers)
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-xl">
                💬
              </div>
              <div>
                <div className="font-semibold text-gray-900">ERP 需求顧問</div>
                <div className="text-xs text-gray-500">智能問答中...</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-900">{answeredCount}/{totalQuestions}</div>
              <div className="text-xs text-gray-500">{progress}% 完成</div>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {skippedCount > 0 && (
            <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
              <span>✓</span>
              <span>已智能跳過 {skippedCount} 個不相關問題</span>
            </div>
          )}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Welcome message */}
          {messages.length === 0 && (
            <ChatMessage
              type="bot"
              content="您好！我是您的 ERP 需求顧問。接下來我會透過對話的方式了解您的需求，過程中會自動跳過不相關的問題，讓我們開始吧！"
            />
          )}

          {messages.map((msg, idx) => (
            <ChatMessage key={idx} type={msg.type} content={msg.content} section={msg.section} icon={msg.icon} />
          ))}

          {/* Current Question */}
          {showQuestion && (
            <>
              <ChatMessage
                type="bot"
                content={currentQuestion.text}
                section={currentQuestion.section}
                icon={currentQuestion.sectionIcon}
              />
              <QuestionInput
                question={currentQuestion}
                onAnswer={handleAnswer}
                onBack={currentQuestionIndex > 0 ? onBack : undefined}
              />
            </>
          )}

          {!showQuestion && (
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
              <span>正在思考...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );
}
