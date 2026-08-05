import { Children, cloneElement, useEffect, useMemo, useRef, useState } from 'react'
import workAssets from '../data/workAssets.json'

const videoTemplateItems = [
  ['热门特效 04', 'template-effects-04'],
  ['热门特效 09', 'template-effects-09'],
  ['热门特效 12', 'template-effects-12'],
  ['热门特效 13', 'template-effects-13'],
  ['热门特效 15', 'template-effects-15'],
  ['创意片头模板', 'template-intro-creative'],
  ['图片展示模板', 'template-intro-slideshow'],
  ['MV 模板 02', 'template-mv-02'],
  ['MV 模板 04', 'template-mv-04'],
  ['MV 模板 07', 'template-mv-07'],
  ['MV 模板 09', 'template-mv-09'],
  ['MV 模板 11', 'template-mv-11'],
  ['MV 模板 13', 'template-mv-13'],
  ['MV 模板 14', 'template-mv-14'],
  ['MV 模板 15', 'template-mv-15'],
  ['MV 模板 16', 'template-mv-16'],
  ['轻量模板预研', 'template-simple-concept'],
  ['复杂模板预研', 'template-complex-concept'],
].map(([name, file]) => ({
  name,
  ext: '.mp4',
  url: `/works/video-content/templates/${file}.mp4`,
  poster: `/works/video-content/templates/${file}.webp`,
}))

const advertisingVideoItems = [
  ['TikTok 广告视频', 'ad-tiktok-02'],
  ['腰臀调整功能展示 01', 'ad-body-shape-01'],
  ['腰臀调整功能展示 02', 'ad-body-shape-02'],
  ['真人推荐广告', 'ad-testimonial'],
  ['口红・磨皮・大眼', 'ad-lip-smooth-eyes'],
  ['大眼・磨皮・口红', 'ad-eyes-smooth-lip'],
  ['磨皮・大眼・口红', 'ad-smooth-eyes-lip'],
  ['功能展示广告（英文版）', 'ad-feature-en'],
].map(([name, file]) => ({
  name,
  ext: '.mp4',
  url: `/works/video-content/ads/${file}.mp4`,
  poster: `/works/video-content/ads/${file}.webp`,
}))

const helloOrder = ['二维礼物特效', '三维礼物特效', '座驾', '头框', '勋章']
const compactHelloCategories = new Set(['头框', '勋章'])

const kaelNav = [
  ['brief', '项目定位'],
  ['process', '创作思路'],
  ['research', '前期探索'],
  ['identity', '角色设定'],
  ['campaign', '主题大片'],
  ['motion', '动态花絮'],
]

const spikeNav = [
  ['spike-brand', '品牌资产'],
  ['spike-identity', '角色设定'],
  ['spike-outfits', '造型换装'],
  ['spike-mv', 'MV 创作'],
  ['spike-illustration', '插画延展'],
]

const aigcProjectMeta = {
  '虚拟人爱豆Kael': {
    label: '虚拟人爱豆 Kael',
    eyebrow: 'AIGC Idol Case Study',
    title: '虚拟爱豆 Kael｜角色创作过程',
    desc: '从角色定位、视觉关键词、前期探索到设定板与主题大片，用 AIGC 搭建一个可持续延展的虚拟偶像视觉系统。',
  },
  ip角色SPIKE: {
    label: 'IP 角色 SPIKE',
    eyebrow: 'AIGC IP Character Case',
    title: 'IP 角色 SPIKE｜视觉设定与 MV 创作',
    desc: '围绕 SPIKE 的角色识别、服装造型、插画延展和 MV 分镜，展示从 IP 设定到音乐视觉内容的 AIGC 创作链路。',
  },
  '防摔手机壳广告': {
    label: '防摔手机壳广告',
    eyebrow: 'AIGC Product Ad',
    title: '防摔手机壳广告｜产品短片创作',
    desc: '围绕防摔卖点建立角色、产品、街景和陨石冲击素材，再组合成一支强调保护力的 AIGC 产品广告。',
  },
}

function decodeSafe(text = '') {
  try {
    return decodeURIComponent(text)
  } catch {
    return text
  }
}

function itemText(item) {
  return `${decodeSafe(item.url)} ${item.name || ''}`
}

