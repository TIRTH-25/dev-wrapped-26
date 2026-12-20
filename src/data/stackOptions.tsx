'use client';

import type { IconType } from 'react-icons';
import {
  SiAngular,
  SiC,
  SiCss,
  SiDart,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGitlab,
  SiGnubash,
  SiGo,
  SiGooglecloud,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJupyter,
  SiKotlin,
  SiKubernetes,
  SiLinux,
  SiLua,
  SiMongodb,
  SiMysql,
  SiNeovim,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiPerl,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiR,
  SiReact,
  SiRedis,
  SiRuby,
  SiRust,
  SiSass,
  SiScala,
  SiSpringboot,
  SiSupabase,
  SiSvelte,
  SiSwift,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVuedotjs,
} from 'react-icons/si';
import {
  FaAws,
  FaCode,
  FaCube,
  FaDatabase,
  FaJava,
  FaMicrosoft,
  FaSlack,
  FaTerminal,
} from 'react-icons/fa';
import { TbBrandCpp, TbBrandCSharp, TbBrandOpenai } from 'react-icons/tb';

export interface StackOption {
  name: string;
  category: 'App' | 'Lang';
  icon: IconType;
  color: string;
}

export const TOOL_OPTIONS: StackOption[] = [
  // Editors & Terminal
  { name: 'VS Code', category: 'App', icon: FaCode, color: '#007ACC' },
  { name: 'Cursor', category: 'App', icon: FaTerminal, color: '#FFFFFF' },
  { name: 'Neovim', category: 'App', icon: SiNeovim, color: '#57A143' },
  { name: 'Linux', category: 'App', icon: SiLinux, color: '#FCC624' },

  // Version Control & CI/CD
  { name: 'Git', category: 'App', icon: SiGit, color: '#F05032' },
  { name: 'GitHub', category: 'App', icon: SiGithub, color: '#FFFFFF' },
  { name: 'GitLab', category: 'App', icon: SiGitlab, color: '#FC6D26' },
  { name: 'GitHub Actions', category: 'App', icon: SiGithubactions, color: '#2088FF' },

  // Frontend & Mobile Frameworks
  { name: 'React', category: 'App', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', category: 'App', icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'Tailwind', category: 'App', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Vite', category: 'App', icon: SiVite, color: '#646CFF' },
  { name: 'Angular', category: 'App', icon: SiAngular, color: '#DD0031' },
  { name: 'Svelte', category: 'App', icon: SiSvelte, color: '#FF3E00' },
  { name: 'Flutter', category: 'App', icon: SiFlutter, color: '#02569B' },

  // Backend & APIs
  { name: 'Node.js', category: 'App', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'Express', category: 'App', icon: SiExpress, color: '#FFFFFF' },
  { name: 'FastAPI', category: 'App', icon: SiFastapi, color: '#009688' },
  { name: 'Django', category: 'App', icon: SiDjango, color: '#092E20' },
  { name: 'Flask', category: 'App', icon: SiFlask, color: '#FFFFFF' },
  { name: 'Spring Boot', category: 'App', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'GraphQL', category: 'App', icon: SiGraphql, color: '#E10098' },
  { name: 'Postman', category: 'App', icon: SiPostman, color: '#FF6C37' },

  // Databases & BaaS
  { name: 'PostgreSQL', category: 'App', icon: SiPostgresql, color: '#4169E1' },
  { name: 'MySQL', category: 'App', icon: SiMysql, color: '#4479A1' },
  { name: 'MongoDB', category: 'App', icon: SiMongodb, color: '#47A248' },
  { name: 'Redis', category: 'App', icon: SiRedis, color: '#DC382D' },
  { name: 'Prisma', category: 'App', icon: SiPrisma, color: '#FFFFFF' },
  { name: 'Supabase', category: 'App', icon: SiSupabase, color: '#3ECF8E' },
  { name: 'Firebase', category: 'App', icon: SiFirebase, color: '#FFCA28' },

  // Cloud & DevOps
  { name: 'Docker', category: 'App', icon: SiDocker, color: '#2496ED' },
  { name: 'Kubernetes', category: 'App', icon: SiKubernetes, color: '#326CE5' },
  { name: 'AWS', category: 'App', icon: FaAws, color: '#FF9900' },
  { name: 'GCP', category: 'App', icon: SiGooglecloud, color: '#4285F4' },
  { name: 'Vercel', category: 'App', icon: SiVercel, color: '#FFFFFF' },
  { name: 'Netlify', category: 'App', icon: SiNetlify, color: '#00C7B7' },
  { name: 'Terraform', category: 'App', icon: SiTerraform, color: '#7B42BC' },

  // AI, Design & Collaboration
  { name: 'Figma', category: 'App', icon: SiFigma, color: '#F24E1E' },
  { name: 'Notion', category: 'App', icon: SiNotion, color: '#FFFFFF' },
  { name: 'Jira', category: 'App', icon: SiJira, color: '#0052CC' },
  { name: 'Slack', category: 'App', icon: FaSlack, color: '#E01E5A' },
  { name: 'Teams', category: 'App', icon: FaMicrosoft, color: '#6264A7' },
{ name: 'OpenAI', category: 'App', icon: TbBrandOpenai, color: '#FFFFFF' },
];

