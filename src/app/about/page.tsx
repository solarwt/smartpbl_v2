'use client';

import Sidebar from '../../components/Sidebar';

export default function AboutPage() {
  return (
    <main className="flex bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 min-h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 p-10">
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10">
          <h1 className="text-3xl font-extrabold text-blue-700 mb-4">关于 SmartPBL</h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            <strong>SmartPBL</strong> 是一站式医学Problem-based learn(PBL) 智能教学平台，集成三个系列智能体，全面赋能学生、指导教师与管理者，让 PBL 更高效、更有料、更出彩！
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-indigo-100 p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">教学理念</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                我们相信，PBL 不仅是知识的探究，更是思维与沟通的锻炼。AI 只是助手，主角依然是学生与教师。
              </p>
            </div>
            <div className="bg-purple-100 p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-purple-700 mb-2">开发团队</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
              本平台由资深医学 PBL 教学团队运用AI工具打造，赋能PBL各个环节，让 AI 成为教学场景中的深度协同伙伴
              </p>
            </div>
          </div>

          <div className="bg-blue-100 p-6 rounded-xl shadow-sm mb-6">
            <h3 className="text-xl font-bold text-blue-700 mb-2">未来愿景</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              我们希望打造一个“人人可用，人人会用，人人受益”的智能教育生态，让 PBL 成为真正驱动学习的引擎。
            </p>
          </div>

          <p className="text-center text-sm text-gray-400 mt-10">© 2025 SmartPBL 团队出品</p>
        </div>
      </div>
    </main>
  );
}
