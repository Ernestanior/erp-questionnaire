'use client';

import { Question, Answer } from '@/lib/questions';
import { useState } from 'react';

interface ResultsViewProps {
  answers: Record<string, Answer>;
  questions: Question[];
  onRestart: () => void;
}

export function ResultsView({ answers, questions, onRestart }: ResultsViewProps) {
  const [copied, setCopied] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);

  const generateReport = () => {
    const sections: Record<string, Array<{ q: string; a: string }>> = {};
    
    questions.forEach(q => {
      const answer = answers[q.id];
      if (!answer) return;
      
      if (!sections[q.section]) {
        sections[q.section] = [];
      }
      
      const answerText = Array.isArray(answer) ? answer.join(' / ') : answer;
      sections[q.section].push({ q: q.text, a: answerText });
    });

    let report = '=== ERP 需求配置報告 ===\n\n';
    
    Object.entries(sections).forEach(([section, items]) => {
      report += `\n【${section}】\n`;
      items.forEach(({ q, a }) => {
        report += `\nQ: ${q}\nA: ${a}\n`;
      });
    });

    report += '\n\n=== 建議下一步 ===\n';
    report += '1. 根據以上需求，建議優先開發：進銷存核心模組\n';
    report += '2. 預估開發時程：2-3 個月\n';
    report += '3. 建議技術棧：Next.js + PostgreSQL + Prisma\n';
    report += '4. 可將此報告提供給 AI 進行系統設計\n';

    return report;
  };

  const handleCopy = () => {
    const report = generateReport();
    navigator.clipboard.writeText(report).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const report = generateReport();
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ERP需求報告_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sections: Record<string, Array<{ q: Question; a: Answer }>> = {};
  questions.forEach(q => {
    const answer = answers[q.id];
    if (!answer) return;
    if (!sections[q.section]) sections[q.section] = [];
    sections[q.section].push({ q, a: answer });
  });

  const totalAnswered = Object.keys(answers).length;
  const totalQuestions = questions.length;
  const skippedCount = totalQuestions - totalAnswered;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-8 px-4">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              {['🎉', '✨', '🎊', '⭐', '💫'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto flex items-center justify-center text-4xl mb-4 animate-bounce">
            🎉
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">問卷完成！</h1>
          <p className="text-gray-600 mb-4">您的 ERP 需求配置報告已生成</p>
          
          <div className="flex justify-center gap-8 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{totalAnswered}</div>
              <div className="text-sm text-gray-600">回答問題</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{skippedCount}</div>
              <div className="text-sm text-gray-600">智能跳過</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">~5</div>
              <div className="text-sm text-gray-600">分鐘完成</div>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={handleCopy}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              {copied ? '✓ 已複製' : '📋 複製報告'}
            </button>
            <button
              onClick={handleDownload}
              className="bg-white border-2 border-purple-600 text-purple-600 font-semibold py-3 px-6 rounded-xl hover:bg-purple-50 transition-all transform hover:scale-105"
            >
              💾 下載報告
            </button>
          </div>
        </div>

        {/* Results by Section */}
        {Object.entries(sections).map(([section, items]) => (
          <div key={section} className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{items[0].q.sectionIcon}</span>
              <h2 className="text-xl font-bold text-gray-900">{section}</h2>
              <span className="ml-auto text-sm text-gray-500">{items.length} 題</span>
            </div>
            
            <div className="space-y-4">
              {items.map(({ q, a }) => (
                <div key={q.id} className="border-l-4 border-purple-200 pl-4 py-2">
                  <div className="text-sm text-gray-600 mb-1">{q.text}</div>
                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(a) ? a : [a]).map((ans, idx) => (
                      <span
                        key={idx}
                        className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {ans}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-lg p-6 text-white mb-4">
          <h2 className="text-xl font-bold mb-4">🚀 建議下一步</h2>
          <ol className="space-y-2 list-decimal list-inside">
            <li>將報告複製並提供給 AI（ChatGPT/Claude）進行系統設計</li>
            <li>根據需求優先開發核心模組（進銷存）</li>
            <li>預估開發時程：2-3 個月</li>
            <li>建議技術棧：Next.js + PostgreSQL + Prisma</li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-50 transition-all"
          >
            🔄 重新填寫
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-50 transition-all"
          >
            🖨️ 列印報告
          </button>
        </div>
      </div>
    </div>
  );
}
