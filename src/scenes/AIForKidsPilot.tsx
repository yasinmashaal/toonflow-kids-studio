import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const lessons = [
  { start: 0, end: 240, title: 'هوش مصنوعی؟!', caption: 'الکس و لوسیا امروز با یک دوست تازه آشنا می‌شوند!', speaker: 'narrator' },
  { start: 240, end: 570, title: 'یک سؤال بزرگ', caption: 'الکس: هوش مصنوعی یعنی یک کامپیوتر که مثل آدم‌ها فکر می‌کند؟', speaker: 'alex' },
  { start: 570, end: 900, title: 'یاد گرفتن از نمونه‌ها', caption: 'لوسیا: نه دقیقاً! هوش مصنوعی از نمونه‌ها، الگوها را یاد می‌گیرد و بر اساس آن‌ها پاسخ می‌سازد.', speaker: 'lucia' },
  { start: 900, end: 1230, title: 'بازیِ میوه‌ها', caption: 'ربات: اگر عکس‌های زیادی از سیب ببینم، می‌توانم بعضی ویژگی‌های سیب را تشخیص بدهم!', speaker: 'robot' },
  { start: 1230, end: 1560, title: 'از هوش مصنوعی کمک بگیر', caption: 'الکس: می‌توانم از تو بخواهم رنگین‌کمان را برایم توضیح بدهی؟ ربات: البته! با یک توضیح ساده شروع می‌کنم.', speaker: 'robot' },
  { start: 1560, end: 1860, title: 'همیشه بررسی کن', caption: 'لوسیا: اما ممکن است هوش مصنوعی اشتباه کند؛ پس جواب‌های مهم را با یک بزرگ‌تر یا منبع مطمئن بررسی می‌کنیم.', speaker: 'lucia' },
  { start: 1860, end: 2250, title: 'تو هم می‌توانی یاد بگیری!', caption: 'الکس: پس هوش مصنوعی یک ابزار کمک‌کننده است، نه یک آدم جادویی! هر دو: سؤال خوب بپرس و جواب را بررسی کن!', speaker: 'alex' },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const Robot: React.FC<{ x: number; y: number; active: boolean }> = ({ x, y, active }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 10) * 9;
  const blink = frame % 143 > 137 ? 0.12 : 1;
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <ellipse cx="0" cy="292" rx="112" ry="17" fill="#243b63" opacity=".16" />
      <path d="M-70 112 Q-105 132 -102 220 L-80 250 L-54 226 L-48 160 M70 112 Q105 132 102 220 L80 250 L54 226 L48 160" fill="none" stroke="#6b8eb4" strokeWidth="28" strokeLinecap="round" />
      <rect x="-82" y="72" width="164" height="174" rx="48" fill="#d8efff" stroke="#527ba8" strokeWidth="8" />
      <rect x="-61" y="93" width="122" height="82" rx="29" fill="#203d62" />
      <g transform={`scale(1 ${blink})`}>
        <ellipse cx="-28" cy="132" rx="11" ry="17" fill="#83f0db" />
        <ellipse cx="28" cy="132" rx="11" ry="17" fill="#83f0db" />
      </g>
      <path d={active ? "M-23 153 Q0 178 23 153" : "M-19 157 Q0 166 19 157"} fill="none" stroke="#83f0db" strokeWidth="7" strokeLinecap="round" />
      <rect x="-45" y="190" width="90" height="27" rx="13" fill="#93b9dc" />
      <path d="M-24 245 L-30 276 M24 245 L30 276" stroke="#527ba8" strokeWidth="17" strokeLinecap="round" />
      <path d="M-52 278 L-9 278 M9 278 L52 278" stroke="#527ba8" strokeWidth="17" strokeLinecap="round" />
      <path d="M0 70 L0 35" stroke="#527ba8" strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="25" r="13" fill="#ffd36f" stroke="#527ba8" strokeWidth="5" />
      <circle cx="-98" cy="45" r="12" fill="#ffd36f" />
      <circle cx="98" cy="45" r="12" fill="#ffd36f" />
    </g>
  );
};

