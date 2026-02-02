/**
 * 简单 i18n：英文 (en) / 中文 (zh)
 * 路由策略：/en/ 与 /zh/
 */
export type Lang = 'en' | 'zh';

export const defaultLang: Lang = 'zh';

export const translations = {
  en: {
    nav: {
      hero: 'Home',
      resume: 'Profile',
      experience: 'Internship/Experience',
      projects: 'Side Projects',
    },
    hero: {
      name: 'Wang Yiting',
      slogan: 'Driving Decisions with Data, Reshaping Experience with AI.',
      bio: 'Product manager with experience in tech companies. Focus on user growth, data-driven decisions, and AI-powered products.',
      latestTry: 'Featured Works',
      contact: 'Contact',
    },
    resume: {
      title: 'Profile',
      downloadPdf: 'Download PDF',
      education: 'Education',
      skills: 'Skills',
      honors: 'Honors & Awards',
      campusExperience: 'Campus Experience',
      clickToView: 'Click to view',
    },
    experience: {
      title: 'Experience',
      present: 'Present',
    },
    projects: {
      title: 'Side Projects',
      viewDetail: 'View detail',
    },
    footer: {
      copy: '© {year} Wang Yiting. All rights reserved.',
    },
  },
  zh: {
    nav: {
      hero: '首页',
      resume: '个人概览',
      experience: '实习/工作经历',
      projects: '我的项目',
    },
    hero: {
      name: '王怡婷',
      slogan: '以数据驱动决策，用 AI 重塑体验。',
      bio: '产品经理，曾就职于多家互联网公司。关注用户增长、数据驱动与 AI 产品。',
      latestTry: '精选作品',
      contact: '联系方式',
    },
    resume: {
      title: '个人概览',
      downloadPdf: '下载完整简历PDF',
      education: '教育背景',
      skills: '综合经历',
      honors: '荣誉奖项',
      campusExperience: '校园经历',
      clickToView: '点击查看',
    },
    experience: {
      title: '实习/工作经历',
      present: '至今',
    },
    projects: {
      title: '我的项目',
      viewDetail: '查看详情',
    },
    footer: {
      copy: '© {year} 王怡婷。保留所有权利。',
    },
  },
} as const;

export function t(lang: Lang): (typeof translations)[Lang] {
  return translations[lang] ?? translations.en;
}
