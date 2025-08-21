'use client';

import Sidebar from '../../components/Sidebar';
import Banner from '../../components/Banner';
import AiCard from '../../components/AiCard';

const cotutorCards = [
  {
    icon: '/icons/pbl-cotutor-guide.png',
    title: 'Cotutor · 引导训练',
    description: '训练教师有效引导表达，增强讨论的聚焦性与启发性',
    slug: 'guide',
  },
  {
    icon: '/icons/pbl-cotutor-case.png',
    title: 'Cotutor · 掌握病案',
    description: '提炼病例要点，生成引导问题与机制图，提升备课效率',
    slug: 'case',
  },
  {
    icon: '/icons/pbl-cotutor-comment.png',
    title: 'Cotutor · 撰写评语',
    description: '根据课堂记录，高效生成系统化、个性化评语初稿',
    slug: 'comment',
  },
];

export default function Page() {
  return (
    <main className="flex bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1 min-h-screen">
        <Banner />
        <section className="p-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">🧑‍🏫 PBL Cotutor 智能体</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cotutorCards.map((card, index) => (
              <AiCard key={index} {...card} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}