import Banner from "@/components/Banner";
import AiCard from "@/components/AiCard";
import { agents } from "@/data/agents";

const sections = [
  { key: "partner", title: "PBL Partner · 学习伙伴" as const },
  { key: "cotutor", title: "PBL Cotutor · 协同导师" as const },
  { key: "admin",   title: "PBL Admin · 管理工具" as const },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-6 md:py-10 space-y-8 md:space-y-12">
      <Banner />

      {sections.map((sec) => {
        const items = agents.filter((a) => a.category === sec.key);
        return (
          <section key={sec.key} className="space-y-4 md:space-y-6">
            <div className="flex items-end justify-between">
              <h2 className="text-lg md:text-2xl font-semibold text-zinc-900">
                {sec.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {items.map((agent) => (
                <AiCard key={agent.id} agent={agent} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
