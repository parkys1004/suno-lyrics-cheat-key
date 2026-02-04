import React, { useState, useEffect } from 'react';
import { 
  Music, Mic2, Guitar, Star, Copy, Check, Layout, 
  Wind, Zap, Sparkles, AudioWaveform, 
  Disc, Sliders, Moon, Sun, BookOpen, AlertTriangle 
} from 'lucide-react';
import Background from './components/Background';
import Toast from './components/Toast';

// --- Types & Data ---

type CategoryId = 'structure' | 'vocal' | 'instrument' | 'sfx' | 'advanced';

interface Category {
  id: CategoryId;
  name: string;
  icon: React.ReactNode;
  desc: string;
}

interface CheatCode {
  tag: string;
  desc: string;
  example: string;
}

const categories: Category[] = [
  { id: 'structure', name: '곡 구조', icon: <Layout className="w-5 h-5" />, desc: '노래의 뼈대를 만드는 필수 태그' },
  { id: 'vocal', name: '보컬 & 연출', icon: <Mic2 className="w-5 h-5" />, desc: '목소리의 스타일과 기교' },
  { id: 'instrument', name: '연주 & 분위기', icon: <Guitar className="w-5 h-5" />, desc: '악기 솔로와 에너지 흐름' },
  { id: 'sfx', name: '효과음 & SFX', icon: <Wind className="w-5 h-5" />, desc: '곡의 몰입도를 높이는 소리' },
  { id: 'advanced', name: 'v5 고급 팁', icon: <Star className="w-5 h-5" />, desc: '전문가를 위한 디테일 컨트롤' },
];

