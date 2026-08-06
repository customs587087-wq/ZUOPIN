import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TiltedCard from './components/TiltedCard'
import BorderGlow from './components/BorderGlow'
import CircularGallery from './components/CircularGallery'
import {
  AdvertisingVideoDetailPage,
  AigcDetailPage,
  HelloDetailPage,
  VideoTemplateDetailPage,
} from './components/WorkDetailPages'
import workAssets from './data/workAssets.json'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const fullContact = 'Email: 13265329982@163.com\nWeChat: 13265329982\nPhone: 13265329982'

const heroPreviewVideos = [
  '/works/hello/二维礼物特效/04：10000钻  星海圣殿.mp4',
  '/works/hello/二维礼物特效/10000钻-奇遇茶会.mp4',
  '/works/hello/二维礼物特效/10000钻-梦盈青藤.mp4',
  '/works/hello/二维礼物特效/10000钻-瑰海之梦.mp4',
  '/works/hello/二维礼物特效/10000钻-羽在长空1432.mp4',
  '/works/hello/二维礼物特效/20000钻-神庭幻谕.mp4',
]

const heroPreviewLabels = ['星海圣殿', '奇遇茶会', '梦盈青藤', '瑰海之梦', '羽在长空', '神庭幻谕']
const heroPreviewItems = heroPreviewVideos.map((url, index) => ({
  image: url.replace(/\.mp4$/i, '.webp'),
  text: heroPreviewLabels[index],
  url,
})).concat([
  {
    image: '/extra-poster-1.jpg',
    text: 'Featured Motion 07',
    url: '/works/hello/二维礼物特效/01：188888钻-千金岁月.mp4',
  },
  {
    image: '/extra-poster-2.jpg',
    text: 'Featured Motion 08',
    url: '/works/hello/二维礼物特效/02：33W钻-穹古神辉20250509.mp4',
  },
])

const stats = [
  ['6+', 'Years Experience'],
  ['2D + 3D', 'Motion Pipeline'],
  ['3', 'Interns Mentored'],
  ['3.3W+', 'Likes + Saves'],
]

const profileRows = [
  ['现居城市', '广州'],
  ['工作经验', '6 年'],
  ['教育经历', '广州美术学院 · 视觉传达'],
  ['核心方向', '直播社交 / 互动娱乐 / AIGC'],
]

const timeline = [
  [
    '2021.09 - 至今',
    'BIGO（欢聚时代旗下）',
    '资深动画设计师，负责 Hello 语音直播社交产品的 2D / 3D 动效设计，覆盖直播礼物、座驾、头像框、进场特效等高曝光互动资产；独立带教 3 名动效实习生，整理新人上手指南、对接规范与常见问题，帮助提升团队产出质量和交付效率。',
  ],
  [
    '2020.07 - 2021.07',
    '广州光锥元有限公司',
    '多媒体设计师，负责 Motion Ninja、Intro Maker 等产品的动态贴纸、视频模板、界面特效与教程视频制作，同时负责 PrettyUp 广告宣传视频及相关运营素材。',
  ],
  [
    '2019.06 - 2019.09',
    '网易电竞赛事部',
    '视觉设计实习生，参与 OPL 秋季赛、《第五人格》精英赛等电竞赛事线上推广与战队视觉设计。',
  ],
  [
    '2018.06 - 2018.09',
    '广东中标数据科技有限公司',
    '视觉设计师，参与数据可视化、智能感应应用及动态信息图相关视觉设计工作。',
  ],
]

