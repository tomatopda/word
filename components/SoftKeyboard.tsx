
import React, { useState } from 'react';

interface Props {
  onKey: (key: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
}

export const SoftKeyboard: React.FC<Props> = ({ onKey, onBackspace, onSubmit }) => {
  const [isShift, setIsShift] = useState(false);
  
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  const handleAction = (e: React.MouseEvent | React.TouchEvent | React.PointerEvent, callback: () => void) => {
    e.preventDefault();
    e.stopPropagation();
    callback();
  };

  const handleKeyClick = (key: string) => {
    onKey(isShift ? key.toUpperCase() : key.toLowerCase());
    // 输入一次后是否自动取消大写？通常手机输入法第一个字母大写后会取消，但这里我们保持手动切换或维持状态
    // setIsShift(false); 
  };

  return (
    <div className="w-full bg-slate-200/90 backdrop-blur-md p-2 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] fixed bottom-0 left-0 right-0 z-[100] md:relative md:rounded-3xl md:mb-4 select-none touch-none">
      <div className="max-w-xl mx-auto space-y-2">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-1 sm:gap-1.5">
            {/* 在第三行添加 Shift 键 */}
            {rowIndex === 2 && (
              <button
                type="button"
                onPointerDown={(e) => handleAction(e, () => setIsShift(!isShift))}
                className={`w-12 h-12 sm:h-14 rounded-lg shadow-[0_2px_0_rgba(0,0,0,0.1)] font-bold transition-all flex items-center justify-center ${isShift ? 'bg-blue-600 text-white' : 'bg-white text-slate-700'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
            )}

            {row.map(key => (
              <button
                key={key}
                type="button"
                onPointerDown={(e) => handleAction(e, () => handleKeyClick(key))}
                className="flex-1 h-12 sm:h-14 bg-white rounded-lg shadow-[0_2px_0_rgba(0,0,0,0.1)] font-bold text-slate-700 active:bg-blue-500 active:text-white active:translate-y-0.5 transition-all flex items-center justify-center text-lg"
              >
                {isShift ? key.toUpperCase() : key.toLowerCase()}
              </button>
            ))}

            {/* 在第三行添加 Backspace 键 */}
            {rowIndex === 2 && (
              <button
                type="button"
                onPointerDown={(e) => handleAction(e, onBackspace)}
                className="w-12 h-12 sm:h-14 bg-slate-400 text-white rounded-lg shadow-[0_2px_0_rgba(0,0,0,0.15)] flex items-center justify-center active:bg-slate-500 active:translate-y-0.5 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
                </svg>
              </button>
            )}
          </div>
        ))}
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={(e) => handleAction(e, () => onKey(' '))}
            className="flex-[3] h-12 sm:h-14 bg-white rounded-lg shadow-[0_2px_0_rgba(0,0,0,0.1)] font-bold text-slate-400 active:bg-blue-500 active:text-white active:translate-y-0.5 transition-all flex items-center justify-center text-sm uppercase tracking-widest"
          >
            Space
          </button>
          <button
            type="button"
            onPointerDown={(e) => handleAction(e, onSubmit)}
            className="flex-[1] h-12 sm:h-14 bg-blue-600 text-white rounded-lg shadow-[0_2px_0_rgba(0,0,0,0.2)] font-bold active:bg-blue-700 active:translate-y-0.5 transition-all flex items-center justify-center"
          >
            确定
          </button>
        </div>
      </div>
      <div className="h-6 md:hidden"></div>
    </div>
  );
};
