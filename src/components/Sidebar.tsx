'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { label: '全部智能体', icon: '🎯', href: '/' },
    '__divider__',
    { label: 'PBL Partner', icon: '🧑‍🎓', href: '/partner' },
    { label: 'PBL Cotutor', icon: '👨‍🏫', href: '/cotutor' },
    { label: 'PBL Admin', icon: '🧑‍💼', href: '/admin' },
    '__divider__',
    { label: '关于我们', icon: '📖', href: '/about' },
  ]

  return (
    <aside className="w-64 h-screen bg-white shadow-xl fixed left-0 top-0 p-6 flex flex-col gap-6 border-r border-gray-200">
      {/* Logo */}
      <Link href="/" className="block w-fit">
        <Image
          src="/logo.png"
          alt="SmartPBL Logo"
          width={200}
          height={48}
          priority
          className="mt-[-4px] mb-1 cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-90"
        />
      </Link>

      {/* 菜单导航 */}
      <nav className="flex flex-col gap-3 text-[17px] font-medium">
        {navItems.map((item, index) =>
          item === '__divider__' ? (
            <hr key={`divider-${index}`} className="border-t border-gray-200 my-1" />
          ) : (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-all duration-200
                ${pathname === item.href
                  ? 'text-violet-600 bg-violet-50 font-semibold'
                  : 'text-gray-700 hover:text-purple-600 hover:bg-purple-100 hover:scale-[1.01]'}`}
              >
                {/* 图标加大 + 防止压缩变形 */}
                <span className="text-xl shrink-0">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </Link>
          )
        )}
      </nav>
    </aside>
  )
}