function cleanName(name = '') {
  return name
    .replace(/^\d+[：:\-\s]+/, '')
    .replace(/输出|预览|500k/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function getDisplayName(item) {
  const fileName = decodeSafe(item.url).split('/').pop() || item.name
  return cleanName(fileName.replace(/\.[^.]+$/, ''))
}

function getMediaInsight(item) {
  const text = itemText(item)

  if (!text.includes('Kael')) return ''
  if (text.includes('夏日大片') || text.includes('色彩大片') || text.includes('拍摄花絮')) return getDisplayName(item)
  if (text.includes('大头照')) return '冷感中性气质：短发、金属配饰与直视镜头强化角色辨识度'
  if (text.includes('面部细节四视图')) return '面部基准校准：固定五官比例、侧脸轮廓与发型边界'
  if (text.includes('设定')) return '角色设定板：统一发型、服装、比例与正侧背信息'
  if (text.includes('无服饰照')) return '基础体态检查：去除造型干扰，确认身形比例与肩颈线条'
  if (text.includes('正面站立硬照')) return '主视觉验证：用完整站姿检验角色气质和服装落地效果'

  return ''
}

function getMediaShape(item) {
  const text = itemText(item)

  if (text.includes('设定') || text.includes('面部细节四视图')) return 'media-sheet'
  if (text.includes('大头照') || text.includes('无服饰照') || text.includes('正面站立硬照')) return 'media-portrait'
  if (text.includes('夏日大片') || text.includes('色彩大片') || text.includes('拍摄花絮')) return 'media-editorial'
  if (text.includes('前期探索')) return 'media-exploration'

  return ''
}

function groupBy(items, getKey) {
  return items.reduce((groups, item) => {
    const key = getKey(item)
    groups[key] = groups[key] || []
    groups[key].push(item)
    return groups
  }, {})
}

function isVideo(item) {
  return ['.mp4', '.webm', '.mov'].includes(item.ext)
}

function getHelloCategory(item) {
  const text = itemText(item)
  return helloOrder.find((category) => text.includes(`/${category}/`)) || item.category
}

function getKaelGroup(item) {
  const text = itemText(item)
  if (text.includes('前期探索')) return '前期探索'
  if (text.includes('拍摄花絮')) return '动态花絮'
  if (text.includes('夏日大片')) return '夏日大片'
  if (text.includes('色彩大片')) return '色彩大片'
  return '角色设定'
}

function getAigcProject(item) {
  const parts = decodeSafe(item.url).split('/')
  const index = parts.indexOf('aigc')
  return index >= 0 ? parts[index + 1] : item.category
}

function getAigcProjectMeta(project) {
  return aigcProjectMeta[project] || {
    label: project,
    eyebrow: 'AIGC Project',
    title: project,
    desc: 'AIGC 创作项目整理。',
  }
}

function getSpikeGroup(item) {
  const text = itemText(item)
  if (text.includes('/设定/')) return '角色设定'
  if (text.includes('/换装/')) return '造型换装'
  if (text.includes('/插画延展/')) return '插画延展'
  if (text.includes('/mv创作/') || text.includes('/MV.')) return 'MV 创作'
  return '品牌资产'
}

function findByKeyword(items, keyword) {
  return items.find((item) => itemText(item).includes(keyword))
}

function LightboxVideo({ item }) {
  const videoRef = useRef(null)
  const audioRef = useRef(null)
  const hasSpikeSoundtrack = itemText(item).includes('/ip角色SPIKE/MV.mp4')

  useEffect(() => {
    if (!hasSpikeSoundtrack) return undefined

    const video = videoRef.current
    const audio = audioRef.current
    if (!video || !audio) return undefined

    const syncAudio = () => {
      if (Math.abs(audio.currentTime - video.currentTime) > 0.18) {
        audio.currentTime = video.currentTime
      }
    }
    const playAudio = () => {
      syncAudio()
      audio.playbackRate = video.playbackRate
      audio.volume = video.volume
      audio.muted = video.muted
      audio.play().catch(() => {})
    }
    const pauseAudio = () => audio.pause()
    const syncPlaybackRate = () => { audio.playbackRate = video.playbackRate }
    const syncVolume = () => {
      audio.volume = video.volume
      audio.muted = video.muted
    }

    video.addEventListener('play', playAudio)
    video.addEventListener('pause', pauseAudio)
    video.addEventListener('seeking', syncAudio)
    video.addEventListener('seeked', syncAudio)
    video.addEventListener('timeupdate', syncAudio)
    video.addEventListener('ratechange', syncPlaybackRate)
    video.addEventListener('volumechange', syncVolume)
    video.addEventListener('ended', pauseAudio)

    if (!video.paused) playAudio()

    return () => {
      audio.pause()
      video.removeEventListener('play', playAudio)
      video.removeEventListener('pause', pauseAudio)
      video.removeEventListener('seeking', syncAudio)
      video.removeEventListener('seeked', syncAudio)
      video.removeEventListener('timeupdate', syncAudio)
      video.removeEventListener('ratechange', syncPlaybackRate)
      video.removeEventListener('volumechange', syncVolume)
      video.removeEventListener('ended', pauseAudio)
    }
  }, [hasSpikeSoundtrack])

  return (
    <>
      <video ref={videoRef} src={item.url} autoPlay controls playsInline />
      {hasSpikeSoundtrack && (
        <audio
          ref={audioRef}
          src="/works/aigc/ip角色SPIKE/hyperpop001.mp3"
          preload="auto"
        />
      )}
    </>
  )
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  useEffect(() => {
    if (!item || isVideo(item)) return undefined
    const timer = window.setTimeout(onClose, 4000)
    return () => window.clearTimeout(timer)
  }, [item, onClose])

  if (!item) return null

  const title = getDisplayName(item)
  const caption = getMediaInsight(item)

  return (
    <div className="media-lightbox" onClick={onClose}>
      <div className="media-lightbox-inner" onClick={(event) => event.stopPropagation()}>
        <button className="lightbox-back" type="button" onClick={onClose}>返回</button>
        {isVideo(item) ? (
          <LightboxVideo item={item} />
        ) : (
          <img src={item.url} alt={title} />
        )}
        {caption && <p>{caption}</p>}
      </div>
    </div>
  )
}

function AutoScrollGrid({ children, active }) {
  const items = Children.toArray(children)

  return (
    <div className={`work-media-grid ${active ? 'compact-media-strip' : ''}`}>
      {active ? (
        <div className="compact-marquee-track">
          <div className="compact-marquee-group">{items}</div>
          <div className="compact-marquee-group" aria-hidden="true">
            {items.map((child, index) => cloneElement(child, { key: `loop-${index}` }))}
          </div>
        </div>
      ) : items}
    </div>
  )
}

function MediaCard({ item, compact = false, featured = false, onOpen }) {
  const title = getDisplayName(item)
  const insight = compact ? '' : getMediaInsight(item)
  const mediaShape = getMediaShape(item)
  const video = isVideo(item)

  return (
    <article
      className={`work-media-card ${compact ? 'compact' : ''} ${featured ? 'featured' : ''} ${mediaShape}`}
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onOpen(item)
      }}
    >
      <div className="work-media">
        {video && !item.poster ? (
          <video src={item.url} autoPlay muted loop playsInline preload="metadata" />
        ) : (
          <img src={video ? item.poster || item.url : item.url} alt={title} loading="lazy" />
        )}
        {insight && <p className="work-media-insight">{insight}</p>}
      </div>
    </article>
  )
}

