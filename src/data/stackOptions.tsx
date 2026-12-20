'use client';

import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiFigma,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGo,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiPostman,
  SiPython,
  SiReact,
  SiRust,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { FaCode, FaDatabase, FaJava, FaMicrosoft, FaSlack } from 'react-icons/fa';
import { TbBrandCpp, TbBrandCSharp } from 'react-icons/tb';

export interface StackOption {
  name: string;
  category: 'App' | 'Lang';
  icon: IconType;
  color: string;
}

export const TOOL_OPTIONS: StackOption[] = [
  { name: 'VS Code', category: 'App', icon: FaCode, color: '#007ACC' },
  { name: 'Git', category: 'App', icon: SiGit, color: '#F05032' },
  { name: 'GitHub', category: 'App', icon: SiGithub, color: '#FFFFFF' },
  { name: 'GitLab', category: 'App', icon: SiGitlab, color: '#FC6D26' },
  { name: 'Postman', category: 'App', icon: SiPostman, color: '#FF6C37' },
  { name: 'Figma', category: 'App', icon: SiFigma, color: '#F24E1E' },
  { name: 'Notion', category: 'App', icon: SiNotion, color: '#FFFFFF' },
  { name: 'Slack', category: 'App', icon: FaSlack, color: '#E01E5A' },
  { name: 'Teams', category: 'App', icon: FaMicrosoft, color: '#6264A7' },
  { name: 'Docker', category: 'App', icon: SiDocker, color: '#2496ED' },
  { name: 'React', category: 'App', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', category: 'App', icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'Tailwind', category: 'App', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js', category: 'App', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'MongoDB', category: 'App', icon: SiMongodb, color: '#47A248' },
];

export const LANGUAGE_OPTIONS: StackOption[] = [
  { name: 'HTML', category: 'Lang', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', category: 'Lang', icon: SiCss, color: '#1572B6' },
  { name: 'TypeScript', category: 'Lang', icon: SiTypescript, color: '#3178C6' },
  { name: 'JavaScript', category: 'Lang', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Python', category: 'Lang', icon: SiPython, color: '#3776AB' },
  { name: 'Go', category: 'Lang', icon: SiGo, color: '#00ADD8' },
  { name: 'Rust', category: 'Lang', icon: SiRust, color: '#DEA584' },
  { name: 'C++', category: 'Lang', icon: TbBrandCpp, color: '#00599C' },
  { name: 'C#', category: 'Lang', icon: TbBrandCSharp, color: '#68217A' },
  { name: 'Java', category: 'Lang', icon: FaJava, color: '#ED8B00' },
  { name: 'SQL', category: 'Lang', icon: FaDatabase, color: '#38BDF8' },
];

export function getToolOption(name: string): StackOption {
  return (
    TOOL_OPTIONS.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? {
      name,
      category: 'App',
      icon: FaCode,
      color: '#A1A1AA',
    }
  );
}

export function getLanguageOption(name: string): StackOption {
  return (
    LANGUAGE_OPTIONS.find((l) => l.name.toLowerCase() === name.toLowerCase()) ?? {
      name,
      category: 'Lang',
      icon: FaCode,
      color: '#A1A1AA',
    }
  );
}