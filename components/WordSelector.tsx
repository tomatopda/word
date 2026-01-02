
import React, { useState, useMemo, useEffect } from 'react';
import { QuizSettings, QuizMode, Word } from '../types';
import { wordsDB, getAvailableGrades } from '../data/wordList';

interface Props {
  onStart: (settings: QuizSettings) => void;
}

export const WordSelector: React.FC<Props> = ({ onStart }) => {
  const [selectedGrade, setSelectedGrade] = useState<string>("初一下册");
  const [selectedUnits, setSelectedUnits] = useState<number[]>([]);
  const [rangeStart, setRangeStart] = useState<number>(1);
  const [rangeEnd, setRangeEnd] = useState<number>(1);
  const [modes, setModes] = useState<QuizMode[]>([QuizMode.CN_TO_EN]);
  const [includeStar, setIncludeStar] = useState(true);
  const [practiceMistakesOnly, setPracticeMistakesOnly] = useState(false);
  const [mistakeCount, setMistakeCount] = useState(0);

  const availableGrades = useMemo(() => getAvailableGrades(), []);

  // 根据选择的年级过滤单词
  const currentGradeWords = useMemo(() => {
    return wordsDB.filter(w => w.grade === selectedGrade);
  }, [selectedGrade]);

  // 根据当前年级单词计算单元列表
  const units = useMemo(() => {
    const unitSet = new Set(currentGradeWords.map(w => w.unit));
    // Fix: Explicitly type a and b as numbers to prevent "The left-hand side of an arithmetic operation must be of type 'any', 'number', 'bigint' or an enum type" error
    return Array.from(unitSet).sort((a: number, b: number) => a - b);
  }, [currentGradeWords]);

  const maxId = useMemo(() => currentGradeWords.length || 1, [currentGradeWords]);

  // 当年级切换时，重置单元选择和范围
  useEffect(() => {
    setSelectedUnits([]);
    setRangeStart(1);
    setRangeEnd(maxId);
  }, [selectedGrade, maxId]);

  useEffect(() => {
    const saved = localStorage.getItem('junior_high_mistakes');
    if (saved) {
      setMistakeCount(JSON.parse(saved).length);
    }
  }, []);

  const handleToggleUnit = (unit: number) => {
    setSelectedUnits(prev => 
      prev.includes(unit) ? prev.filter(u => u !== unit) : [...prev, unit]
    );
  };

  const handleToggleMode = (mode: QuizMode) => {
    setModes(prev => 
      prev.includes(mode) ? prev.filter(m => m !== mode) : [...prev, mode]
    );
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-100">
      <h1 className="text-3xl font-bold text-slate-800 mb-8 text-center">单词练习设置</h1>
      
      <div className="space-y-8">
        {/* Grade Selection */}
        <section>
          <label className="block text-sm font-bold text-slate-700 mb-3">选择年级/学期</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {["初一上册", "初一下册", "初二上册", "初二下册", "初三上册", "初三下册"].map(grade => {
              const hasData = availableGrades.includes(grade);
              return (
                <button
                  key={grade}
                  disabled={!hasData}
                  onClick={() => setSelectedGrade(grade)}
                  className={`px-3 py-3 rounded-xl border text-sm font-bold transition-all ${
                    selectedGrade === grade 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105' 
                      : hasData 
                        ? 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                        : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed opacity-60'
                  }`}
                >
                  {grade}
                  {!hasData && <span className="block text-[10px] font-normal mt-0.5">(暂无数据)</span>}
                </button>
              );
            })}
          </div>
        </section>

        {/* Practice Mode Toggle */}
        <section className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-bold text-slate-700 block">练习范围模式</label>
              <p className="text-xs text-slate-500">选择当前年级范围或攻克错题</p>
            </div>
            <div className="flex bg-white rounded-xl p-1 border border-slate-200">
              <button 
                onClick={() => setPracticeMistakesOnly(false)}
                className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-all ${!practiceMistakesOnly ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-500'}`}
              >
                常规
              </button>
              <button 
                onClick={() => setPracticeMistakesOnly(true)}
                disabled={mistakeCount === 0}
                className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-all disabled:opacity-50 ${practiceMistakesOnly ? 'bg-red-500 text-white shadow-sm' : 'text-slate-500'}`}
              >
                错题 ({mistakeCount})
              </button>
            </div>
          </div>
        </section>

        {!practiceMistakesOnly && (
          <div className="space-y-8 animate-in fade-in slide-in-from-top-2 duration-300">
            {/* Units */}
            <section>
              <label className="block text-sm font-bold text-slate-700 mb-3">选择单元 ({selectedUnits.length === 0 ? '全部' : '已选 ' + selectedUnits.length})</label>
              <div className="flex flex-wrap gap-2">
                {units.map(u => (
                  <button
                    key={u}
                    onClick={() => handleToggleUnit(u)}
                    className={`px-4 py-2 rounded-full border text-sm font-bold transition-all ${
                      selectedUnits.includes(u) 
                        ? 'bg-blue-100 text-blue-700 border-blue-400' 
                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    Unit {u}
                  </button>
                ))}
              </div>
            </section>

            {/* Range within selected grade */}
            <section className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">起始编号 (1-{maxId})</label>
                <input 
                  type="number" 
                  min={1} 
                  max={maxId}
                  value={rangeStart}
                  onChange={(e) => setRangeStart(Number(e.target.value))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">结束编号 (1-{maxId})</label>
                <input 
                  type="number" 
                  min={1} 
                  max={maxId}
                  value={rangeEnd}
                  onChange={(e) => setRangeEnd(Number(e.target.value))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-center font-bold"
                />
              </div>
            </section>

            {/* Include Star Words */}
            <section className="flex items-center gap-3 bg-blue-50 p-3 rounded-xl border border-blue-100">
              <input 
                type="checkbox" 
                id="starWords" 
                checked={includeStar}
                onChange={(e) => setIncludeStar(e.target.checked)}
                className="w-6 h-6 rounded-lg border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="starWords" className="text-sm font-bold text-blue-800 cursor-pointer select-none">包含 * 号核心词 (听说考试重点)</label>
            </section>
          </div>
        )}

        {/* Practice Modes */}
        <section>
          <label className="block text-sm font-bold text-slate-700 mb-3">练习模式 (可多选)</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: QuizMode.CN_TO_EN, label: '汉译英' },
              { id: QuizMode.EN_TO_CN, label: '英译汉' },
              { id: QuizMode.DICTATION, label: '听写' }
            ].map(m => (
              <button
                key={m.id}
                onClick={() => handleToggleMode(m.id)}
                className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                  modes.includes(m.id)
                    ? 'bg-blue-50 text-blue-600 border-blue-300 ring-2 ring-blue-300 shadow-inner'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </section>

        {/* Action Button */}
        <button
          onClick={() => onStart({ 
            grade: selectedGrade, 
            units: selectedUnits, 
            rangeStart, 
            rangeEnd, 
            modes, 
            includeStar,
            practiceMistakesOnly,
            customWords: practiceMistakesOnly ? undefined : currentGradeWords.filter(w => {
              const unitMatch = selectedUnits.length === 0 || selectedUnits.includes(w.unit);
              const idMatch = w.id >= rangeStart && w.id <= rangeEnd;
              const starMatch = includeStar ? true : !w.isStar;
              return unitMatch && idMatch && starMatch;
            })
          })}
          disabled={modes.length === 0 || (practiceMistakesOnly && mistakeCount === 0)}
          className={`w-full py-5 text-white rounded-2xl font-black text-xl transition-all shadow-xl active:scale-95 disabled:bg-slate-300 disabled:cursor-not-allowed mt-4 ${practiceMistakesOnly ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {practiceMistakesOnly ? '开始错题攻克' : '进入单词挑战'}
        </button>
      </div>
    </div>
  );
};
