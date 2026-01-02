
import React, { useState, useEffect } from 'react';
import { QuizSettings, Word } from './types';
import { WordSelector } from './components/WordSelector';
import { Quiz } from './components/Quiz';

// 预定义本地点评词库
const AI_COMMENTS: Record<string, string[]> = {
  'S': [
    "满分全才！你的拼写简直无懈可击，太厉害了！",
    "Wow! 完美过关，你是单词界的小天才吗？继续保持！",
    "精准输出！这种状态去参加考试，一定是最高分。",
    "你是怎么做到的？一个都没错，真的太稳了！",
    "Perfect! 看到你这么努力，老师感到非常欣慰。"
  ],
  'A': [
    "非常优秀！离满分只有一步之遥，再细心一点就完美了！",
    "表现亮眼！这种势头保持下去，英语成绩必能名列前茅。",
    "很棒的正确率，看得出你最近复习得很扎实哦！",
    "Great Job! 稍微错的那一两个，回头再看一眼就能记住。",
    "相当出色！你的词汇量正在稳步提升，加油！"
  ],
  'B': [
    "不错哦！基础很扎实，细心一点就能冲刺A等了！",
    "稳扎稳打，继续复习一下错题，你会有更大的进步。",
    "Good job! 已经掌握了绝大部分，剩下的也是小意思。",
    "表现中规中矩，但只要坚持，一定能更上一层楼！",
    "很棒，保持这个节奏，每天消灭几个错题就行。"
  ],
  'C': [
    "及格啦，继续努力！重点复习一下红色的单词吧。",
    "还有进步空间哦，多听多读，语感会越来越好的！",
    "再加把劲，离优秀就不远了，每天都要坚持记单词。",
    "基础还算可以，但有些细节还需要多多打磨。",
    "加油！只要不放弃，这些单词迟早会被你征服的。"
  ],
  'D': [
    "不要灰心，单词记忆需要反复，我们再来一遍？",
    "万事开头难，把错题加入本子多看几次，一定行！",
    "加油！每一个错题都是你通往成功的阶梯。",
    "暂时没记住没关系，重要的是你已经开始了，这就是胜利。",
    "老师相信你！每天记5个，慢慢来，你一定能赶上来的。"
  ]
};

