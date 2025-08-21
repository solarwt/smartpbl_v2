'use client'

import { useEffect } from 'react'

interface CozeChatProps {
  botId: string
  token: string
}

export default function CozeChat({ botId, token }: CozeChatProps) {
  useEffect(() => {
    // 等待 SDK 加载完成再初始化聊天窗口
    const checkAndInit = () => {
      if ((window as any).CozeWebSDK) {
        new (window as any).CozeWebSDK.WebChatClient({
          config: {
            bot_id: botId,
            mode: 'invisible', // ✅ 隐藏右下角启动器
          },
          componentProps: {
            title: 'SmartPBL智能体',
            showLauncher: false, // ✅ 不显示默认按钮
          },
          auth: {
            type: 'token',
            token,
            onRefreshToken: () => token,
          },
        })
      } else {
        // ⏳ SDK 还没加载好？继续等 100ms 后重试
        setTimeout(checkAndInit, 100)
      }
    }

    checkAndInit()
  }, [botId, token])

  return null
}
