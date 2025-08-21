'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Sidebar from '@/components/Sidebar'
import CozeChat from '@/components/CozeChat'

const aiData: Record<string, {
  title: string
  icon: string
  why: string
  what: string
  how: string
  botId: string
  webLink: string
}> = {
  improve: {
    title: 'PBL Partner · 改善表达',
    icon: '/icons/pbl-partner.svg',
    why: '在PBL讨论中，学生的表达常有逻辑不清、术语不当或表达不畅等问题，影响讨论效率和学习深度。',
    what: '本工具模拟七类典型PBL讨论场景，学生尝试表达后，AI立即提供逻辑性、专业性、流畅度三个维度的反馈，并给出更优范例，助力表达能力持续提升。',
    how: '选择讨论场景，根据提示尝试表达，即可获得智能反馈。',
    botId: '7479691499027496975',
    webLink: 'https://doubao.com/bot/7ssFVxVc'
  },
  theme: {
    title: 'PBL Partner · 主题优化',
    icon: '/icons/pbl-partner.svg',
    why: '学生最初提出的学习主题往往宽泛模糊，缺乏聚焦。本工具可逐步优化主题表达，提升学习主题的专业性与探索价值。',
    what: '该智能体可对学习主题的初稿进行评估并给出改进建议，最终输出更清晰和聚焦的学习主题。',
    how: '将你原始学习主题表达输入对话框，AI将为您进行多轮优化。',
    botId: '7479725023654559784',
    webLink: 'https://doubao.com/bot/wynhTTve'
  },
  search: {
    title: 'PBL Partner · 资料查询',
    icon: '/icons/pbl-partner.svg',
    why: '同一学习主题可能分散于多部经典教材和专著中，查找资料费时费力。本智能体可根据关键词快速获取权威医学资源。',
    what: '可依据PBL主题学习需求，一键查询多种教材、指南、综述等高质量资料来源。',
    how: '输入你要查询的关键词或问题，系统将自动返回匹配资源，并附带详细出处。',
    botId: '7480440209747460150',
    webLink: 'https://doubao.com/bot/svBuH9YP'
  },
  guide: {
    title: 'PBL Cotutor · 引导训练',
    icon: '/icons/pbl-cotutor-guide.png',
    why: '导师在引导学生表达时，表达不当易打击信心，话语模糊则难以激发深度。',
    what: '该智能体模拟PBL中七类需要引导的典型场景，为导师提供专业、温和且具引导力的表达训练。',
    how: '选择具体场景，尝试表达，即可获得个性化反馈与优秀表达示范。',
    botId: '7475193324563890210',
    webLink: 'https://doubao.com/bot/qFfWgPDJ'
  },
  case: {
    title: 'PBL Cotutor · 掌握病案',
    icon: '/icons/pbl-cotutor-case.png',
    why: '导师在备课时需要厘清病案要点，把握发病机制、设计引导问题，准备时间长，效率低。',
    what: '该工具可一键生成病案要点、关键引导问题与机制图，助力导师高效掌握案例。',
    how: '输入教学病案内容，即可自动获得要点汇总与引导建议。',
    botId: '7475174771001868342',
    webLink: 'https://doubao.com/bot/TpSnPwuW'
  },
  comment: {
    title: 'PBL Cotutor · 撰写评语',
    icon: '/icons/pbl-cotutor-comment.png',
    why: '导师课后评语撰写工作量大，容易流于表面化，个性反馈不足。',
    what: '该工具可根据导师课堂记录等信息生成结构清晰、内容精当的个性化评语初稿，提高教师工作效率。',
    how: '简要填写课堂观察记录，即可获得系统化、个性化的评语草稿。',
    botId: '7475290056568651815',
    webLink: 'https://doubao.com/bot/TU3sfQ9u'
  },
  casegen: {
    title: 'PBL Admin · 案例生成',
    icon: '/icons/pbl-admin-casegen.png',
    why: 'PBL教学需要持续更新和扩展案例库，但撰写教学病案耗时耗力。',
    what: '该工具支持通过关键词、诊断名称等信息快速生成PBL教学案例初稿，为撰写者打磨案例奠定基础。',
    how: '输入关键词或教学主题，即可生成结构完整的四幕教学病案。',
    botId: '7494194889006366739',
    webLink: 'https://doubao.com/bot/O5cI83Xv'
  },
  group: {
    title: 'PBL Admin · 智能分组',
    icon: '/icons/pbl-admin-group.png',
    why: '小组成员的个性构成对学习效果影响明显，合理分组可提升合作氛围与学习产出。',
    what: '该工具结合学生性格与过往表现，高效生成协作潜力最优分组方案。',
    how: '上传学生列表（含个性特征与既往表现），即可获得分组建议。',
    botId: '7494198135217274931',
    webLink: 'https://doubao.com/bot/QTp8qPG9'
  },
  eval: {
    title: 'PBL Admin · 表达评估',
    icon: '/icons/pbl-admin-eval.png',
    why: '学生表达的评价常依赖教师主观印象，难以实现量化评估，不利于对学生的个性化反馈。',
    what: '本工具能分析课堂表达的语音转写记录，量化学生表达在逻辑性、专业性与参与度上的表现。',
    how: '上传语音转写文本，可生成学生表达的量化评估报告。',
    botId: '7494199804214853643',
    webLink: 'https://doubao.com/bot/V6ItFR5s'
  }
}

