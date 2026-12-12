'use client'

import { cheatVueDevtools } from 'bypass-vue-devtools'
import { useEffect } from 'react'

import { init } from './init'

init()

export const InitInClient = () => {
  useEffect(() => {
    cheatVueDevtools()
    void import('../styles/webfonts').catch(() => {
      // 外部字体不可用时保留系统字体。
    })
  }, [])
  return null
}