const App: React.FC = () => {
  const [view, setView] = useState<'selection' | 'practice' | 'results' | 'mistakes'>('selection');
  const [settings, setSettings] = useState<QuizSettings | null>(null);
  const [results, setResults] = useState<{ word: Word; isCorrect: boolean }[]>([]);
  const [mistakeList, setMistakeList] = useState<Word[]>([]);
  const [aiComment, setAiComment] = useState<string>('');

  // 初始化加载错题
  useEffect(() => {
    const savedMistakes = localStorage.getItem('junior_high_mistakes');
    if (savedMistakes) {
      setMistakeList(JSON.parse(savedMistakes));
    }
  }, []);

  const handleStart = (s: QuizSettings) => {
    if (s.practiceMistakesOnly) {
      s.customWords = mistakeList;
    }
    setSettings(s);
    setView('practice');
  };

  const handleFinish = (res: { word: Word; isCorrect: boolean }[]) => {
    setResults(res);
    setView('results');

    // 计算成绩并选择随机评语
    const correctCount = res.filter(r => r.isCorrect).length;
    const accuracy = res.length > 0 ? Math.round((correctCount / res.length) * 100) : 0;
    const gradeLabel = getGradeLabel(accuracy);
    
    // 从词库随机抽取
    const pool = AI_COMMENTS[gradeLabel] || AI_COMMENTS['D'];
    const randomMsg = pool[Math.floor(Math.random() * pool.length)];
    setAiComment(randomMsg);

    // 更新错题逻辑
    let updatedMistakes = [...mistakeList];
    const wordResultMap = new Map<number, boolean>();
    res.forEach(r => {
      const current = wordResultMap.get(r.word.id);
      if (current === false) return;
      wordResultMap.set(r.word.id, r.isCorrect);
    });

    wordResultMap.forEach((isCorrect, wordId) => {
      if (isCorrect) {
        updatedMistakes = updatedMistakes.filter(m => m.id !== wordId);
      } else {
        if (!updatedMistakes.find(m => m.id === wordId)) {
          const wordInfo = res.find(r => r.word.id === wordId)?.word;
          if (wordInfo) updatedMistakes.push(wordInfo);
        }
      }
    });

    setMistakeList(updatedMistakes);
    localStorage.setItem('junior_high_mistakes', JSON.stringify(updatedMistakes));
  };

  const getGradeLabel = (acc: number) => {
    if (acc === 100) return 'S';
    if (acc >= 90) return 'A';
    if (acc >= 75) return 'B';
    if (acc >= 60) return 'C';
    return 'D';
  };

  const removeMistake = (id: number) => {
    const updated = mistakeList.filter(m => m.id !== id);
    setMistakeList(updated);
    localStorage.setItem('junior_high_mistakes', JSON.stringify(updated));
  };

  const correctCount = results.filter(r => r.isCorrect).length;
  const accuracy = results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;

  const getGradeStyle = (acc: number) => {
    const label = getGradeLabel(acc);
    switch(label) {
        case 'S': return { label: 'S', color: 'text-amber-500', bg: 'bg-amber-50' };
        case 'A': return { label: 'A', color: 'text-green-500', bg: 'bg-green-50' };
        case 'B': return { label: 'B', color: 'text-blue-500', bg: 'bg-blue-50' };
        case 'C': return { label: 'C', color: 'text-orange-500', bg: 'bg-orange-50' };
        default: return { label: 'D', color: 'text-red-500', bg: 'bg-red-50' };
    }
  };

  const grade = getGradeStyle(accuracy);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {view === 'selection' && (
        <div className="space-y-6">
          <WordSelector onStart={handleStart} />
          <div className="max-w-2xl mx-auto flex gap-4">
             <button 
                onClick={() => setView('mistakes')}
                className="flex-1 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                 <path d="M9 4.804A7.993 7.993 0 002 12a8 8 0 008 8 8 8 0 008-8 7.993 7.993 0 00-7-7.196V4a1 1 0 00-2 0v.804z" />
               </svg>
               查看错题本 ({mistakeList.length})
             </button>
          </div>
        </div>
      )}

      {view === 'practice' && settings && (
        <Quiz settings={settings} onFinish={handleFinish} />
      )}

      {view === 'mistakes' && (
        <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-800">我的错题本</h2>
            <button onClick={() => setView('selection')} className="text-blue-600 font-bold hover:underline">返回首页</button>
          </div>
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            {mistakeList.length === 0 ? (
              <div className="p-20 text-center">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <p className="text-slate-500">太棒了！错题已经清空啦。</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                <div className="p-6 bg-slate-50 flex justify-between items-center">
                  <span className="text-slate-500 text-sm font-medium">练习中回答正确即可自动移除</span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">待复习: {mistakeList.length}</span>
                </div>
                {mistakeList.map(m => (
                  <div key={`${m.id}-${m.grade}`} className="p-5 flex justify-between items-center hover:bg-slate-50 transition-all group">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg text-slate-800">{m.english}</span>
                        <span className="text-sm text-slate-400 font-serif">{m.phonetics}</span>
                      </div>
                      <p className="text-slate-500 text-sm">{m.pos} {m.chinese}</p>
                    </div>
                    <button 
                      onClick={() => removeMistake(m.id)} 
                      className="text-slate-200 hover:text-red-500 transition-colors p-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {view === 'results' && (
        <div className="max-w-2xl mx-auto space-y-6 animate-in zoom-in-95 duration-500">
          <div className="bg-white p-10 rounded-3xl shadow-2xl text-center border border-slate-100 relative overflow-hidden">
            <div className={`absolute -top-10 -right-10 text-9xl font-black opacity-10 ${grade.color}`}>{grade.label}</div>
            
            <h2 className="text-3xl font-bold text-slate-800 mb-2">练习完成！</h2>
            
            <div className="flex justify-center gap-12 my-8">
              <div>
                <p className={`text-6xl font-black ${grade.color}`}>{grade.label}</p>
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mt-2">评级</p>
              </div>
              <div className="w-px bg-slate-100"></div>
              <div>
                <p className="text-4xl font-black text-slate-800">{accuracy}%</p>
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mt-2">正确率</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl mb-8 relative border bg-blue-50 border-blue-100">
              <div className="absolute -top-3 left-6 px-2 bg-blue-500 text-white text-[10px] font-bold rounded-md uppercase tracking-tighter">AI Teacher</div>
              <p className="text-blue-800 italic text-lg leading-relaxed font-medium">“ {aiComment} ”</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setView('selection')}
                className="py-4 bg-slate-800 text-white rounded-xl font-bold text-lg hover:bg-slate-900 transition-all shadow-md"
              >
                返回设置
              </button>
              <button 
                onClick={() => setView('mistakes')}
                className="py-4 bg-red-500 text-white rounded-xl font-bold text-lg hover:bg-red-600 transition-all shadow-md"
              >
                错题本
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-100 font-bold text-slate-700 flex justify-between">
              <span>本轮详情</span>
              <span className="text-xs text-slate-400">正确单词已移出错题库</span>
            </div>
            <div className="divide-y divide-slate-50">
              {results.map((r, i) => (
                <div key={i} className="p-4 flex justify-between items-center">
                  <div>
                    <p className={`font-bold ${r.isCorrect ? 'text-slate-800' : 'text-red-500'}`}>
                      {r.word.english}
                      {!r.isCorrect && <span className="ml-2 text-[10px] font-normal bg-red-50 text-red-500 px-2 py-0.5 rounded">复习</span>}
                    </p>
                    <p className="text-slate-500 text-sm">{r.word.pos} {r.word.chinese}</p>
                  </div>
                  <div className={r.isCorrect ? "text-green-500" : "text-red-500"}>
                    {r.isCorrect ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