const FloatingCard: React.FC<{ x: number; y: number; label: string; emoji: string; delay?: number }> = ({ x, y, label, emoji, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lift = interpolate(frame, [delay, delay + 28], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <g transform={`translate(${x} ${y + lift})`} opacity={opacity}>
      <rect x="-92" y="-62" width="184" height="124" rx="24" fill="#fff" stroke="#d8e6f4" strokeWidth="4" />
      <text x="0" y="-4" textAnchor="middle" fontSize="48">{emoji}</text>
      <text x="0" y="39" textAnchor="middle" fontSize="20" fontWeight="800" fill="#38516f">{label}</text>
    </g>
  );
};

export const AIForKidsPilot: React.FC = () => {
  const frame = useCurrentFrame();
  const section = lessons.findIndex((item) => frame >= item.start && frame < item.end);
  const current = lessons[clamp(section, 0, lessons.length - 1)];
  const speaker = current.speaker;
  const alexSpeaking = speaker === 'alex';
  const luciaSpeaking = speaker === 'lucia';
  const robotSpeaking = speaker === 'robot';
  const fadeIn = interpolate(frame, [0, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 28], [34, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pulse = 1 + Math.sin(frame / 18) * 0.018;

  return (
    <AbsoluteFill style={{ backgroundColor: '#f3f8ff', fontFamily: 'Vazirmatn, Tahoma, Arial, sans-serif', direction: 'rtl', overflow: 'hidden' }}>
      <AbsoluteFill style={{ opacity: fadeIn, background: 'radial-gradient(circle at 50% 32%, #ffffff 0%, #edf6ff 48%, #dcecff 100%)' }} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="aiLessonPanel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e5f1ff" />
          </linearGradient>
        </defs>
        <circle cx="960" cy="440" r="360" fill="#d7ecff" opacity=".35" />
        <circle cx="960" cy="440" r="260" fill="#fff" opacity=".55" />
        {Array.from({ length: 14 }, (_, index) => {
          const x = (index * 173 + 70) % 1840 + 40;
          const y = 110 + ((index * 97) % 570);
          const drift = Math.sin(frame / 24 + index) * 9;
          return <circle key={index} cx={x} cy={y + drift} r={5 + (index % 4) * 2} fill={index % 2 ? '#9bc9ef' : '#f5cb70'} opacity=".55" />;
        })}
        <path d="M0 785 Q300 730 620 780 T1280 770 T1920 780 V1080 H0Z" fill="#d9edda" />
        <path d="M0 850 Q450 800 900 850 T1920 840 V1080 H0Z" fill="#c6e4d1" opacity=".75" />
        <rect x="520" y="210" width="880" height="455" rx="48" fill="url(#aiLessonPanel)" stroke="#d5e5f5" strokeWidth="5" opacity=".86" />
        <text x="960" y={292 + titleY} textAnchor="middle" fontSize="56" fontWeight="900" fill="#31567e">{current.title}</text>
        {frame >= 900 && frame < 1230 ? <>
          <FloatingCard x={760} y={470} label="سیب" emoji="🍎" delay={900} />
          <FloatingCard x={960} y={470} label="موز" emoji="🍌" delay={930} />
          <FloatingCard x={1160} y={470} label="پرتقال" emoji="🍊" delay={960} />
          <text x="960" y="610" textAnchor="middle" fontSize="25" fontWeight="700" fill="#58718d">نمونه‌ها ← پیدا کردن الگوها</text>
        </> : null}
        {frame >= 1230 && frame < 1560 ? <>
          <rect x="735" y="390" width="450" height="145" rx="28" fill="#fff" stroke="#a9c8e8" strokeWidth="4" />
          <text x="960" y="450" textAnchor="middle" fontSize="27" fontWeight="800" fill="#375778">چرا رنگین‌کمان رنگی است؟</text>
          <text x="960" y="500" textAnchor="middle" fontSize="22" fill="#67809b">یک سؤال روشن و مشخص</text>
        </> : null}
        {frame >= 1560 && frame < 1860 ? <>
          <rect x="745" y="390" width="430" height="150" rx="28" fill="#fff7df" stroke="#edc66d" strokeWidth="4" />
          <text x="960" y="455" textAnchor="middle" fontSize="32" fontWeight="900" fill="#8d6825">مکث کن و بررسی کن!</text>
          <text x="960" y="505" textAnchor="middle" fontSize="22" fill="#8d6825">همهٔ پاسخ‌ها درست نیستند.</text>
        </> : null}
        {frame >= 1860 ? <>
          <circle cx="960" cy="465" r="105" fill="#fff" stroke="#f1ca68" strokeWidth="9" />
          <path d="M910 465 L947 502 L1018 419" fill="none" stroke="#4b9b75" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        </> : null}
      </svg>

      <div style={{ position: 'absolute', top: 54, left: 64, right: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#496783', fontWeight: 900, fontSize: 24 }}>
        <span style={{ background: '#fff', borderRadius: 999, padding: '12px 24px', boxShadow: '0 6px 24px rgba(48,80,120,.08)' }}>TOONFLOW KIDS</span>
        <span style={{ background: '#fff', borderRadius: 999, padding: '12px 24px', boxShadow: '0 6px 24px rgba(48,80,120,.08)' }}>قسمت ۱ · دنیای هوش مصنوعی</span>
      </div>

      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <g transform={`translate(0 0) scale(${pulse})`} style={{ transformOrigin: '960px 500px' }}>
          <Robot x={960} y={440} active={robotSpeaking} />
        </g>
      </svg>

      <Character kind="boy" name="الکس" x={440} y={270} scale={0.66} action={alexSpeaking ? 'talk' : frame > 1860 ? 'celebrate' : 'idle'} expression={alexSpeaking ? 'curious' : frame > 1860 ? 'excited' : 'happy'} speaking={alexSpeaking} gazeX={robotSpeaking ? 9 : 0} />
      <Character kind="girl" name="لوسیا" x={1480} y={270} scale={0.66} action={luciaSpeaking ? 'talk' : frame > 1860 ? 'celebrate' : 'present'} expression={luciaSpeaking ? 'focused' : 'happy'} speaking={luciaSpeaking} gazeX={robotSpeaking ? -9 : 0} />

      <div style={{ position: 'absolute', left: 90, right: 90, bottom: 46, padding: '24px 44px', borderRadius: 30, background: 'rgba(255,255,255,.97)', border: '3px solid rgba(112,151,190,.25)', boxShadow: '0 16px 42px rgba(43,75,110,.14)', textAlign: 'center', color: '#314f70', fontSize: 32, fontWeight: 800, lineHeight: 1.65, minHeight: 118, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {current.caption}
      </div>
      <div style={{ position: 'absolute', bottom: 18, left: 90, right: 90, height: 7, borderRadius: 99, background: 'rgba(73,112,151,.15)', overflow: 'hidden' }}>
        <div style={{ width: `${(frame / 2250) * 100}%`, height: '100%', background: '#5aa8dc', borderRadius: 99 }} />
      </div>
    </AbsoluteFill>
  );
};