const cheatCodes: Record<CategoryId, CheatCode[]> = {
  structure: [
    { tag: '[Intro]', desc: '곡의 시작. 분위기 조성', example: '[Short Instrumental Intro]' },
    { tag: '[Verse]', desc: '이야기 전개 (벌스)', example: '[Verse 1], [Rap Verse]' },
    { tag: '[Pre-Chorus]', desc: '하이라이트 전 빌드업', example: '분위기가 점점 고조됨' },
    { tag: '[Chorus]', desc: '하이라이트(Hook) 구간', example: '가장 에너지가 높은 구간' },
    { tag: '[Bridge]', desc: '분위기 반전 / 연결 고리', example: '새로운 멜로디 전개' },
    { tag: '[Outro]', desc: '곡의 마무리', example: '[Ending]' },
    { tag: '[Fade Out]', desc: '서서히 작아지며 종료', example: '페이드 아웃 효과' },
    { tag: '[Big Finish]', desc: '웅장하고 확실한 끝맺음', example: '강렬한 피날레' },
  ],
  vocal: [
    { tag: '( )', desc: '백보컬 / 추임새', example: '(Ooh-yeah), (Wait for it)' },
    { tag: '[Choir]', desc: '웅장한 합창', example: '[Backing Vocals]' },
    { tag: '[Whisper]', desc: '속삭이는 창법', example: '나지막한 목소리' },
    { tag: '[Shout]', desc: '외침 / 스크림', example: '락/메탈 장르에 유용' },
    { tag: '[Spoken]', desc: '내레이션 / 대화', example: '[Narration]' },
    { tag: '[Autotune]', desc: '기계적 보컬 효과', example: 'T-Pain 스타일' },
    { tag: '[Female/Male Vocals]', desc: '성별 지정', example: '듀엣 구성 시 필수' },
    { tag: '[Duet]', desc: '혼성/복수 보컬', example: '함께 부르는 느낌' },
  ],
  instrument: [
    { tag: '[Instrumental Interlude]', desc: '가사 없는 간주', example: '연주 전용 구간' },
    { tag: '[Solo]', desc: '악기 솔로', example: '[Guitar Solo], [Saxophone Solo]' },
    { tag: '[Drop]', desc: '비트가 터지는 구간', example: 'EDM/힙합 하이라이트' },
    { tag: '[Break]', desc: '악기 정지/리듬 단절', example: '긴장감 조성' },
    { tag: '[Build up]', desc: '점층적 고조', example: '점점 빨라지거나 커짐' },
    { tag: '[Bass Drop]', desc: '강렬한 베이스', example: '저음 강조 포인트' },
  ],
  sfx: [
    // 🐕 동물 & 자연
    { tag: '[Dog barking]', desc: '개 짖는 소리 (🐕 동물)', example: '일상적인 배경음' },
    { tag: '[Howl]', desc: '늑대 울음소리 (🐕 동물)', example: '밤 분위기 연출' },
    { tag: '[Birds chirping]', desc: '새 지저귀는 소리 (🐕 자연)', example: '상쾌한 아침 느낌' },
    { tag: '[Rain]', desc: '빗소리 (🐕 자연)', example: '차분한 앰비언스' },
    { tag: '[Thunder]', desc: '천둥 소리 (🐕 자연)', example: '긴장감/공포 연출' },
    { tag: '[Ocean waves]', desc: '파도 소리 (🐕 자연)', example: '여름/휴양지 느낌' },
    // 🚑 도시 & 교통
    { tag: '[Police siren]', desc: '경찰차 사이렌 (🚑 도시)', example: '긴박한 상황' },
    { tag: '[Car horn]', desc: '자동차 경적 (🚑 도시)', example: '번잡한 거리' },
    { tag: '[Tire screech]', desc: '타이어 마찰음 (🚑 도시)', example: '급정거/추격전' },
    { tag: '[Train whistle]', desc: '기차 경적 (🚑 교통)', example: '여행/이별 분위기' },
    { tag: '[Traffic noise]', desc: '교통 소음 (🚑 도시)', example: '도시의 일상' },
    // 📷 사물 & 기계
    { tag: '[Vinyl crackle]', desc: 'LP 잡음 (📷 사물)', example: 'Lo-fi 장르 핵심' },
    { tag: '[Clock ticking]', desc: '시계 초침 (📷 사물)', example: '시간의 압박/긴장' },
    { tag: '[Gunshot]', desc: '총소리 (📷 사물)', example: '강렬한 임팩트' },
    { tag: '[Glass break]', desc: '유리 깨지는 소리 (📷 사물)', example: '충격적인 전환' },
    { tag: '[Phone ring]', desc: '전화 벨소리 (📷 사물)', example: '내레이션 전조' },
    // 👏 사람의 소리
    { tag: '[Applause]', desc: '박수 소리 (👏 사람)', example: '공연 끝/환호' },
    { tag: '[Laughter]', desc: '웃음 소리 (👏 사람)', example: '밝은/비웃는 분위기' },
    { tag: '[Whisper]', desc: '속삭임 (👏 사람)', example: '비밀스러운 느낌' },
    { tag: '[Gasp]', desc: '숨 들이키는 소리 (👏 사람)', example: '놀람/충격' },
    { tag: '[Crowd cheers]', desc: '군중 환호 (👏 사람)', example: '라이브 실황 느낌' },
  ],
  advanced: [
    { tag: '.', desc: '마침표 (짧은 호흡)', example: '문장 종결, 호흡 끊기' },
    { tag: ',', desc: '쉼표 (호흡 구간)', example: '자연스러운 연결' },
    { tag: '[Fast]', desc: '빠른 템포 지시', example: '가사 앞이나 스타일에 명시' },
    { tag: '[End]', desc: '확실한 종료', example: 'v5의 깔끔한 마무리 필살기' },
  ]
};

// --- Components ---

