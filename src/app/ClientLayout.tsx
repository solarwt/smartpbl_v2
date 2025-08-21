'use client'

import { useEffect } from 'react'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const existing = document.querySelector('script[src*="coze.cn"]');
    if (!existing) {
      const script = document.createElement('script')
      script.src = 'https://lf-cdn.coze.cn/obj/unpkg/flow-platform/chat-app-sdk/1.2.0-beta.6/libs/cn/index.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return <>{children}</>
}
