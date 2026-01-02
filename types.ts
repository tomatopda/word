
export enum QuizMode {
  CN_TO_EN = 'CN_TO_EN',
  EN_TO_CN = 'EN_TO_CN',
  DICTATION = 'DICTATION'
}

export interface Word {
  id: number;
  english: string;
  phonetics: string;
  pos: string;
  chinese: string;
  unit: number;
  grade: string;
  isStar: boolean;
}

export interface QuizQuestion {
  word: Word;
  type: QuizMode;
}

export interface QuizSettings {
  grade: string;
  units: number[];
  rangeStart: number;
  rangeEnd: number;
  modes: QuizMode[];
  includeStar: boolean;
  practiceMistakesOnly?: boolean; // 新增：是否仅练习错题
  customWords?: Word[]; // 内部注入的单词池
}