function DetailShell({ eyebrow, title, desc, onBack, children, lightbox, onCloseLightbox, className = '' }) {
  return (
    <div className={`detail-page ${className}`}>
      <header className="detail-topbar">
        <div className="container detail-topbar-inner">
          <a className="brand" href="#top"><span className="brand-dot" />Mia</a>
          <button className="back-button" type="button" onClick={onBack}>
            <span aria-hidden="true">←</span>
            返回刚才位置
          </button>
        </div>
      </header>
      <section id="top" className="detail-hero">
        <div className="container detail-hero-inner">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{desc}</p>
        </div>
      </section>
      {children}
      <Lightbox item={lightbox} onClose={onCloseLightbox} />
    </div>
  )
}

export function HelloDetailPage({ onBack }) {
  const groups = useMemo(() => groupBy(workAssets.hello, getHelloCategory), [])
  const categories = helloOrder.filter((name) => groups[name]?.length)
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [lightbox, setLightbox] = useState(null)
  const currentItems = groups[activeCategory] || []
  const isCompactCategory = compactHelloCategories.has(activeCategory)

  return (
    <DetailShell
      eyebrow="Hello Voice Live Motion System"
      title="Hello 语音直播互动动效体系"
      desc="按资源类型整理直播互动资产，覆盖二维礼物、三维礼物、座驾、头像框、勋章等多种上线交付形态。"
      onBack={onBack}
      lightbox={lightbox}
      onCloseLightbox={() => setLightbox(null)}
    >
      <section className="detail-nav-section">
        <div className="container detail-category-nav">
          {categories.map((category) => (
            <button
              key={category}
              className={category === activeCategory ? 'active' : ''}
              type="button"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <div className="container">
          <div className="detail-section-head">
            <p className="eyebrow">Hello Assets</p>
            <h2>{activeCategory}</h2>
          </div>
          <AutoScrollGrid active={isCompactCategory}>
            {currentItems.map((item) => (
              <MediaCard key={item.url} item={item} compact={isCompactCategory} onOpen={setLightbox} />
            ))}
          </AutoScrollGrid>
        </div>
      </section>
    </DetailShell>
  )
}

function SpikeProjectSections({ items, onOpen }) {
  const groups = groupBy(items, getSpikeGroup)
  const brandItems = groups['品牌资产'] || []
  const identityItems = groups['角色设定'] || []
  const outfitItems = groups['造型换装'] || []
  const illustrationItems = groups['插画延展'] || []
  const mvItems = groups['MV 创作'] || []
  const logoMark = findByKeyword(brandItems, '图形LOGO')
  const logoType = findByKeyword(brandItems, '文字log')
  const heroItem = findByKeyword(outfitItems, '黑色骷髅演出服') || outfitItems[0] || findByKeyword(identityItems, '二维三视图') || items[0]
  const heroIllustration = illustrationItems[0]
  const mvVideo = mvItems.find(isVideo)
  const storyboardItems = mvItems.filter((item) => !isVideo(item))
  const identityLead = findByKeyword(identityItems, '二维三视图') || identityItems[0]
  const identitySupport = identityItems.filter((item) => item !== identityLead)

  return (
    <>
      <section id="spike-brand" className="detail-section kael-brief-section">
        <div className="container spike-case-hero">
          <div className="kael-hero-copy">
            <p className="eyebrow">Original IP Character</p>
            <h2>让“尖刺”成为角色的第一记忆。</h2>
            <p>
              以放射状荧光绿发型和夸张手部比例建立轮廓，通过 2D / 3D 设定、造型换装、插画与 MV，完成 SPIKE 从角色概念到音乐内容 IP 的视觉延展。
            </p>
            <div className="kael-role-tags">
              <span>角色设定</span>
              <span>2D / 3D 转化</span>
              <span>造型系统</span>
              <span>音乐视觉</span>
            </div>
            <div className="spike-project-facts" aria-label="项目概要">
              <span><small>角色气质</small><strong>叛逆 × 可爱</strong></span>
              <span><small>核心场景</small><strong>音乐 / 潮流</strong></span>
              <span><small>视觉锚点</small><strong>荧光绿尖刺</strong></span>
            </div>
          </div>
          <div className="spike-hero-board">
            {logoType && (
              <button className="spike-hero-wordmark" type="button" onClick={() => onOpen(logoType)}>
                <img src={logoType.url} alt="SPIKE 文字 LOGO" />
              </button>
            )}
            {heroItem && (
              <button className="spike-hero-image" type="button" onClick={() => onOpen(heroItem)}>
                <img src={heroItem.url} alt="SPIKE 项目主视觉" />
              </button>
            )}
            {heroIllustration && (
              <button className="spike-hero-inset" type="button" onClick={() => onOpen(heroIllustration)}>
                <img src={heroIllustration.url} alt="SPIKE 插画延展" />
                <span>Illustration world</span>
              </button>
            )}
            {logoMark && <img className="spike-hero-watermark" src={logoMark.url} alt="" aria-hidden="true" />}
          </div>
        </div>
      </section>

      <section className="detail-nav-section kael-case-nav spike-case-nav">
        <div className="container detail-category-nav">
          {spikeNav.slice(1).map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </section>

      {!!identityItems.length && (
        <section id="spike-identity" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">01 / Character Bible</p>
                <h2>角色设定</h2>
              </div>
              <p>先固定角色的轮廓、比例与识别符号，再从二维设定推进到三维形象，保证后续换装和动态内容保持一致。</p>
            </div>
            <div className="spike-identity-layout">
              <div className="spike-identity-main">
                {identityLead && <MediaCard item={identityLead} featured onOpen={onOpen} />}
                <div className="spike-analysis-panel">
                  <article>
                    <span>Silhouette</span>
                    <h3>先锁定剪影，再推进细节</h3>
                    <p>SPIKE 的第一识别点是放射状荧光绿头发、单侧辫子、夸张大手和厚靴。即使缩小成头像或黑色剪影，角色轮廓仍然能被快速认出。</p>
                  </article>
                  <article>
                    <span>Character Logic</span>
                    <h3>叛逆感和可爱感并置</h3>
                    <p>角色不是单纯做“酷”，而是用娃娃比例降低攻击性，再用尖刺发型、下垂眼神、街头服饰和夸张手部动作建立 hyperpop 式反差。</p>
                  </article>
                  <article>
                    <span>2D to 3D</span>
                    <h3>三视图服务后续生产</h3>
                    <p>二维三视图用于固定发刺角度、辫子位置、手脚比例和靴子体块；三维稿进一步验证材质、体积和正侧背一致性，方便后续换装与动画。</p>
                  </article>
                  <article>
                    <span>Extension</span>
                    <h3>延展不是换皮，是验证场景适配</h3>
                    <p>换装、插画和 MV 分镜用来测试 SPIKE 在舞台、街头、社媒封面和音乐影像里的表现边界，判断这个 IP 是否能持续产出内容。</p>
                  </article>
                </div>
              </div>
              <div className="spike-identity-side">
                {identitySupport.map((item) => (
                  <MediaCard key={item.url} item={item} onOpen={onOpen} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {!!outfitItems.length && (
        <section id="spike-outfits" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">02 / Style Wardrobe</p>
                <h2>造型换装</h2>
              </div>
              <p>保留尖刺发型、夸张手部与厚底鞋等核心特征，用八套造型拓展舞台、街头、嘻哈和日常状态。</p>
            </div>
            <div className="spike-outfit-grid">
              {outfitItems.map((item) => (
                <MediaCard key={item.url} item={item} onOpen={onOpen} />
              ))}
            </div>
          </div>
        </section>
      )}

      {!!mvItems.length && (
        <section id="spike-mv" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">03 / Music Video</p>
                <h2>MV 创作</h2>
              </div>
              <p>从分镜节奏、镜头运动到角色表演，把静态 IP 转化为可传播的音乐影像内容。</p>
            </div>
            <div className="spike-mv-layout">
              {mvVideo && <MediaCard item={mvVideo} featured onOpen={onOpen} />}
              <div className="spike-storyboard-strip">
                {storyboardItems.map((item) => (
                  <MediaCard key={item.url} item={item} onOpen={onOpen} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {!!illustrationItems.length && (
        <section id="spike-illustration" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">04 / Visual World</p>
                <h2>插画延展</h2>
              </div>
              <p>把角色放进拼贴、潮流图形与幻想场景，建立适合社媒封面、音乐海报和衍生内容的视觉世界。</p>
            </div>
            <div className="spike-poster-wall">
              {illustrationItems.map((item, index) => (
                <MediaCard key={item.url} item={item} featured={index === 0} onOpen={onOpen} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function ProductAdProjectSections({ items, onOpen }) {
  const character = findByKeyword(items, '主角设定')
  const product = findByKeyword(items, '防摔手机壳')
  const meteor = findByKeyword(items, '陨石')
  const street = findByKeyword(items, '街景')
  const film = findByKeyword(items, '正片') || items.find(isVideo)
  const conceptItems = [character, product, meteor, street].filter(Boolean)

  return (
    <>
      <section className="detail-nav-section kael-case-nav product-ad-nav">
        <div className="container detail-category-nav">
          <a href="#ad-brief">广告概念</a>
          <a href="#ad-assets">素材设定</a>
          <a href="#ad-film">正片展示</a>
        </div>
      </section>

      <section id="ad-brief" className="detail-section kael-brief-section">
        <div className="container product-ad-hero">
          <div className="kael-hero-copy">
            <p className="eyebrow">Product Protection / 00</p>
            <h2>把“防摔”从功能参数，转译成一场可被记住的视觉冲击。</h2>
            <p>
              这组素材用陨石坠落和街景环境放大手机壳的保护力：主角承担情绪入口，产品图建立卖点识别，陨石与街景负责制造高压场景，最后通过正片把素材串成完整广告叙事。
            </p>
            <div className="kael-role-tags">
              <span>产品广告</span>
              <span>防摔卖点</span>
              <span>灾难冲击</span>
              <span>短片叙事</span>
            </div>
          </div>
          {film && (
            <button className="product-film-card" type="button" onClick={() => onOpen(film)}>
              <video src={film.url} autoPlay muted loop playsInline preload="metadata" />
              <span>Final Film</span>
            </button>
          )}
        </div>
      </section>

      {!!conceptItems.length && (
        <section id="ad-assets" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">Creative Assets</p>
                <h2>素材设定</h2>
              </div>
              <p>广告素材按“人物情绪、产品卖点、冲击物、发生场景”拆分，便于后续组合镜头和控制叙事节奏。</p>
            </div>
            <div className="product-ad-grid">
              {conceptItems.map((item, index) => (
                <MediaCard key={item.url} item={item} featured={index === 0} onOpen={onOpen} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="ad-film" className="detail-section">
        <div className="container">
          <div className="product-thinking-board">
            <article>
              <span>Idea</span>
              <h3>把卖点做成事件</h3>
              <p>手机壳的卖点不是静态展示，而是通过“陨石冲击”这种极端事件放大防护感，让用户一眼理解产品价值。</p>
            </article>
            <article>
              <span>Visual Route</span>
              <h3>角色、产品、场景分层生成</h3>
              <p>先分别生成主角、产品和街景，再用冲击物建立戏剧矛盾，避免所有信息挤在同一张图里导致主题不清。</p>
            </article>
            <article>
              <span>Delivery</span>
              <h3>面向短视频节奏</h3>
              <p>正片适合用快速建立危机、突出手机壳保护、最后回到产品记忆点的结构，服务社媒广告的高识别需求。</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

function VideoShowcaseCard({ item, index, tone, onOpen }) {
  return (
    <article className={`video-showcase-card ${tone}-tone`}>
      <button
        className="video-showcase-frame"
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`播放${item.name}`}
      >
        <img src={item.poster} alt="" loading="lazy" />
        <span className="video-play-icon" aria-hidden="true" />
        <span className="video-card-index">{String(index + 1).padStart(2, '0')}</span>
      </button>
      <div className="video-card-meta">
        <h3>{item.name}</h3>
        <span>{tone === 'template' ? 'Template' : 'PrettyUp Ad'}</span>
      </div>
    </article>
  )
}

function VideoCollectionPage({ type, onBack }) {
  const [lightbox, setLightbox] = useState(null)
  const isAdvertising = type === 'advertising'
  const items = isAdvertising ? advertisingVideoItems : videoTemplateItems
  const page = isAdvertising
    ? {
        className: 'advertising-video-page',
        eyebrow: 'PrettyUp / Social Advertising',
        title: 'PrettyUp 广告视频',
        desc: '围绕产品核心功能制作面向海外社交媒体的广告内容，用直接、清晰的视觉演示帮助用户快速理解使用效果。',
        index: '08',
        indexLabel: '广告成片',
        introEyebrow: 'Advertising Approach / 01',
        introTitle: '让功能被看见，也让广告更像用户愿意停留的内容。',
        introBody: '根据不同功能卖点设计演示顺序与画面重点，将真人素材、产品操作界面和效果对比组合成短节奏广告；同时适配不同语言、人物素材和投放主题，保持信息清楚、产品露出自然。',
        tags: ['功能卖点拆解', '真人演示', '前后效果对比', '社媒节奏', '多版本适配'],
        sectionEyebrow: 'Selected Ads / 02',
        sectionTitle: '广告成片',
        sectionDesc: '点击封面可播放完整视频，内容涵盖身形调整、美化功能、真人推荐与英文版本广告。',
      }
    : {
        className: 'video-template-page',
        eyebrow: 'Motion Ninja / Intro Maker',
        title: '视频模板设计',
        desc: '面向视频编辑产品持续产出可替换、可复用的动态模板，覆盖热门特效、创意片头、图片展示和 MV 类内容。',
        index: '18',
        indexLabel: '视频模板',
        introEyebrow: 'Template System / 01',
        introTitle: '把视觉创意整理成用户可以直接使用的视频模板。',
        introBody: '从节奏、转场和画面结构出发设计模板效果，并提前考虑素材替换、时长变化和实际制作难度。通过轻量与复杂方案预研，平衡视觉表现、操作门槛和最终成片质量。',
        tags: ['热门特效', '片头设计', '图片展示', 'MV 模板', '效果预研'],
        sectionEyebrow: 'Template Library / 02',
        sectionTitle: '模板作品',
        sectionDesc: '点击封面可播放完整效果，查看不同节奏、转场方式和画面结构的模板方案。',
      }

  return (
    <DetailShell
      className={`video-content-page ${page.className}`}
      eyebrow={page.eyebrow}
      title={page.title}
      desc={page.desc}
      onBack={onBack}
      lightbox={lightbox}
      onCloseLightbox={() => setLightbox(null)}
    >
      <section className="video-collection-intro">
        <div className="container video-collection-intro-inner no-count">
          <div className="video-collection-copy">
            <p className="eyebrow">{page.introEyebrow}</p>
            <h2>{page.introTitle}</h2>
            <p>{page.introBody}</p>
            <div className="video-collection-tags">
              {page.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="detail-section video-showcase-section">
        <div className="container">
          <div className="detail-section-head video-section-head">
            <div>
              <p className="eyebrow">{page.sectionEyebrow}</p>
              <h2>{page.sectionTitle}</h2>
            </div>
            <p>{page.sectionDesc}</p>
          </div>
          <div className="video-reel-rule" aria-hidden="true" />
          <div className={`video-showcase-grid ${isAdvertising ? 'advertising-grid' : ''}`}>
            {items.map((item, index) => (
              <VideoShowcaseCard
                key={item.url}
                item={item}
                index={index}
                tone={isAdvertising ? 'advertising' : 'template'}
                onOpen={setLightbox}
              />
            ))}
          </div>
        </div>
      </section>
    </DetailShell>
  )
}

export function VideoTemplateDetailPage({ onBack }) {
  return <VideoCollectionPage type="template" onBack={onBack} />
}

export function AdvertisingVideoDetailPage({ onBack }) {
  return <VideoCollectionPage type="advertising" onBack={onBack} />
}

export function AigcDetailPage({ onBack }) {
  const projects = useMemo(() => {
    const names = [...new Set(workAssets.aigc.map(getAigcProject).filter(Boolean))]
    const order = ['虚拟人爱豆Kael', 'ip角色SPIKE', '防摔手机壳广告']
    return names.sort((a, b) => {
      const aIndex = order.indexOf(a)
      const bIndex = order.indexOf(b)
      if (aIndex !== -1 || bIndex !== -1) {
        return (aIndex === -1 ? order.length : aIndex) - (bIndex === -1 ? order.length : bIndex)
      }
      return a.localeCompare(b, 'zh-Hans-CN')
    })
  }, [])
  const [activeProject, setActiveProject] = useState(projects.includes('虚拟人爱豆Kael') ? '虚拟人爱豆Kael' : projects[0])
  const kaelItems = workAssets.aigc.filter((item) => itemText(item).includes('Kael'))
  const groups = groupBy(kaelItems, getKaelGroup)
  const [lightbox, setLightbox] = useState(null)
  const activeItems = workAssets.aigc.filter((item) => getAigcProject(item) === activeProject)
  const projectMeta = getAigcProjectMeta(activeProject)

  const heroImage = findByKeyword(kaelItems, '正面站立硬照') || findByKeyword(kaelItems, '设定') || kaelItems[0]
  const modelSheet = findByKeyword(kaelItems, '设定')
  const faceSheet = findByKeyword(kaelItems, '面部细节')
  const noCostume = findByKeyword(kaelItems, '无服饰照')
  const portrait = findByKeyword(kaelItems, '大头照')
  const identityItems = [modelSheet, faceSheet, noCostume, portrait].filter(Boolean)
  const campaignItems = [...(groups['夏日大片'] || []), ...(groups['色彩大片'] || [])]

  const process = [
    ['Soul', '先定角色灵魂', '用“冷感少年、舞台感、可商业延展”作为核心人设，先约束气质、年龄感和镜头表达，再进入图片生成。'],
    ['Look', '建立视觉锚点', '锁定金发、清透肤色、利落轮廓和轻奢时装感，让 Kael 在不同主题里仍然能被一眼识别。'],
    ['Bible', '沉淀设定板', '用正面站立、无服饰照、面部四视图和完整设定图校准比例、五官、发型和服装基准。'],
    ['Campaign', '扩展商业场景', '以夏日大片、色彩大片和动态花絮测试角色在海报、短视频、社媒传播里的可用性。'],
  ]

  return (
    <DetailShell
      className="kael-page aigc-page"
      eyebrow={projectMeta.eyebrow}
      title={projectMeta.title}
      desc={projectMeta.desc}
      onBack={onBack}
      lightbox={lightbox}
      onCloseLightbox={() => setLightbox(null)}
    >
      <section className="detail-nav-section aigc-project-nav">
        <div className="container detail-category-nav">
          {projects.map((project) => (
            <button
              key={project}
              className={project === activeProject ? 'active' : ''}
              type="button"
              onClick={() => {
                setActiveProject(project)
                window.setTimeout(() => document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }), 0)
              }}
            >
              {getAigcProjectMeta(project).label}
            </button>
          ))}
        </div>
      </section>

      {!activeProject.includes('Kael') && activeProject.includes('SPIKE') ? (
        <SpikeProjectSections items={activeItems} onOpen={setLightbox} />
      ) : !activeProject.includes('Kael') ? (
        <ProductAdProjectSections items={activeItems} onOpen={setLightbox} />
      ) : (
        <>
      <section className="detail-nav-section kael-case-nav">
        <div className="container detail-category-nav">
          {kaelNav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </section>

      <section id="brief" className="detail-section kael-brief-section">
        <div className="container kael-case-hero">
          <div className="kael-hero-copy">
            <p className="eyebrow">Character Bible / 00</p>
            <h2>不是“生成一组图”，而是建立一个能持续出片的虚拟偶像。</h2>
            <p>
              Kael 的重点是“稳定”和“可延展”：让角色在设定图、主题大片、动态花絮和后续运营物料里保持同一套气质。
              页面因此采用案例叙事，而不是素材瀑布流，让观看者先理解设计判断，再看结果。
            </p>
            <div className="kael-role-tags">
              <span>冷感少年</span>
              <span>金发识别点</span>
              <span>舞台偶像</span>
              <span>高定时装</span>
              <span>商业大片</span>
            </div>
            <div className="kael-facts">
              <span><strong>AI Concept</strong>角色概念生成</span>
              <span><strong>Consistency</strong>形象一致性校准</span>
              <span><strong>Campaign</strong>主题大片延展</span>
            </div>
          </div>
          {heroImage && (
            <button className="kael-hero-frame" type="button" onClick={() => setLightbox(heroImage)}>
              <img src={heroImage.url} alt="Kael 角色主视觉" />
              <span>KAEL / IDOL PROFILE</span>
            </button>
          )}
        </div>
      </section>

      <section id="process" className="detail-section">
        <div className="container">
          <div className="detail-section-head kael-section-intro">
            <div>
              <p className="eyebrow">Design Logic</p>
              <h2>创作思路</h2>
            </div>
            <p>用“人设先行、视觉锚点、设定校准、场景验证”四步，把 AIGC 的随机性收束成可交付的角色资产。</p>
          </div>
          <div className="kael-process-board">
            {process.map(([num, title, desc]) => (
              <article key={title} className="process-card">
                <span>{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {!!groups['前期探索']?.length && (
        <section id="research" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">Exploration Board</p>
                <h2>前期探索</h2>
              </div>
              <p>探索阶段的重点是收敛角色变量：通过发型、五官锐度、妆容和镜头气质的对比，判断哪一套方向更适合作为可延展的虚拟偶像资产。</p>
            </div>
            <div className="kael-mood-grid">
              {groups['前期探索'].map((item, index) => (
                <MediaCard key={item.url} item={item} featured={index === 0} onOpen={setLightbox} />
              ))}
            </div>
          </div>
        </section>
      )}

      {!!identityItems.length && (
        <section id="identity" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">Character Bible</p>
                <h2>角色设定</h2>
              </div>
              <p>把角色从“好看的图”推进成“可复用资产”：五官、比例、服装、发型和正侧背信息都需要被固定下来。</p>
            </div>
            <div className="kael-identity-board">
              {modelSheet && <MediaCard item={modelSheet} featured onOpen={setLightbox} />}
              <div className="kael-support-stack">
                {identityItems.filter((item) => item !== modelSheet).map((item) => (
                  <MediaCard key={item.url} item={item} compact onOpen={setLightbox} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {!!campaignItems.length && (
        <section id="campaign" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">Campaign Visuals</p>
                <h2>主题大片</h2>
              </div>
              <p>用夏日与高饱和色彩两套视觉，测试 Kael 在封面、海报、运营 KV 和社交媒体中的商业表现力。</p>
            </div>
            <div className="kael-editorial-grid">
              {campaignItems.map((item, index) => (
                <MediaCard key={item.url} item={item} featured={index === 0 || index === 5} onOpen={setLightbox} />
              ))}
            </div>
          </div>
        </section>
      )}

      {!!groups['动态花絮']?.length && (
        <section id="motion" className="detail-section">
          <div className="container">
            <div className="detail-section-head kael-section-intro">
              <div>
                <p className="eyebrow">Motion Test</p>
                <h2>动态花絮</h2>
              </div>
              <p>视频默认以展示帧呈现，点击后全局居中循环播放，适合检查角色在运动镜头里的稳定性和情绪表达。</p>
            </div>
            <div className="kael-motion-grid">
              {groups['动态花絮'].map((item) => (
                <MediaCard key={item.url} item={item} featured onOpen={setLightbox} />
              ))}
            </div>
          </div>
        </section>
      )}
        </>
      )}
    </DetailShell>
  )
}