export default function ToolPage() {
  const { slug } = useParams()
  const tool = aiData[slug as string]

  if (!tool) {
    return <div className="p-10 text-red-600 font-bold">未找到该智能体</div>
  }

  return (
    <main className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <div className="ml-64 flex flex-1 px-10 py-12 gap-12 items-start">
        {/* 中央卡片 */}
        <div className="flex-1 flex flex-col items-center justify-start mt-1">

          <Image
            src={`/cards/pbl-${slug}.jpg`}
            alt={`${tool.title} 分享卡片`}
            width={600}
            height={450}
            className="rounded-xl shadow-lg mb-8"
          />
          
          <div className="max-w-xl w-full">
            <CozeChat
              botId={tool.botId}
              token="pat_DujYSZtcVm01pvy99j21Uy6W4nv0pAK11ajQY4Fe5mhjCRVLGEgf9SkcEWHKWFZc"
            />
          </div>
        </div>

        {/* 右侧说明栏 */}
        <aside className="w-[420px] bg-[#f5f3ff] rounded-xl shadow border border-gray-200 px-6 py-6 space-y-4 text-[17px] leading-relaxed text-gray-800">

          {/* 返回链接 */}
          <div className="text-purple-600 text-sm font-semibold mb-5">
            🏠 <Link href="/" className="hover:underline">返回首页</Link>
          </div>

          {/* 标题 */}
          <h2 className="text-xl font-bold text-blue-800">{tool.title}</h2>

          {/* Why / What / How */}
          <div className="space-y-3">
            <p><strong>Why：</strong>{tool.why}</p>
            <p><strong>What：</strong>{tool.what}</p>
            <p><strong>How：</strong>{tool.how}</p>
          </div>

          {/* 分割线 */}
          <hr className="my-4 border-dashed" />

          {/* 使用方式（并排） */}
          <div>
            <h3 className="text-base font-semibold text-blue-700 mb-3">🚀 开始使用智能体</h3>
            <div className="flex flex-col gap-3 text-base font-medium">
              <div className="flex gap-3 items-start">
                <span className="text-xl">👉</span>
                <Link
                  href={tool.webLink}
                  target="_blank"
                  className="text-purple-600 font-medium hover:underline"
                >
                  点击跳转至豆包网页版使用
                </Link>
              </div>

              <div className="flex gap-3 items-start">
                <span className="text-xl">👈</span>
                <span>扫码左侧二维码在豆包 App 中使用</span>
              </div>

              <div className="flex gap-3 items-start">
                <span className="text-xl">👇</span>
                <span>
                  点击下方图标
                  <Image
                    src="/icons/coze-ball.png"
                    alt="coze图标"
                    width={20}
                    height={20}
                    className="inline-block mx-1"
                  />
                  在公共通道中试用智能体<br />
                  <span className="text-[15px] text-gray-500">
                    （推荐清空历史内容，体验全新对话）
                  </span>
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
