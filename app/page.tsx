'use client';

import { useState, useEffect, useRef } from 'react';
import { ChatInterface } from '@/components/ChatInterface';
import { ResultsView } from '@/components/ResultsView';
import { questions, type Answer } from '@/lib/questions';

export default function Home() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const handleAnswer = (questionId: string, answer: Answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    
    // Auto-advance to next question
    setTimeout(() => {
      const nextIndex = getNextQuestionIndex(currentQuestionIndex, { ...answers, [questionId]: answer });
      if (nextIndex !== null) {
        setCurrentQuestionIndex(nextIndex);
      } else {
        setIsComplete(true);
      }
    }, 600);
  };

  const getNextQuestionIndex = (currentIndex: number, currentAnswers: Record<string, Answer>): number | null => {
    for (let i = currentIndex + 1; i < questions.length; i++) {
      const question = questions[i];
      if (!question.skipIf || !question.skipIf(currentAnswers)) {
        return i;
      }
    }
    return null;
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      // Find previous non-skipped question
      for (let i = currentQuestionIndex - 1; i >= 0; i--) {
        const question = questions[i];
        if (!question.skipIf || !question.skipIf(answers)) {
          setCurrentQuestionIndex(i);
          break;
        }
      }
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsComplete(false);
    setShowIntro(true);
  };

  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mx-auto flex items-center justify-center text-4xl mb-4">
              💬
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">ERP 需求顧問</h1>
            <p className="text-lg text-gray-600">像聊天一樣輕鬆完成需求分析</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl p-6 mb-8">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-600">~20</div>
                <div className="text-sm text-gray-600 mt-1">智能問題</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">5-8</div>
                <div className="text-sm text-gray-600 mt-1">分鐘完成</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600 mt-1">客製化</div>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-8 text-left">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <div className="font-semibold text-gray-900">對話式體驗</div>
                <div className="text-sm text-gray-600">就像和顧問聊天，不是填表格</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <div className="font-semibold text-gray-900">智能跳題</div>
                <div className="text-sm text-gray-600">自動跳過不相關問題，節省時間</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📋</span>
              <div>
                <div className="font-semibold text-gray-900">即時生成報告</div>
                <div className="text-sm text-gray-600">完成後立即獲得完整需求文件</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowIntro(false)}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
          >
            開始對話 →
          </button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return <ResultsView answers={answers} questions={questions} onRestart={handleRestart} />;
  }

  return (
    <ChatInterface
      questions={questions}
      currentQuestionIndex={currentQuestionIndex}
      answers={answers}
      onAnswer={handleAnswer}
      onBack={handleBack}
    />
  );
}
