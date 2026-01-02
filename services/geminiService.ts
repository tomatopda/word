
/**
 * 离线本地化语音服务
 * 使用 Web Speech API 替代 Gemini API，确保手机端和电脑端零延迟朗读
 */

let synth = window.speechSynthesis;
let preferredVoice: SpeechSynthesisVoice | null = null;

// 尝试寻找最自然的英文语音
const findBestVoice = () => {
  const voices = synth.getVoices();
  // 优先级：Google 美语 > Apple Samantha > 任何美式英语 > 任何英语
  preferredVoice = 
    voices.find(v => v.name.includes('Google US English')) ||
    voices.find(v => v.name.includes('Samantha')) ||
    voices.find(v => v.lang === 'en-US' && v.name.includes('Female')) ||
    voices.find(v => v.lang.startsWith('en-')) ||
    voices[0];
};

// 某些浏览器需要通过事件监听语音加载
if (synth.onvoiceschanged !== undefined) {
  synth.onvoiceschanged = findBestVoice;
}
findBestVoice();

export const speakWord = (text: string): Promise<void> => {
  return new Promise((resolve) => {
    // 如果正在朗读，先停止
    if (synth.speaking) {
      synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // 寻找并设置最佳语音
    if (!preferredVoice) findBestVoice();
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.lang = 'en-US';
    utterance.rate = 0.9; // 稍微放慢语速，方便听写
    utterance.pitch = 1.0;

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    synth.speak(utterance);

    // 移动端兼容性补丁：如果 5秒后还没结束，强制 resolve
    setTimeout(resolve, 5000);
  });
};
