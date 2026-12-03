/* Reusable presentation configuration. No paper metadata is duplicated here. */
window.SITE_CONFIG = {
  name: 'Chemical Space Radar',
  dataUrl: 'data/papers.json?v=20261203-4',
  storageKey: 'chemical-space-radar:saved:v1',
  accent: '#6fdef4',
  categories: {
    space_foundations: { label_en: "Space definitions and boundaries", short_en: "Foundations", description_en: "How is the candidate space defined, and where are its boundaries?", en: 'FOUNDATIONS', short: '空间基础', icon: 'compass', color: '#576f85', description: '候选空间如何定义，边界在哪里？' },
    representation_latent: { label_en: "Representations and latent spaces", short_en: "Representation", description_en: "How do distance, representation and decodability connect?", en: 'REPRESENTATION', short: '表示与潜空间', icon: 'layers', color: '#6d7bd2', description: '距离、表征与可解码性怎样连接？' },
    generation_navigation: { label_en: "Generation and navigation", short_en: "Generation", description_en: "How are candidates proposed and new regions explored?", en: 'GENERATION', short: '生成与导航', icon: 'route', color: '#2e718b', description: '如何提出候选，探索新的区域？' },
    target_conditioning: { label_en: "Target and function conditioning", short_en: "Target conditioning", description_en: "How does exploration respond to target and functional requirements?", en: 'CONDITIONING', short: '靶点与功能', icon: 'target', color: '#bc7042', description: '如何让探索响应靶点和功能要求？' },
    synthesis_constraints: { label_en: "Synthesizable spaces", short_en: "Synthesis", description_en: "Which structures can be reached through synthetic pathways?", en: 'SYNTHESIS', short: '可合成空间', icon: 'flask', color: '#4c8ea5', description: '哪些结构能够通过反应路径到达？' },
    feedback_search: { label_en: "Feedback and iterative search", short_en: "Feedback", description_en: "How does feedback guide the next round of candidates?", en: 'FEEDBACK', short: '反馈与搜索', icon: 'loop', color: '#9b7543', description: '如何利用反馈选择下一批候选？' },
    evaluation_reliability: { label_en: "Evaluation and reliability", short_en: "Evaluation", description_en: "What evidence supports more effective chemical-space exploration?", en: 'EVALUATION', short: '评价与可靠性', icon: 'chart', color: '#a16b90', description: '什么证据支持更有效的空间探索？' }
  }
};
