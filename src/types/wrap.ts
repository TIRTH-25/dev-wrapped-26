export type WrapPersona = 'developer' | 'student' | 'open-source';

export type DataSource = 'manual' | 'github';

export type ThemeId = 'obsidian' | 'midnight' | 'emerald' | 'sunset';

export interface StatItem {
  id: string;
  label: string;
  value: string;
}

export interface WrapData {
  personaType: WrapPersona;
  dataSource: DataSource;
  name: string;
  handle: string;
  role: string;
  companyOrCollege: string;
  persona: string;
  avatarUrl: string;
  polaroidUrl: string;
  polaroidCaption: string;
  customBgUrl: string;
  bgOpacity: number;
  theme: ThemeId;
  stats: StatItem[];
  languages: string[];
  tools: string[];
}