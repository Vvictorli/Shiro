'use client'

import type { CSSProperties } from 'react'
import { useEffect, useRef, useState } from 'react'

import { useAppConfigSelector } from '~/providers/root/aggregation-data-provider'

import styles from './BackgroundImageProvider.module.css'

const bigSur =
  'https://img.vvictor.de/macos-big-sur-colorful-waves-smooth-stock-apple-aesthetic-5k-3840x2160-1495.jpg'
const maxBlur = 20

export const BackgroundImageProvider = () => {
  const config = useAppConfigSelector((app) => app.bg)
  const images = config?.images
  const layer = useRef<HTMLDivElement>(null)
  const [choice, setChoice] = useState<string>()
  const blur = config?.blur ?? 5
  const opacity = config?.opacity ?? 0.65

  useEffect(() => {
    if (images && images.length > 1) {
      setChoice(images[Math.floor(Math.random() * images.length)])
    }
  }, [images])

  useEffect(() => {
    const element = layer.current
    if (!element) return
    const update = () => {
      const progress = Math.max(
        0,
        Math.min(window.scrollY / (window.innerHeight / 2), 1),
      )
      element.style.setProperty('--bg-alpha', String(opacity * (1 - progress)))
      element.style.setProperty(
        '--bg-blur',
        `${blur + (maxBlur - blur) * progress}px`,
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [blur, opacity])

  const src = images?.length === 1 ? images[0] : choice
  const style = {
    '--bg-alpha': opacity,
    '--bg-blur': `${blur}px`,
  } as CSSProperties
  return (
    <div ref={layer} className={styles.layer} aria-hidden="true" style={style}>
      {src && (
        <picture>
          {src === bigSur && (
            <source media="(max-width: 768px)" srcSet="/big-sur-960.webp" />
          )}
          <img
            src={src === bigSur ? '/big-sur-1920.webp' : src}
            alt=""
            fetchPriority="low"
          />
        </picture>
      )}
    </div>
  )
}
