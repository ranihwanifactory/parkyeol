export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  category: 'resistance' | 'personal' | 'history';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}

export enum Section {
  HERO = 'HERO',
  BIOGRAPHY = 'BIOGRAPHY',
  POEM = 'POEM',
  CHAT = 'CHAT',
}