const projects = [
  {
    title: 'Hello 语音直播互动动效体系',
    category: 'Live Motion System',
    tags: ['直播礼物', '座驾', '头像框', '进场特效', '2D + 3D Motion'],
    desc: '负责 Hello 语音平台直播互动场景中的动效设计与资源交付，包括直播礼物、座驾、头像框、进场特效等高曝光互动资产。根据业务需求、机型性能和研发接入方式，输出 AE、PAG、Lottie、MP4、SVGA 等多格式资源，保障动效在多端稳定上线。',
    role: '动效设计、三维动画、特效合成、资源输出、上线适配、动效规范沉淀',
    image: '/works/hello/hello-project-cover.webp',
  },
  {
    title: '3D 直播礼物与虚拟资产设计',
    category: '3D Motion Asset',
    tags: ['C4D', 'Blender', '角色绑定', '灯光渲染', '特效合成'],
    desc: '独立完成三维直播礼物、虚拟座驾、互动特效等资产的设计与制作，覆盖建模协作、角色绑定、动画调节、灯光渲染、后期合成等流程，兼顾视觉表现力与线上性能适配。',
    role: '3D 动效设计、角色动画、渲染合成、互动资产设计',
    image: 'https://images.unsplash.com/photo-1633533452148-a9657d2c9a5f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: '视频模板设计',
    category: 'Video Template',
    tags: ['Motion Ninja', 'Intro Maker', '热门特效', 'MV 模板'],
    desc: '负责 Motion Ninja、Intro Maker 的视频模板设计与动态内容制作，覆盖热门特效、创意片头、图片展示和 MV 类模板，并参与不同复杂度方案的效果预研与落地验证。',
    role: '模板创意、动效设计、视频剪辑、效果预研、模板化输出',
    image: '/works/video-content/templates/template-cover-hd.webp',
  },
  {
    title: 'PrettyUp 广告视频',
    category: 'Advertising Video',
    tags: ['PrettyUp', '功能演示', '社媒广告', '多版本输出'],
    desc: '围绕 PrettyUp 的美化、五官调整与身形优化功能制作广告视频，通过真人演示、操作画面和前后效果对比，快速传达产品功能与使用效果。',
    role: '广告创意、视觉包装、视频剪辑、功能演示、版本适配',
    image: '/works/video-content/ads/advertising-cover-hd.webp',
  },
  {
    title: 'AIGC + AE 自动化动效工作流',
    category: 'AIGC Workflow',
    tags: ['AIGC', 'AE Script', 'Vibe Coding', '自动化提效'],
    desc: '持续探索 AI 工具在动效设计中的应用，使用 Midjourney、可灵、Lovart、即梦等工具辅助创意生成、视觉构成与特效素材制作。同时通过 Vibe Coding 编写 AE 自动化脚本，优化动效分层、导出、格式转换等流程。',
    role: 'AI 创意探索、AE 脚本提效、流程优化、资产批量交付',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80',
  },
]

const selectedProjects = [
  {
    ...projects.find((project) => project.category === 'Live Motion System'),
    detailKey: 'hello',
    image: '/works/hello/hello-project-cover.webp',
  },
  {
    title: 'AIGC 创作',
    category: 'AIGC Creation',
    detailKey: 'aigc',
    tags: ['Midjourney', '可灵', '即梦', '视觉生成'],
    desc: '围绕动效设计、直播互动资产和视觉概念提案，使用 AIGC 工具辅助完成创意发散、角色设定、风格探索、画面构成和特效素材生成，为后续动态设计提供更高效的视觉起点。',
    role: 'AI 视觉创意、风格探索、概念图生成、特效素材制作',
    image: workAssets.aigc.find((item) => item.filename === '色彩大片：蓝.webp')?.url || workAssets.aigc[0]?.url,
  },
  {
    ...projects.find((project) => project.category === 'Video Template'),
    detailKey: 'video-templates',
  },
  {
    ...projects.find((project) => project.category === 'Advertising Video'),
    detailKey: 'advertising-videos',
  },
  {
    title: 'AI 工具探索',
    category: 'AI Tool Research',
    tags: ['AE Script', 'Vibe Coding', '自动化提效', '流程优化'],
    desc: '持续探索 AI 工具与动效生产流程的结合方式，通过 Vibe Coding 编写 AE 自动化脚本，优化动效分层、批量导出、格式转换和资源检查流程，提升多格式动效资产的交付效率。',
    role: 'AI 工具研究、AE 脚本提效、流程优化、资产批量交付',
    image: '/works/ai-tools/ai-tools-workstation-cover.webp',
  },
].filter(Boolean)

