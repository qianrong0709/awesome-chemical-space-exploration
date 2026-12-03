/* Reusable presentation configuration. No paper metadata is duplicated here. */
window.SITE_CONFIG = {
  name: 'Chemical Space Radar',
  dataUrl: 'data/papers.json',
  storageKey: 'chemical-space-radar:saved:v1',
  accent: '#6fdef4',
  themeStorageKey: 'chemical-space-radar:theme:v1',
  defaultTheme: 'abyss',
  themes: {
    ink: { accent: '#b2d4df', label: '观澜 · 古风海色' },
    abyss: { accent: '#6fdef4', label: '溟海 · 深海科技' }
  },
  categories: {
    space_foundations: { en: 'FOUNDATIONS', short: '空间基础', icon: 'compass', color: '#576f85', description: '候选空间如何定义，边界在哪里？' },
    representation_latent: { en: 'REPRESENTATION', short: '表示与潜空间', icon: 'layers', color: '#6d7bd2', description: '距离、表征与可解码性怎样连接？' },
    generation_navigation: { en: 'GENERATION', short: '生成与导航', icon: 'route', color: '#2e718b', description: '如何提出候选，探索新的区域？' },
    target_conditioning: { en: 'CONDITIONING', short: '靶点与功能', icon: 'target', color: '#bc7042', description: '如何让探索响应靶点和功能要求？' },
    synthesis_constraints: { en: 'SYNTHESIS', short: '可合成空间', icon: 'flask', color: '#4c8ea5', description: '哪些结构能够通过反应路径到达？' },
    feedback_search: { en: 'FEEDBACK', short: '反馈与搜索', icon: 'loop', color: '#9b7543', description: '如何利用反馈选择下一批候选？' },
    evaluation_reliability: { en: 'EVALUATION', short: '评价与可靠性', icon: 'chart', color: '#a16b90', description: '什么证据支持更有效的空间探索？' }
  }
};