const App = () => {
  const [activeTab, setActiveTab] = useState<CategoryId>('structure');
  const [lastCopied, setLastCopied] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false); // Default to Light mode

  useEffect(() => {
    setMounted(true);
    // Check system preference if needed, but requirements say default to light
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
       // Optional: setIsDark(true); if we wanted to respect system pref, 
       // but user asked for default light, so we stick to false.
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setLastCopied(text);
    });
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300 selection:bg-indigo-500 selection:text-white">
      <Background />

      <Toast message={lastCopied} onClose={() => setLastCopied(null)} />

      {/* Theme Toggle Button */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-lg border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 hover:scale-110 transition-all duration-300"
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        
        {/* Header Section */}
        <header className="text-center mb-16 animate-float">
          <div className="inline-flex items-center justify-center p-4 bg-white/60 dark:bg-slate-900/50 backdrop-blur-xl rounded-3xl mb-6 border border-indigo-200 dark:border-indigo-500/30 shadow-[0_0_30px_rgba(79,70,229,0.1)] dark:shadow-[0_0_50px_rgba(79,70,229,0.2)] group transition-all duration-500 hover:shadow-[0_0_50px_rgba(79,70,229,0.2)] dark:hover:shadow-[0_0_80px_rgba(79,70,229,0.4)] hover:border-indigo-400">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-30 dark:opacity-50 animate-pulse-slow"></div>
              <Music className="w-10 h-10 text-indigo-600 dark:text-white relative z-10 mr-3 animate-[spin_10s_linear_infinite] group-hover:animate-[spin_2s_linear_infinite]" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:via-indigo-200 dark:to-indigo-400 drop-shadow-sm">
              Suno v5 <span className="text-indigo-600 dark:text-indigo-500">Cheat Keys</span>
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            v5의 향상된 <span className="text-indigo-600 dark:text-indigo-300 font-semibold">구조 파악</span>과 <span className="text-purple-600 dark:text-purple-300 font-semibold">SFX 능력</span>을<br className="hidden md:block"/>
            200% 활용하는 <span className="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-500/30">가사치트키</span>
          </p>
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-12">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 p-2 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`group relative flex items-center px-6 py-3 rounded-xl transition-all duration-300 ease-out overflow-hidden border ${
                  activeTab === cat.id
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_10px_30px_rgba(79,70,229,0.3)] scale-105 ring-2 ring-indigo-300 dark:ring-indigo-400 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950'
                    : 'bg-white dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                {/* Button shine effect */}
                {activeTab === cat.id && (
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-shine" />
                )}
                
                <span className={`mr-2.5 transition-transform duration-300 ${activeTab === cat.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {cat.icon}
                </span>
                <span className="font-bold tracking-wide">{cat.name}</span>
              </button>
            ))}
          </div>
          
          {/* Active Tab Description */}
          <div className="text-center mt-6 h-6">
             <span className="inline-block text-indigo-600/80 dark:text-indigo-300/80 text-sm font-medium animate-[fadeIn_0.5s_ease-out] bg-indigo-50 dark:bg-indigo-900/20 px-4 py-1 rounded-full border border-indigo-100 dark:border-indigo-500/20">
               {categories.find(c => c.id === activeTab)?.desc}
             </span>
          </div>
        </nav>

        {/* Content Grid */}
        <main className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20 min-h-[400px]">
          {cheatCodes[activeTab].map((item, idx) => (
            <div
              key={`${activeTab}-${idx}`}
              className={`group relative bg-white/70 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-indigo-400/50 dark:hover:border-indigo-500/50 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(79,70,229,0.15)] dark:hover:shadow-[0_10px_40px_-10px_rgba(79,70,229,0.3)] overflow-hidden ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {/* Card Background Glow */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-100 dark:bg-indigo-600/10 rounded-full blur-2xl group-hover:bg-indigo-200 dark:group-hover:bg-indigo-600/20 transition-all duration-500"></div>

              <div className="flex justify-between items-start mb-3 relative z-10">
                <span className="text-xl md:text-2xl font-mono text-slate-800 dark:text-white font-bold tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.tag}
                </span>
                <button
                  onClick={() => copyToClipboard(item.tag)}
                  className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-400 dark:text-slate-400 hover:bg-indigo-600 dark:hover:bg-indigo-600 hover:text-white dark:hover:text-white transition-all duration-200 active:scale-90 shadow-sm hover:shadow-lg"
                  aria-label="Copy tag"
                >
                  {lastCopied === item.tag ? (
                    <Check className="w-5 h-5 text-green-500 dark:text-green-300" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
              
              <div className="relative z-10">
                <div className="h-px w-10 bg-indigo-300 dark:bg-indigo-500/50 mb-3 group-hover:w-full transition-all duration-500"></div>
                <p className="text-slate-600 dark:text-slate-300 font-medium text-lg mb-2">{item.desc}</p>
                <div className="flex items-center text-sm text-slate-500 dark:text-slate-500 bg-slate-50 dark:bg-slate-950/50 p-2 rounded-lg border border-slate-200 dark:border-slate-800/50">
                  <span className="text-indigo-500 dark:text-indigo-500 mr-2 text-xs font-bold uppercase tracking-wider">Ex</span>
                  <span className="italic truncate dark:text-slate-400">{item.example}</span>
                </div>
              </div>
            </div>
          ))}
        </main>

        {/* Pro Tips Section */}
        <section className="relative overflow-hidden rounded-3xl border border-indigo-200 dark:border-indigo-500/30 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-8 md:p-10 shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 p-px bg-gradient-to-bl from-indigo-500 to-transparent w-32 h-32 opacity-10 dark:opacity-20"></div>
          <div className="absolute bottom-0 left-0 p-px bg-gradient-to-tr from-purple-500 to-transparent w-32 h-32 opacity-10 dark:opacity-20"></div>
          
          <div className="relative z-10 mb-8 flex items-center">
            <div className="p-3 bg-indigo-600 rounded-xl mr-4 shadow-lg shadow-indigo-600/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">🚀 실전 적용 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">Pro Tips</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg dark:hover:shadow-none transition-all">
              <h3 className="text-indigo-600 dark:text-indigo-300 font-bold mb-3 flex items-center text-lg">
                <Layout className="w-5 h-5 mr-2" /> 대괄호 [ ] 사용법
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-2">
                가사 창의 <strong className="text-slate-900 dark:text-white">섹션(Intro, Verse) 사이</strong>에 입력하세요.
              </p>
              <div className="bg-slate-100 dark:bg-slate-950/50 p-2 rounded text-xs font-mono text-slate-500">
                예: [Intro] [Rain falling]
              </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg dark:hover:shadow-none transition-all">
              <h3 className="text-indigo-600 dark:text-indigo-300 font-bold mb-3 flex items-center text-lg">
                <Star className="w-5 h-5 mr-2" /> 별표 * * 사용법
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-2">
                가사 중간에 <strong className="text-slate-900 dark:text-white">배경음처럼 자연스럽게</strong> 섞고 싶을 때 사용합니다.
              </p>
              <div className="bg-slate-100 dark:bg-slate-950/50 p-2 rounded text-xs font-mono text-slate-500">
                예: I walk alone *distant siren*
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg dark:hover:shadow-none transition-all">
              <h3 className="text-indigo-600 dark:text-indigo-300 font-bold mb-3 flex items-center text-lg">
                <Sliders className="w-5 h-5 mr-2" /> 스타일 프롬프트 결합
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-2">
                장르 설정 시 아예 <strong className="text-slate-900 dark:text-white">배경음을 명시</strong>하세요.
              </p>
              <div className="bg-slate-100 dark:bg-slate-950/50 p-2 rounded text-xs font-mono text-slate-500">
                예: Cinematic, Dark, [Thunderstorm]
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg dark:hover:shadow-none transition-all border-l-4 border-l-yellow-400 dark:border-l-yellow-500">
              <h3 className="text-yellow-600 dark:text-yellow-400 font-bold mb-3 flex items-center text-lg">
                <AlertTriangle className="w-5 h-5 mr-2" /> 멜로디 변환 주의
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                수노는 SFX를 가끔 '악기'로 인식해 음정을 넣습니다. 의도치 않다면 <strong className="text-slate-900 dark:text-white">여러 번 생성(Roll)</strong>이 답입니다!
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-20 text-center pb-12">
          {/* Optimization Tag */}
          <div className="inline-flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 text-sm font-medium mb-8 bg-slate-100 dark:bg-slate-800/50 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>Optimized for Suno v5 Model</span>
          </div>

          {/* Kmong Button */}
          <div className="mb-10 animate-float">
            <a 
              href="https://kmong.com/self-marketing/730531/ZQh4nXZpK5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#FFD400] hover:bg-[#FFC000] text-slate-900 text-lg font-bold rounded-xl transition-all duration-300 shadow-[0_4px_14px_0_rgba(255,212,0,0.39)] hover:shadow-[0_6px_20px_rgba(255,212,0,0.23)] hover:-translate-y-1"
            >
              <BookOpen className="w-5 h-5" />
              크몽에서 전자책 구매하기
            </a>
          </div>

          {/* Credits */}
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Created by <span className="text-indigo-600 dark:text-indigo-400 font-bold hover:text-indigo-500 transition-colors">5barTV</span>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;