const strengths = [
  ['01', '互动动效', '长期负责直播礼物、座驾、头像框和进场特效，熟悉 2D、3D 动效从设计到多端上线的完整流程。'],
  ['02', '内容创作', '做过视频模板、产品广告和 AIGC 视觉项目，能够根据产品场景调整节奏、风格与交付形式。'],
  ['03', '流程与协作', '使用 AE 脚本和 AI 工具处理重复工作，也负责规范整理、跨团队对接和新人带教。'],
]

function GlowCard({ children, className = '', animated = false, ...props }) {
  return (
    <BorderGlow className={`${className} glow-frame`} animated={animated} {...props}>
      {children}
    </BorderGlow>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a className="brand" href="#hero"><span className="brand-dot" />Mia</a>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label="切换导航">
          <span />
          <span />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <a href="#projects" onClick={() => setOpen(false)}>工作作品</a>
          <a href="#about" onClick={() => setOpen(false)}>关于 Mia</a>
          <a href="#strengths" onClick={() => setOpen(false)}>个人优势</a>
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>联系我</a>
        </nav>
      </div>
    </header>
  )
}

function HeroVideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState(null)

  useEffect(() => {
    if (!selectedVideo) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedVideo(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedVideo])

  return (
    <>
      <div className="hero-preview-gallery">
        <CircularGallery
          items={heroPreviewItems}
          autoScroll={0.82}
          onItemClick={setSelectedVideo}
        />
      </div>

      {selectedVideo && (
        <div className="media-lightbox" onClick={() => setSelectedVideo(null)}>
          <div className="media-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button className="lightbox-back" type="button" onClick={() => setSelectedVideo(null)}>返回</button>
            <video
              key={selectedVideo.url}
              src={selectedVideo.url}
              poster={selectedVideo.image}
              autoPlay
              controls
              loop
              playsInline
            />
          </div>
        </div>
      )}
    </>
  )
}

function Hero() {
  const backgroundVideoRef = useRef(null)

  useEffect(() => {
    const video = backgroundVideoRef.current
    if (!video) return undefined

    const tryPlay = () => {
      video.muted = true
      video.defaultMuted = true
      video.playsInline = true
      video.play().catch(() => {})
    }
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') tryPlay()
    }

    tryPlay()
    video.addEventListener('loadeddata', tryPlay)
    video.addEventListener('canplay', tryPlay)
    window.addEventListener('pageshow', tryPlay)
    document.addEventListener('visibilitychange', handleVisibility)
    document.addEventListener('touchstart', tryPlay, { passive: true, once: true })
    document.addEventListener('pointerdown', tryPlay, { passive: true, once: true })
    document.addEventListener('WeixinJSBridgeReady', tryPlay)

    return () => {
      video.removeEventListener('loadeddata', tryPlay)
      video.removeEventListener('canplay', tryPlay)
      window.removeEventListener('pageshow', tryPlay)
      document.removeEventListener('visibilitychange', handleVisibility)
      document.removeEventListener('touchstart', tryPlay)
      document.removeEventListener('pointerdown', tryPlay)
      document.removeEventListener('WeixinJSBridgeReady', tryPlay)
    }
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="opening-curtain" aria-hidden="true">
        <span>Motion Portfolio</span>
      </div>
      <video
        ref={backgroundVideoRef}
        className="hero-bg"
        src="/works/hero/hero-bottom-video.mp4"
        poster="/works/hero/hero-bottom-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        webkit-playsinline="true"
        x5-playsinline="true"
      />
      <div className="hero-overlay" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Motion · Visual · AIGC</p>
          <h1>MIA XIE</h1>
          <h2>资深动效设计师</h2>
          <p className="hero-text">
            6 年互联网设计经验，主要负责直播互动动效，也持续做视频内容、AIGC 视觉与自动化工具实践。
          </p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#projects">查看精选作品</a>
            <a className="btn btn-ghost" href="#contact">联系 Mia</a>
          </div>
        </div>
      </div>
      <HeroVideoGallery />
    </section>
  )
}

