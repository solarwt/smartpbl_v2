'use client';

import Sidebar from '../../components/Sidebar';
import Banner from '../../components/Banner';
import AiCard from '../../components/AiCard';

const adminCards = [
  {
    icon: '/icons/pbl-admin-casegen.png',
    title: 'Admin 案例生成',
    description: '快速生成PBL教学案例，保障案例资源供给',
    slug: 'casegen',
  },
  {
    icon: '/icons/pbl-admin-group.png',
    title: 'Admin 智能分组',
    description: '根据学生性格与表现，生成协作效率最优小组',
    slug: 'group',
  },
  {
    icon: '/icons/pbl-admin-eval.png',
    title: 'Admin 表达评估',
    description: '基于语音转文字，生成学生学术表达评估报告',
    slug: 'eval',
  },
];

export default function Page() {
  return (
    <main className="flex bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1 min-h-screen">
        <Banner />
        <section className="p-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">🧑‍💼 PBL Admin 智能体</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminCards.map((card, index) => (
              <AiCard key={index} {...card} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}