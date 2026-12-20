import { create } from "zustand";
import { DataSource, StatItem, WrapData, WrapPersona } from "@/types/wrap";

interface GitHubPayload {
  name: string;
  handle: string;
  avatarUrl: string;
  company: string;
  topLanguages: string[];
  stats: StatItem[];
}

interface WrapStore {
  data: WrapData;
  setPersonaType: (personaType: WrapPersona) => void;
  setDataSource: (dataSource: DataSource) => void;
  updateField: <K extends keyof WrapData>(key: K, value: WrapData[K]) => void;
  updateStat: (id: string, value: string) => void;
  toggleLanguage: (lang: string) => void;
  toggleTool: (tool: string) => void;
  applyGitHubData: (payload: GitHubPayload) => void;
  reset: () => void;
}

const DEFAULT_ROLES: Record<WrapPersona, string> = {
  developer: "Full-Stack Developer",
  student: "Student",
  "open-source": "Open Source Contributor",
};

const DEFAULT_TAGLINES: Record<WrapPersona, string> = {
  developer: "Code, Coffee, and Deploys",
  student: "DSA, Late Nights, and Tutorials",
  "open-source": "Commits, PRs, and Releases",
};

const DEFAULT_STATS: Record<WrapPersona, StatItem[]> = {
  developer: [
    { id: "loc", label: "Lines of Code", value: "30k+" },
    { id: "commits", label: "Commits", value: "480+" },
    { id: "bugs", label: "Bugs Fixed", value: "143" },
    { id: "projects", label: "Projects Shipped", value: "12+" },
    { id: "hours", label: "Hours Coded", value: "1,200+" },
    { id: "coffee", label: "Coffees Consumed", value: "500+" },
  ],
  student: [
    { id: "courses", label: "Courses Completed", value: "8" },
    { id: "dsa", label: "DSA Problems", value: "250+" },
    { id: "hackathons", label: "Hackathons", value: "4" },
    { id: "projects", label: "Projects Built", value: "9" },
    { id: "hours", label: "Study Hours", value: "950+" },
    { id: "cgpa", label: "Semester Focus", value: "A+" },
  ],
  "open-source": [
    { id: "total", label: "Contributions", value: "1,420" },
    { id: "commits", label: "Commits", value: "840+" },
    { id: "prs", label: "Pull Requests", value: "64" },
    { id: "streak", label: "Longest Streak", value: "45d" },
    { id: "stars", label: "Total Stars", value: "120+" },
    { id: "repos", label: "Repos Created", value: "14" },
  ],
};

const INITIAL_DATA: WrapData = {
  personaType: "developer",
  dataSource: "manual",
  name: "",
  handle: "@developer",
  role: DEFAULT_ROLES.developer,
  companyOrCollege: "",
  persona: "Sharma Ji Ka Dev",
  avatarUrl: "",
  polaroidUrl: "",
  polaroidCaption: "",
  customBgUrl: "",
  bgOpacity: 0.35,
  theme: "obsidian",
  stats: DEFAULT_STATS.developer,
  languages: ["TypeScript", "Python", "JavaScript"],
  tools: ["VS Code", "Git", "Postman"],
  tagline: DEFAULT_TAGLINES.developer,
};

export const useWrapStore = create<WrapStore>((set) => ({
  data: INITIAL_DATA,

  setPersonaType: (personaType) =>
    set((state) => {
      const currentById = new Map(
        state.data.stats.map((s) => [s.id, s.value])
      );

      // Carry over any matching stat values when GitHub data is active
      const nextStats = DEFAULT_STATS[personaType].map((stat) => ({
        ...stat,
        value:
          state.data.dataSource === "github" && currentById.has(stat.id)
            ? currentById.get(stat.id)!
            : stat.value,
      }));

      const isDefaultTagline =
        !state.data.tagline ||
        Object.values(DEFAULT_TAGLINES).includes(state.data.tagline);

      return {
        data: {
          ...state.data,
          personaType,
          stats: nextStats,
          // Keep custom/GitHub role if they already fetched data
          role:
            state.data.dataSource === "github"
              ? state.data.role
              : DEFAULT_ROLES[personaType],
          tagline: isDefaultTagline
            ? DEFAULT_TAGLINES[personaType]
            : state.data.tagline,
        },
      };
    }),

  setDataSource: (dataSource) =>
    set((state) => ({
      data: {
        ...state.data,
        dataSource,
      },
    })),

  updateField: (key, value) =>
    set((state) => ({
      data: { ...state.data, [key]: value },
    })),

  updateStat: (id, value) =>
    set((state) => ({
      data: {
        ...state.data,
        stats: state.data.stats.map((s) => (s.id === id ? { ...s, value } : s)),
      },
    })),

  toggleLanguage: (lang) =>
    set((state) => {
      const exists = state.data.languages.includes(lang);
      const next = exists
        ? state.data.languages.filter((l) => l !== lang)
        : [...state.data.languages, lang].slice(0, 4);
      return { data: { ...state.data, languages: next } };
    }),

  toggleTool: (tool) =>
    set((state) => {
      const exists = state.data.tools.includes(tool);
      const next = exists
        ? state.data.tools.filter((t) => t !== tool)
        : [...state.data.tools, tool].slice(0, 4);
      return { data: { ...state.data, tools: next } };
    }),

  applyGitHubData: (payload) =>
    set((state) => ({
      data: {
        ...state.data,
        dataSource: "github",
        name: payload.name,
        handle: payload.handle,
        avatarUrl: payload.avatarUrl,
        customBgUrl: "",
        companyOrCollege: payload.company || state.data.companyOrCollege,
        languages: payload.topLanguages.length
          ? payload.topLanguages
          : state.data.languages,
        stats: payload.stats,
      },
    })),

  reset: () => set({ data: INITIAL_DATA }),
}));