function usePortfolioMotion(rootRef, enabled = true) {
  useEffect(() => {
    const root = rootRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!enabled || !root || reduceMotion) return undefined

    const ctx = gsap.context(() => {
      const ease = 'power4.out'
      const slowEase = 'expo.out'
      const opening = gsap.timeline({ defaults: { ease } })

      gsap.set('.navbar', { y: -92, autoAlpha: 0 })
      gsap.set('.opening-curtain', { clipPath: 'inset(0% 0% 0% 0%)' })
      gsap.set('.hero-bg', { scale: 1.18, filter: 'saturate(0.55) contrast(1.18) blur(10px)' })
      gsap.set('.hero-copy .eyebrow, .hero-text, .hero-actions .btn', { y: 42, autoAlpha: 0 })
      gsap.set('.hero-copy h1', {
        x: -90,
        scaleX: 0.68,
        clipPath: 'inset(0% 100% 0% 0%)',
        transformOrigin: 'left center',
      })
      gsap.set('.hero-copy h2', {
        y: 72,
        scaleY: 0.72,
        autoAlpha: 0,
        transformOrigin: 'left bottom',
      })

      opening
        .to('.opening-curtain span', { y: -28, autoAlpha: 0, duration: 0.95, ease: 'power3.inOut' }, 0.15)
        .to('.opening-curtain', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.25, ease: 'power3.inOut' }, 0.42)
        .to('.hero-bg', { scale: 1, filter: 'saturate(0.78) contrast(1.04) blur(0px)', duration: 2.4, ease: slowEase }, 0.42)
        .to('.navbar', { y: 0, autoAlpha: 1, duration: 1.05 }, 0.8)
        .to('.hero-copy .eyebrow', { y: 0, autoAlpha: 1, duration: 0.9 }, 0.95)
        .to('.hero-copy h1', { x: 0, scaleX: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45, ease: slowEase }, 1.08)
        .to('.hero-copy h2', { y: 0, scaleY: 1, autoAlpha: 1, duration: 1.18, ease: slowEase }, 1.38)
        .to('.hero-text', { y: 0, autoAlpha: 1, duration: 0.95 }, 1.72)
        .to('.hero-actions .btn', { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 }, 1.92)

      gsap.utils.toArray('.section, .contact').forEach((section) => {
        const title = section.querySelector('.section-head h2, .contact-inner h2, .about-heading h2')
        const eyebrow = section.querySelector('.section-head .eyebrow, .contact-inner .eyebrow')
        const cards = section.querySelectorAll('.project-card, .career-item, .strength-card, .stat-card')
        const strengthCards = section.querySelectorAll('.strength-card > .border-glow-inner')
        const panels = section.querySelectorAll('.about-visual-card, .about-info-panel, .contact-inner')

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
          defaults: { ease: slowEase },
        })

        if (eyebrow) timeline.from(eyebrow, { y: 36, autoAlpha: 0, duration: 0.72 })
        if (title) {
          timeline.from(title, {
            x: -120,
            scaleX: 0.72,
            clipPath: 'inset(0% 100% 0% 0%)',
            transformOrigin: 'left center',
            duration: 1.12,
          }, eyebrow ? '-=0.24' : 0)
        }
        if (panels.length) {
          timeline.from(panels, {
            y: 72,
            autoAlpha: 0,
            clipPath: 'inset(14% 0% 0% 0%)',
            duration: 1.05,
            stagger: 0.16,
          }, '-=0.45')
        }
        if (cards.length) {
          timeline.from(cards, {
            y: 86,
            autoAlpha: 0,
            clipPath: 'inset(18% 0% 0% 0%)',
            duration: 0.95,
            stagger: 0.12,
          }, '-=0.38')
        }
        if (strengthCards.length) {
          timeline.from(strengthCards, {
            y: 86,
            autoAlpha: 0,
            clipPath: 'inset(18% 0% 0% 0%)',
            duration: 0.95,
            stagger: 0.12,
          }, '-=0.38')
        }
      })

      const thankYouSection = root.querySelector('.thank-you-section')
      if (thankYouSection) {
        const character = thankYouSection.querySelector('.thank-you-character')
        const message = thankYouSection.querySelector('p')
        const thankYouTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: thankYouSection,
            start: 'top 72%',
            once: true,
          },
          defaults: { ease: slowEase },
        })

        if (character) {
          thankYouTimeline.fromTo(character,
            { y: 110, scale: 0.92, opacity: 0 },
            { y: 0, scale: 1, opacity: 0.54, duration: 1.35 })
        }
        if (message) {
          thankYouTimeline.fromTo(message,
            { y: 46, opacity: 0, letterSpacing: '0.48em' },
            { y: 0, opacity: 1, letterSpacing: '0.18em', duration: 1.05 },
            '-=0.62')
        }
      }

      gsap.utils.toArray('.project-card').forEach((card) => {
        const image = card.querySelector('.project-image img')
        const imageWrap = card.querySelector('.project-image')
        if (!image || !imageWrap) return

        gsap.from(imageWrap, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.25,
          ease: slowEase,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            once: true,
          },
        })

        gsap.fromTo(image,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          })
      })
    }, root)

    return () => ctx.revert()
  }, [rootRef, enabled])
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-heading">
          <div>
            <div className="about-heading-line">
              <h2>关于我</h2>
            </div>
            <p>About / Experience</p>
          </div>
        </div>

        <div className="about-hero-grid">
          <GlowCard className="about-visual-card" animated>
            <TiltedCard
              imageSrc="/works/hero/avatar.webp"
              altText="Mia Xie portrait"
              captionText="Mia Xie - Motion Designer"
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={16}
              scaleOnHover={1.15}
              showMobileWarning={false}
              showTooltip={true}
              displayOverlayContent={false}
            />
          </GlowCard>

          <div className="about-info-panel">
            <p className="eyebrow">Mia Xie / 谢舒婷</p>
            <h3>把动效做得好看，也把它顺利交付上线。</h3>
            <p>
              我毕业于广州美术学院视觉传达专业，目前在 BIGO 负责 Hello 语音直播产品的 2D / 3D 动效。此前做过电竞赛事视觉、视频编辑产品与广告内容。工作中既关注画面，也会处理格式、性能、研发接入和批量交付。
              毕业设计《噩梦野餐》是我第一次完整制作 VR 项目：从 Unity 学习到短片落地均由我独立完成。作品获得第八届中国大学生虚拟现实设计“金辰奖”VR 交互体验类三等奖。
            </p>

            <div className="social-media-note">
              <span>内容运营 / Xiaohongshu</span>
              <p>
                运营小红书自媒体账号「像素炒肉」与「像素炒菜」。其中「像素炒肉」定位为美学设计分享账号，目前累计获得 3.3 万赞与收藏。
              </p>
            </div>

            <div className="about-info-grid">
              {profileRows.map(([label, value]) => (
                <div key={label} className="about-info-item">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="about-stats-row">
              {stats.map(([value, label]) => (
                <div key={value}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div className="career-path">
          <div className="career-label">工作经历</div>
          <div className="career-line">
            {timeline.map(([date, company, desc]) => (
              <article key={`${date}-${company}`} className="career-item">
                <span>{date}</span>
                <h4>{company}</h4>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects({ onOpenDetail }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head projects-heading">
          <div>
            <p className="eyebrow">Selected Works</p>
            <h2>精选项目</h2>
          </div>
          <p>直播互动、AIGC、视频模板、广告内容与工具实践。</p>
        </div>
        <div className="projects-grid">
          {selectedProjects.map((project, index) => (
            <article
              key={project.title}
              className={`project-card ${project.detailKey ? 'is-clickable' : ''}`}
              role={project.detailKey ? 'button' : undefined}
              tabIndex={project.detailKey ? 0 : undefined}
              onClick={project.detailKey ? () => onOpenDetail(project.detailKey) : undefined}
              onKeyDown={project.detailKey ? (event) => {
                if (event.key === 'Enter') onOpenDetail(project.detailKey)
              } : undefined}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <div className="project-title-row">
                  <div>
                    <span className="project-category">{String(index + 1).padStart(2, '0')} / {project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                  {project.detailKey && <span className="project-open-mark" aria-hidden="true">↗</span>}
                </div>
                <p>{project.desc}</p>
                <div className="project-keywords">
                  {project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section id="strengths" className="section section-alt">
      <div className="container">
        <div className="section-head strengths-heading">
          <p className="eyebrow">Practice</p>
          <h2>能力结构</h2>
        </div>
        <div className="strengths-grid">
          {strengths.map(([num, title, desc]) => (
            <article key={title} className="strength-card">
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyContact = async () => {
    await navigator.clipboard.writeText(fullContact)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

    return (
      <>
      <section id="contact" className="contact">
        <div className="container contact-inner">
          <div className="contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">Contact</p>
              <h2>Let’s Create Motion with Emotion.</h2>
              <p>
                如果你正在寻找一位能够兼顾视觉表现、动效落地、AIGC 探索与高效交付的动效设计师，欢迎联系我。
              </p>
            <div className="contact-actions">
              <a
                className="btn btn-solid"
                href="/Mia-Xie-Resume-2026.jpg"
                download="谢舒婷-Mia-简历-2026.jpg"
              >
                下载简历
              </a>
              <button className="btn btn-ghost" type="button" onClick={copyContact}>{copied ? '已复制' : '复制联系方式'}</button>
              <a className="btn btn-ghost" href="mailto:13265329982@163.com">发送邮件</a>
            </div>
          </div>

            <div className="contact-panel" aria-label="联系方式">
              <div className="contact-identity">
                <span>Motion Designer</span>
                <strong>Mia 谢舒婷</strong>
                <p>动效设计师 / 视觉设计师</p>
              </div>

              <div className="contact-info-grid">
              <div>
                <span>Email</span>
                <strong>13265329982@163.com</strong>
              </div>
              <div>
                <span>WeChat / Phone</span>
                <strong>132****9982</strong>
              </div>
                <div>
                  <span>Base</span>
                  <strong>Guangzhou · Shenzhen · Shanghai</strong>
                </div>
                <div>
                  <span>Available for</span>
                  <strong>Motion / Visual / AIGC</strong>
                </div>
              </div>

          </div>
        </div>

        <div className="contact-footer">
            <span>Available for Motion Design / Visual Design / AIGC Creative Projects</span>
            <span>© 2026 Mia Xie. All rights reserved.</span>
          </div>
        </div>
      </section>
      <section className="thank-you-section" aria-label="Thank you for watching">
        <img
          className="thank-you-character"
          src="/works/hero/heart-cutout.webp"
          alt=""
          aria-hidden="true"
        />
        <p>Thank you for watching</p>
      </section>
      </>
  )
}

export default function App() {
  const [detailPage, setDetailPage] = useState(null)
  const appRef = useRef(null)
  const returnScrollYRef = useRef(0)
  const pendingScrollRestoreRef = useRef(null)

  usePortfolioMotion(appRef, !detailPage)

  useEffect(() => {
    if (detailPage || pendingScrollRestoreRef.current === null) return undefined

    const scrollY = pendingScrollRestoreRef.current
    pendingScrollRestoreRef.current = null
    const restorePosition = () => window.scrollTo({ top: scrollY, behavior: 'auto' })
    const frame = window.requestAnimationFrame(() => {
      restorePosition()
      window.requestAnimationFrame(restorePosition)
    })
    const timer = window.setTimeout(restorePosition, 160)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [detailPage])

  const openDetail = (page) => {
    returnScrollYRef.current = window.scrollY
    window.sessionStorage.setItem('portfolio-return-scroll-y', String(window.scrollY))
    setDetailPage(page)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const closeDetail = () => {
    const storedScrollY = Number(window.sessionStorage.getItem('portfolio-return-scroll-y'))
    pendingScrollRestoreRef.current = Number.isFinite(storedScrollY)
      ? storedScrollY
      : returnScrollYRef.current
    setDetailPage(null)
  }

  if (detailPage === 'hello') {
    return <HelloDetailPage onBack={closeDetail} />
  }

  if (detailPage === 'aigc') {
    return <AigcDetailPage onBack={closeDetail} />
  }

  if (detailPage === 'video-templates') {
    return <VideoTemplateDetailPage onBack={closeDetail} />
  }

  if (detailPage === 'advertising-videos') {
    return <AdvertisingVideoDetailPage onBack={closeDetail} />
  }

  return (
    <div className="app" ref={appRef}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects onOpenDetail={openDetail} />
        <Strengths />
        <Contact />
      </main>
    </div>
  )
}
