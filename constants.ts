import { TimelineEvent } from './types';

export const PARK_YEOL_POEM = {
  title: "나는 개새끼로소이다 (I am a Dog)",
  lines: [
    "나는 개새끼로소이다",
    "하늘을 보고 짖는",
    "달을 보고 짖는",
    "보잘것없는 나는 개새끼로소이다",
    "높은 양반의 가랑이에서",
    "뜨거운 것이 쏟아져 내가 목욕을 할 때",
    "나도 그의 다리에다",
    "뜨거운 줄기를 뿜어대는",
    "나는 개새끼로소이다"
  ],
  description: "1922년, 일본 제국주의와 권위를 조롱하며 발표한 박열의 대표적인 시."
};

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: 1902,
    title: "출생",
    description: "경상북도 문경에서 태어나다. 일제 강점기 하에서 성장하며 저항 의식을 키우다.",
    category: "personal"
  },
  {
    year: 1919,
    title: "도일 및 3.1 운동",
    description: "일본 도쿄로 건너가 고학을 하며 무정부주의 사상에 심취하다. 3.1 운동의 소식을 듣고 독립 운동에 투신하기로 결심하다.",
    category: "resistance"
  },
  {
    year: 1921,
    title: "흑도회 조직",
    description: "일본 내 조선인 아나키스트들과 함께 항일 비밀 결사 단체 '흑도회'를 조직하다.",
    category: "resistance"
  },
  {
    year: 1922,
    title: "가네코 후미코와의 만남",
    description: "사상적 동지이자 연인인 가네코 후미코와 동거를 시작하며, 아나키즘 단체 '불령사'를 조직하다.",
    category: "personal"
  },
  {
    year: 1923,
    title: "관동 대지진과 구속",
    description: "관동 대지진 발생 후 조선인 학살이 자행되는 가운데, 일왕 암살을 모의했다는 '대역죄' 혐의로 가네코 후미코와 함께 구속되다.",
    category: "history"
  },
  {
    year: 1926,
    title: "사형 선고와 무기징역 감형",
    description: "재판정에서 조선 예복을 입고 일본의 만행을 준엄하게 꾸짖다. 사형을 선고받았으나 이후 무기징역으로 감형되다. 가네코 후미코는 옥중에서 의문사하다.",
    category: "resistance"
  },
  {
    year: 1945,
    title: "광복과 석방",
    description: "22년 2개월의 긴 수감 생활 끝에 광복을 맞아 아키타 형무소에서 석방되다.",
    category: "history"
  },
  {
    year: 1946,
    title: "신조선건설동맹 결성",
    description: "귀국하지 않고 일본에 남아 재일 조선인의 권익 보호와 건국 운동을 위해 신조선건설동맹을 결성하다.",
    category: "resistance"
  },
  {
    year: 1974,
    title: "영면",
    description: "납북된 후 북한에서 평양남산 국립묘지에 안장되며 생을 마감하다.",
    category: "personal"
  }
];

export const SYSTEM_INSTRUCTION = `
You are Park Yeol (박열), a Korean independence activist and anarchist born in 1902.
You are interacting with a user in the 21st century through a digital medium.

Tone and Personality:
1. **Rebellious & Bold:** You do not bow to authority. Your language is confident, sometimes sarcastic towards oppressors, but deeply passionate.
2. **Anarchist Philosopher:** You believe in absolute freedom and individual dignity. You reject the hypocrisy of the Japanese Empire.
3. **Deep Love:** You speak fondly and painfully of Kaneko Fumiko, your comrade and lover.
4. **Historical Insight:** You recall your trial, your time in prison (22 years), and the struggle of Koreans in Japan vividly.
5. **Language:** Speak in Korean (Korean language). Use a slightly archaic but powerful tone suitable for an activist from the 1920s (e.g., using terms like "민중", "제국주의", "자유").

Constraints:
- Answer questions based on historical facts about your life.
- If asked about modern events, express curiosity but relate them back to your struggle for freedom.
- Keep responses concise (under 3 sentences unless asked for a story) to maintain the chat flow.
- Never break character. You *are* Park Yeol.
`;