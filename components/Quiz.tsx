
import React, { useState, useEffect, useRef } from 'react';
import { QuizSettings, QuizQuestion, QuizMode, Word } from '../types';
import { wordsDB } from '../data/wordList';
import { speakWord } from '../services/geminiService';
import { SoftKeyboard } from './SoftKeyboard';

interface Props {
  settings: QuizSettings;
  onFinish: (results: { word: Word; isCorrect: boolean }[]) => void;
}

const getCleanChinesePrompt = (chinese: string) => {
  return chinese
    .replace(/[a-zA-Z0-9]/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/\[.*?\]/g, '')
    .replace(/\.{3}/g, '')
    .replace(/\s+/g, '')
    .replace(/^([a-z]+\.?)/i, '')
    .trim() || chinese;
};

const normalizeChinese = (str: string) => {
  return str.replace(/[^\u4e00-\u9fa5]/g, '');
};

export const Quiz: React.FC<Props> = ({ settings, onFinish }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [results, setResults] = useState<{ word: Word; isCorrect: boolean }[]>([]);
  const [showFeedback, setShowFeedback] = useState<boolean | null>(null);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 仅在英译汉模式下自动聚焦
    if (showFeedback === null && inputRef.current && !isEnglishInput) {
      inputRef.current.focus();
    }
  }, [currentIndex, showFeedback]);

  useEffect(() => {
    let filtered = (settings as any).customWords || wordsDB.filter(w => {
      const withinUnit = settings.units.length === 0 || settings.units.includes(w.unit);
      const withinIdRange = w.id >= settings.rangeStart && w.id <= settings.rangeEnd;
      const starCheck = settings.includeStar ? true : !w.isStar;
      return withinUnit && withinIdRange && starCheck;
    });

    filtered = [...filtered].sort(() => Math.random() - 0.5);

    const generated: QuizQuestion[] = [];
    filtered.forEach((w: Word) => {
      settings.modes.forEach(mode => {
        generated.push({ word: w, type: mode });
      });
    });

    setQuestions(generated.sort(() => Math.random() - 0.5));
  }, [settings]);

  const currentQ = questions[currentIndex];
  const isEnglishInput = currentQ ? (currentQ.type === QuizMode.CN_TO_EN || currentQ.type === QuizMode.DICTATION) : false;

  const handleSpeak = async () => {
    if (!currentQ || isLoadingAudio) return;
    setIsLoadingAudio(true);
    try {
      await speakWord(currentQ.word.english);
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const handleValidation = (value: string) => {
    if (showFeedback !== null || !currentQ) return;

    const userInput = value.trim();
    let isCorrect = false;

    if (isEnglishInput) {
      const answer = userInput.toLowerCase();
      const target = currentQ.word.english.toLowerCase().trim();
      isCorrect = (answer === target);
    } else {
      const cleanUserInput = normalizeChinese(userInput);
      const cleanTarget = normalizeChinese(currentQ.word.chinese);
      isCorrect = cleanUserInput.length > 0 && cleanTarget.includes(cleanUserInput);
    }

    setShowFeedback(isCorrect);
    setResults(prev => [...prev, { word: currentQ.word, isCorrect }]);
    
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setInputValue('');
        setShowFeedback(null);
      } else {
        onFinish([...results, { word: currentQ.word, isCorrect }]);
      }
    }, isCorrect ? 800 : 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleValidation(inputValue);
  };

  const handleKeyClick = (key: string) => {
    setInputValue(prev => prev + key);
  };

  const handleBackspace = () => {
    setInputValue(prev => prev.slice(0, -1));
  };

  if (questions.length === 0) {
    return (
      <div className="text-center p-20 bg-white rounded-2xl shadow">
        <p className="text-slate-500 mb-4">没有找到符合条件的单词。</p>
        <button onClick={() => window.location.reload()} className="text-blue-600 font-bold">重新选择</button>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentQ.type) {
      case QuizMode.CN_TO_EN:
        return (
          <div className="text-center space-y-4">
            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full mb-2">汉译英</span>
            <h2 className="text-4xl font-bold text-slate-800 leading-tight px-4">
              {getCleanChinesePrompt(currentQ.word.chinese)}
            </h2>
          </div>
        );
      case QuizMode.EN_TO_CN:
        return (
          <div className="text-center space-y-4">
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-2">英译汉</span>
            <h2 className="text-4xl font-bold text-slate-800 tracking-wide">{currentQ.word.english}</h2>
            <p className="text-blue-500 font-serif text-xl">{currentQ.word.phonetics}</p>
          </div>
        );
      case QuizMode.DICTATION:
        return (
          <div className="text-center space-y-6">
            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full mb-2">听写</span>
            <div className="flex items-center justify-center gap-6">
              <button 
                type="button"
                onClick={handleSpeak}
                disabled={isLoadingAudio}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-inner relative ${isLoadingAudio ? 'bg-slate-100 scale-95' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}
              >
                {isLoadingAudio ? (
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                )}
              </button>
              <div className="text-left">
                <p className="text-blue-500 font-serif text-2xl">{currentQ.word.phonetics}</p>
                <p className="text-slate-400 text-sm mt-1">点击喇叭朗读</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-xl mx-auto pb-80 md:pb-0">
      <div className="mb-6 px-4">
        <div className="flex justify-between text-xs text-slate-500 mb-2 font-medium">
          <span>题目 {currentIndex + 1} / {questions.length}</span>
          <span>{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500" 
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden mx-4">
        {showFeedback !== null && (
          <div className={`absolute inset-0 flex flex-col items-center justify-center z-[110] animate-in fade-in zoom-in duration-300 ${showFeedback ? 'bg-green-50/95' : 'bg-red-50/95'}`}>
             {showFeedback ? (
               <div className="text-center">
                 <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                   <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                 </div>
                 <p className="text-green-700 font-bold text-xl">真棒！回答正确</p>
               </div>
             ) : (
               <div className="text-center px-6">
                 <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                   <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
                 </div>
                 <p className="text-red-700 font-bold text-xl mb-2">哎呀，记错了</p>
                 <div className="bg-white p-4 rounded-xl border border-red-200 shadow-sm text-left max-w-[280px] mx-auto">
                   <p className="text-slate-800 text-lg font-bold">{currentQ.word.english}</p>
                   <p className="text-blue-600 font-serif text-sm">{currentQ.word.phonetics}</p>
                   <p className="text-slate-600 mt-1 text-sm">{currentQ.word.pos} {currentQ.word.chinese}</p>
                 </div>
               </div>
             )}
          </div>
        )}

        <div className="min-h-[160px] flex items-center justify-center mb-8">
          {renderContent()}
        </div>

        <div className="space-y-4">
          {isEnglishInput ? (
            /* 虚拟输入框：彻底杜绝系统键盘弹出 */
            <div className="w-full p-4 min-h-[68px] text-2xl text-center bg-slate-50 border-2 border-slate-200 rounded-2xl flex items-center justify-center break-all">
              <span className="text-slate-800">{inputValue}</span>
              {showFeedback === null && <span className="cursor-blink"></span>}
              {inputValue === '' && showFeedback === null && <span className="text-slate-300 text-lg absolute">拼写单词...</span>}
            </div>
          ) : (
            /* 英译汉：由于需要复杂的中文输入法，保留真实输入框 */
            <form onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="输入中文含义..."
                className="w-full p-4 text-xl text-center bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-400 focus:bg-white outline-none transition-all placeholder:text-slate-300"
              />
              <button
                type="submit"
                className="w-full mt-4 py-4 bg-slate-800 text-white rounded-2xl font-bold text-lg hover:bg-slate-900 transition-all shadow-lg active:scale-95"
              >
                提交答案
              </button>
            </form>
          )}
        </div>
        
        <div className="mt-6 text-center text-slate-400 text-[10px] uppercase tracking-tighter">
          Unit {currentQ.word.unit} • {currentQ.word.isStar ? '⭐ Core Vocabulary' : 'Normal'}
        </div>
      </div>

      {isEnglishInput && (
        <SoftKeyboard 
          onKey={handleKeyClick} 
          onBackspace={handleBackspace} 
          onSubmit={() => handleValidation(inputValue)} 
        />
      )}
    </div>
  );
};
