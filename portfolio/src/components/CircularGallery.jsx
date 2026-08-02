import { useEffect, useMemo, useRef } from 'react'
import './CircularGallery.css'

const DRAG_THRESHOLD = 7

export default function CircularGallery({
  items,
  autoScroll = 0.72,
  onItemClick,
}) {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const stateRef = useRef({
    offset: 0,
    setWidth: 0,
    dragging: false,
    moved: false,
    pointerStart: 0,
    offsetStart: 0,
    lastPointer: 0,
    lastTime: 0,
    velocity: 0,
    visible: true,
  })

  const repeatedItems = useMemo(() => Array.from({ length: 5 }, () => items).flat(), [items])

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track || !items.length) return undefined

    const state = stateRef.current
    let frame = 0
    let previousTime = performance.now()

    const playVideo = video => {
      video.muted = true
      video.defaultMuted = true
      video.playsInline = true
      video.play().catch(() => {})
    }

    const playVisibleVideos = () => {
      if (!state.visible) return
      const viewportRect = viewport.getBoundingClientRect()
      track.querySelectorAll('video').forEach(video => {
        const cardRect = video.parentElement.getBoundingClientRect()
        const isNearViewport = cardRect.right > viewportRect.left - 24
          && cardRect.left < viewportRect.right + 24
        if (isNearViewport) playVideo(video)
        else video.pause()
      })
    }

    const measure = () => {
      const cards = track.querySelectorAll('.circular-gallery-card')
      if (cards.length <= items.length) return
      state.setWidth = cards[items.length].offsetLeft - cards[0].offsetLeft
      if (!state.offset || Math.abs(state.offset) > state.setWidth * 2) state.offset = -state.setWidth
      track.style.transform = `translate3d(${state.offset}px, 0, 0)`
    }

    const updateArc = () => {
      const viewportWidth = viewport.clientWidth
      const midpoint = viewportWidth / 2
      track.querySelectorAll('.circular-gallery-card').forEach(card => {
        const cardCenter = card.offsetLeft + state.offset + card.offsetWidth / 2
        const normalized = Math.max(-1, Math.min(1, (cardCenter - midpoint) / (viewportWidth * 0.58)))
        const drop = 18 * Math.pow(Math.abs(normalized), 1.65)
        card.style.transform = `translateY(${drop}px) rotate(${normalized * 1.6}deg)`
      })
    }

    const animate = time => {
      const delta = Math.min(32, time - previousTime)
      previousTime = time

      if (state.visible && !state.dragging && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        state.velocity *= 0.94
        state.offset += state.velocity * delta
        state.offset -= autoScroll * (delta / 16.667)
      }

      if (state.setWidth > 0) {
        while (state.offset <= -state.setWidth * 2) state.offset += state.setWidth
        while (state.offset > -state.setWidth) state.offset -= state.setWidth
      }

      track.style.transform = `translate3d(${state.offset}px, 0, 0)`
      updateArc()
      frame = window.requestAnimationFrame(animate)
    }

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(viewport)
    resizeObserver.observe(track)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting
      if (entry.isIntersecting) playVisibleVideos()
      else track.querySelectorAll('video').forEach(video => video.pause())
    }, { threshold: 0.05 })
    visibilityObserver.observe(viewport)

    const cardObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target.querySelector('video')
        if (!video) return
        if (entry.isIntersecting && state.visible) playVideo(video)
        else video.pause()
      })
    }, { root: viewport, rootMargin: '0px 24px', threshold: 0.12 })
    track.querySelectorAll('.circular-gallery-card').forEach(card => cardObserver.observe(card))

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') playVisibleVideos()
    }
    document.addEventListener('visibilitychange', handleVisibility)
    document.addEventListener('touchstart', playVisibleVideos, { passive: true, once: true })
    document.addEventListener('pointerdown', playVisibleVideos, { passive: true, once: true })
    document.addEventListener('WeixinJSBridgeReady', playVisibleVideos)
    window.addEventListener('pageshow', playVisibleVideos)

    measure()
    playVisibleVideos()
    frame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      cardObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      document.removeEventListener('touchstart', playVisibleVideos)
      document.removeEventListener('pointerdown', playVisibleVideos)
      document.removeEventListener('WeixinJSBridgeReady', playVisibleVideos)
      window.removeEventListener('pageshow', playVisibleVideos)
    }
  }, [autoScroll, items])

  const handlePointerDown = event => {
    const viewport = viewportRef.current
    const state = stateRef.current
    state.dragging = true
    state.moved = false
    state.pointerStart = event.clientX
    state.offsetStart = state.offset
    state.lastPointer = event.clientX
    state.lastTime = performance.now()
    state.velocity = 0
    viewport.classList.add('is-dragging')
    viewport.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = event => {
    const state = stateRef.current
    if (!state.dragging) return
    const now = performance.now()
    const movement = event.clientX - state.pointerStart
    if (Math.abs(movement) > DRAG_THRESHOLD) state.moved = true
    state.offset = state.offsetStart + movement
    const elapsed = Math.max(1, now - state.lastTime)
    state.velocity = (event.clientX - state.lastPointer) / elapsed
    state.lastPointer = event.clientX
    state.lastTime = now
  }

  const handlePointerUp = event => {
    const viewport = viewportRef.current
    const state = stateRef.current
    if (!state.dragging) return
    state.dragging = false
    viewport.classList.remove('is-dragging')
    viewport.releasePointerCapture?.(event.pointerId)
  }

  const handleCardClick = (event, item) => {
    if (stateRef.current.moved) {
      event.preventDefault()
      return
    }
    onItemClick?.(item)
  }

  return (
    <div
      className="circular-gallery"
      ref={viewportRef}
      role="region"
      aria-label="自动播放的视频画廊，可左右拖动浏览"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="circular-gallery-track" ref={trackRef}>
        {repeatedItems.map((item, index) => (
          <button
            className="circular-gallery-card"
            type="button"
            key={`${item.url}-${index}`}
            onClick={event => handleCardClick(event, item)}
            aria-label={`播放 ${item.text}`}
          >
            <img
              className="circular-gallery-poster"
              src={item.image}
              alt=""
              draggable="false"
            />
            <video
              src={item.url}
              poster={item.image}
              muted
              loop
              autoPlay
              playsInline
              preload="auto"
              webkit-playsinline="true"
              x5-playsinline="true"
              draggable="false"
              onLoadedMetadata={event => {
                if (event.currentTarget.duration > 0.6) event.currentTarget.currentTime = 0.35
              }}
              onLoadedData={event => event.currentTarget.play().catch(() => {})}
              onPlaying={event => { event.currentTarget.dataset.ready = 'true' }}
              onCanPlay={event => event.currentTarget.play().catch(() => {})}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
