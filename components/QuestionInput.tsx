'use client';

import { useState } from 'react';
import { Question, Answer } from '@/lib/questions';

interface QuestionInputProps {
  question: Question;
  onAnswer: (answer: Answer) => void;
  onBack?: () => void;
}

export function QuestionInput({ question, onAnswer, onBack }: QuestionInputProps) {
  const [textValue, setTextValue] = useState('');
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);

  const handleSingleClick = (option: string) => {
    onAnswer(option);
  };

  const handleMultiToggle = (option: string) => {
    setSelectedMulti(prev => 
      prev.includes(option) 
        ? prev.filter(o => o !== option)
        : [...prev, option]
    );
  };

  const handleMultiSubmit = () => {
    if (selectedMulti.length > 0) {
      onAnswer(selectedMulti);
      setSelectedMulti([]);
    }
  };

  const handleTextSubmit = () => {
    if (textValue.trim()) {
      onAnswer(textValue.trim());
      setTextValue('');
    }
  };

  if (question.type === 'text') {
    return (
      <div className="max-w-4xl mx-auto animate-fadeIn">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4">
          <textarea
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
            rows={3}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleTextSubmit();
              }
            }}
          />
          <div className="flex gap-2 mt-3">
            {onBack && (
              <button
                onClick={onBack}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                ← 上一題
              </button>
            )}
            <button
              onClick={handleTextSubmit}
              disabled={!textValue.trim()}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
            >
              送出 →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (question.type === 'multi') {
    return (
      <div className="max-w-4xl mx-auto animate-fadeIn">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
            {question.options?.map((option) => (
              <button
                key={option}
                onClick={() => handleMultiToggle(option)}
                className={`px-4 py-3 rounded-xl border-2 transition-all text-left ${
                  selectedMulti.includes(option)
                    ? 'border-green-500 bg-green-50 text-green-700 font-semibold'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    selectedMulti.includes(option)
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedMulti.includes(option) && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="text-xs text-gray-500 mb-3 flex items-center gap-1">
            <span>💡</span>
            <span>可複選，選完後點擊「確認」</span>
          </div>
          <div className="flex gap-2">
            {onBack && (
              <button
                onClick={onBack}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                ← 上一題
              </button>
            )}
            <button
              onClick={handleMultiSubmit}
              disabled={selectedMulti.length === 0}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
            >
              確認選擇 ({selectedMulti.length}) →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Single choice
  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
          {question.options?.map((option) => (
            <button
              key={option}
              onClick={() => handleSingleClick(option)}
              className="px-4 py-3 rounded-xl border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all text-left transform hover:scale-105"
            >
              {option}
            </button>
          ))}
        </div>
        {onBack && (
          <button
            onClick={onBack}
            className="mt-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
          >
            ← 上一題
          </button>
        )}
      </div>
    </div>
  );
}