export const LANGUAGE_OPTIONS: StackOption[] = [
  { name: 'C', category: 'Lang', icon: SiC, color: '#A8B9CC' },
  { name: 'C++', category: 'Lang', icon: TbBrandCpp, color: '#00599C' },
  { name: 'C#', category: 'Lang', icon: TbBrandCSharp, color: '#68217A' },
  { name: 'HTML', category: 'Lang', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', category: 'Lang', icon: SiCss, color: '#1572B6' },
  { name: 'SCSS', category: 'Lang', icon: SiSass, color: '#CC6699' },
  { name: 'TypeScript', category: 'Lang', icon: SiTypescript, color: '#3178C6' },
  { name: 'JavaScript', category: 'Lang', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Python', category: 'Lang', icon: SiPython, color: '#3776AB' },
  { name: 'Go', category: 'Lang', icon: SiGo, color: '#00ADD8' },
  { name: 'Rust', category: 'Lang', icon: SiRust, color: '#DEA584' },
  { name: 'Java', category: 'Lang', icon: FaJava, color: '#ED8B00' },
  { name: 'SQL', category: 'Lang', icon: FaDatabase, color: '#38BDF8' },
  { name: 'Shell', category: 'Lang', icon: SiGnubash, color: '#4EAA25' },
  { name: 'PHP', category: 'Lang', icon: SiPhp, color: '#777BB4' },
  { name: 'Ruby', category: 'Lang', icon: SiRuby, color: '#CC342D' },
  { name: 'Swift', category: 'Lang', icon: SiSwift, color: '#F05138' },
  { name: 'Kotlin', category: 'Lang', icon: SiKotlin, color: '#7F52FF' },
  { name: 'Dart', category: 'Lang', icon: SiDart, color: '#0175C2' },
  { name: 'Scala', category: 'Lang', icon: SiScala, color: '#DC322F' },
  { name: 'Vue', category: 'Lang', icon: SiVuedotjs, color: '#4FC08D' },
  { name: 'Svelte', category: 'Lang', icon: SiSvelte, color: '#FF3E00' },
  { name: 'Jupyter Notebook', category: 'Lang', icon: SiJupyter, color: '#F37626' },
  { name: 'R', category: 'Lang', icon: SiR, color: '#276DC3' },
  { name: 'Perl', category: 'Lang', icon: SiPerl, color: '#39457E' },
  { name: 'Lua', category: 'Lang', icon: SiLua, color: '#2C2D72' },
  { name: 'Makefile', category: 'Lang', icon: FaTerminal, color: '#9CA3AF' },
  { name: 'Assembly', category: 'Lang', icon: FaTerminal, color: '#6E4C13' },
  { name: 'OpenSCAD', category: 'Lang', icon: FaCube, color: '#F9D72C' },
];

const LANG_ALIASES: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  cpp: 'c++',
  csharp: 'c#',
  bash: 'shell',
  sh: 'shell',
  zsh: 'shell',
  sass: 'scss',
  html5: 'html',
  css3: 'css',
  jupyter: 'jupyter notebook',
  golang: 'go',
  postgres: 'sql',
  postgresql: 'sql',
  mysql: 'sql',
  plsql: 'sql',
  dockerfile: 'shell',
};

const TOOL_ALIASES: Record<string, string> = {
  vscode: 'vs code',
  'visual studio code': 'vs code',
  nextjs: 'next.js',
  nodejs: 'node.js',
  tailwindcss: 'tailwind',
  'tailwind css': 'tailwind',
  expressjs: 'express',
  postgres: 'postgresql',
  k8s: 'kubernetes',
  'amazon web services': 'aws',
  'google cloud': 'gcp',
  'google cloud platform': 'gcp',
  springboot: 'spring boot',
  'chat gpt': 'openai',
  chatgpt: 'openai',
};

export function getToolOption(name: string): StackOption {
  const key = name.trim().toLowerCase();
  const normalized = TOOL_ALIASES[key] ?? key;
  return (
    TOOL_OPTIONS.find((t) => t.name.toLowerCase() === normalized) ?? {
      name,
      category: 'App',
      icon: FaCode,
      color: '#A1A1AA',
    }
  );
}

export function getLanguageOption(name: string): StackOption {
  const key = name.trim().toLowerCase();
  const normalized = LANG_ALIASES[key] ?? key;
  return (
    LANGUAGE_OPTIONS.find((l) => l.name.toLowerCase() === normalized) ?? {
      name,
      category: 'Lang',
      icon: FaCode,
      color: '#A1A1AA',
    }
  );
}