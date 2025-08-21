import type { Agent } from "@/components/AiCard";

export const agents: Agent[] = [
  // Partner
  {
    id: "partner-improve",
    title: "表达改进 · Partner",
    subtitle: "模拟讨论 × 逐轮打磨表达",
    icon: "/icons/pbl-partner-improve.png",
    href: "https://smartpbl.cn/partner/improve", // 示例
    category: "partner",
    badge: "Beta",
  },
  {
    id: "partner-theme",
    title: "主题优化 · Partner",
    subtitle: "生成高质量探究目标",
    icon: "/icons/pbl-partner-theme.png",
    href: "https://smartpbl.cn/partner/theme",
    category: "partner",
  },
  {
    id: "partner-search",
    title: "资料查询 · Partner",
    subtitle: "主题化检索医学知识库",
    icon: "/icons/pbl-partner-search.png",
    href: "https://smartpbl.cn/partner/search",
    category: "partner",
  },

  // Cotutor
  {
    id: "cotutor-guide",
    title: "引导训练 · Cotutor",
    subtitle: "训练教师的引导策略",
    icon: "/icons/pbl-cotutor-guide.png",
    href: "https://smartpbl.cn/cotutor/guide",
    category: "cotutor",
  },
  {
    id: "cotutor-case",
    title: "掌握病案 · Cotutor",
    subtitle: "提炼要点 & 引导问题",
    icon: "/icons/pbl-cotutor-case.png",
    href: "https://smartpbl.cn/cotutor/case",
    category: "cotutor",
  },
  {
    id: "cotutor-comment",
    title: "撰写评语 · Cotutor",
    subtitle: "从课堂记录生成评语初稿",
    icon: "/icons/pbl-cotutor-comment.png",
    href: "https://smartpbl.cn/cotutor/comment",
    category: "cotutor",
  },

  // Admin
  {
    id: "admin-casegen",
    title: "案例生成 · Admin",
    subtitle: "快速生成 PBL 教学案例",
    icon: "/icons/pbl-admin-casegen.png",
    href: "https://smartpbl.cn/admin/casegen",
    category: "admin",
  },
  {
    id: "admin-group",
    title: "智能分组 · Admin",
    subtitle: "基于学生特点优化分组",
    icon: "/icons/pbl-admin-group.png",
    href: "https://smartpbl.cn/admin/group",
    category: "admin",
  },
  {
    id: "admin-eval",
    title: "表达评估 · Admin",
    subtitle: "生成学术表达评估报告",
    icon: "/icons/pbl-admin-eval.png",
    href: "https://smartpbl.cn/admin/eval",
    category: "admin",
  },
];
