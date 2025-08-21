'use client';

import Sidebar from '../../components/Sidebar';
import Banner from '../../components/Banner';
import AiCard from '../../components/AiCard';

const partnerCards = [
  {
    icon: '/icons/pbl-partner-improve.png',
    title: 'Partner · 改善表达',
    description: '模拟典型讨论场景，提升表达逻辑、专业度与流畅性',
    slug: 'improve',
  },
  {
    icon: '/icons/pbl-partner-theme.png',
    title: 'Partner · 主题优化',
    description: '打磨讨论中提出的学习主题，生成高质量探究目标',
    slug: 'theme',
  },
  {
    icon: '/icons/pbl-partner-search.png',
    title: 'Partner · 资料查询',
    description: '主题化检索医学知识库，快速获取权威资料',
    slug: 'search',
  },
];

export default function Page() {
  return (
    <main className="flex bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1 min-h-screen">
        <Banner />
        <section className="p-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">🧑‍🎓 PBL Partner 智能体</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerCards.map((card, index) => (
              <AiCard key={index} {...card} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}