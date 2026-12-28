import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { APPS } from './apps'
import type { AppId, WindowState } from './types'
import Window from './components/Window'
import MenuBar from './components/MenuBar'
import Dock from './components/Dock'
import AppIcon from './components/AppIcon'
import Showcase from './Showcase'
import SearchApp from './apps/SearchApp'
import CreditsApp from './apps/CreditsApp'
import Wallpaper, { WALLPAPERS, type WallpaperId } from './components/Wallpaper'
import TerminalApp from './apps/TerminalApp'
import './win98.css'
import { listen, post, type DesktopState } from './sync'

// Monaco is heavy — only pulled in when VS Code is actually opened
const VSCodeApp = lazy(() => import('./apps/VSCodeApp'))

let nextZ = 10

// room for the desktop icons on the left, the menu bar on top and the dock below
const ICONS_W = 110
const fitSize = (width: number, height: number) => ({
  width: Math.min(width, Math.max(320, window.innerWidth - ICONS_W - 24)),
  height: Math.min(height, Math.max(260, window.innerHeight - 44 - 100)),
})
// centred on screen, but never over the desktop icons
const centredX = (width: number) => Math.max(ICONS_W, Math.round((window.innerWidth - width) / 2))

function App() {
  const [windows, setWindows] = useState<WindowState[]>([])
  const [activeId, setActiveId] = useState<AppId | null>(null)
  const [wallpaper, setWallpaper] = useState<WallpaperId>(() => {
    try {
      const saved = localStorage.getItem('wallpaper') as WallpaperId | null
      return saved && WALLPAPERS.some((x) => x.id === saved) ? saved : 'barbie'
    } catch {
      return 'barbie'
    }
  })

  const changeWallpaper = (id: WallpaperId) => {
    setWallpaper(id)
    try { localStorage.setItem('wallpaper', id) } catch { /* private mode */ }
  }

  // the screen changes size when the camera zooms into the monitor, so keep every
  // window inside it, and keep a window the visitor hasn't dragged nicely centred
  useEffect(() => {
    const refit = () =>
      setWindows((prev) =>
        prev.map((w, i) => {
          if (w.maximized) return w
          const def = APPS.find((a) => a.id === w.id)
          const size = fitSize(def?.width ?? w.width, def?.height ?? w.height)
          const x = !w.moved && i === 0 ? centredX(size.width) : Math.min(w.x, Math.max(0, window.innerWidth - size.width - 8))
          return { ...w, ...size, x }
        }),
      )
    window.addEventListener('resize', refit)
    return () => window.removeEventListener('resize', refit)
  }, [])

  // ---- keep the monitor and the full-screen copy showing the same desktop ----
  const applyingRemote = useRef(false) // true while showing a change that came from the other copy
  const ready = useRef(false) // don't broadcast until we know what the desktop should look like
  const snapshot = (): DesktopState => ({
    windows: [...windows]
      .sort((a, b) => a.z - b.z)
      .map((w) => ({
        id: w.id,
        minimized: w.minimized,
        maximized: w.maximized,
        moved: !!w.moved,
        rx: w.x / window.innerWidth,
        ry: w.y / window.innerHeight,
      })),
    activeId,
    wallpaper,
  })
  const latest = useRef(snapshot)
  useEffect(() => {
    latest.current = snapshot
  })

  const applyRemote = (state: DesktopState) => {
    applyingRemote.current = true
    ready.current = true
    setWindows((prev) =>
      state.windows.map((r, i) => {
        const def = APPS.find((a) => a.id === r.id)!
        const local = prev.find((w) => w.id === r.id)
        const size = local ? { width: local.width, height: local.height } : fitSize(def.width, def.height)
        let x = local?.x ?? (i === 0 ? centredX(size.width) : 40 + i * 26)
        let y = local?.y ?? 44 + i * 22
        if (r.moved) {
          x = Math.min(Math.round(r.rx * window.innerWidth), Math.max(0, window.innerWidth - size.width - 8))
          y = Math.round(r.ry * window.innerHeight)
        }
        return { id: r.id, x, y, ...size, z: ++nextZ, minimized: r.minimized, maximized: r.maximized, moved: r.moved }
      }),
    )
    setActiveId(state.activeId)
    setWallpaper(state.wallpaper)
  }

  useEffect(() => {
    const stop = listen((msg) => {
      if (msg.type === 'hello' && ready.current) post({ type: 'state', state: latest.current() })
      if (msg.type === 'state') applyRemote(msg.state)
    })
    // ask the other copy what's open; if nobody answers, this is the first copy, so open
    // the portfolio so visitors land straight on it
    post({ type: 'hello' })
    const t = setTimeout(() => {
      if (!ready.current) {
        ready.current = true
        openApp('showcase')
      }
    }, 350)
    return () => {
      stop()
      clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // tell the other copy about every change made here
  useEffect(() => {
    if (applyingRemote.current) {
      applyingRemote.current = false
      return
    }
    if (ready.current) post({ type: 'state', state: snapshot() })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [windows, activeId, wallpaper])

  const openApp = (id: AppId) => {
    const def = APPS.find((a) => a.id === id)
    if (!def) return
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id)
      if (existing) {
        return prev.map((w) => (w.id === id ? { ...w, minimized: false, z: ++nextZ } : w))
      }
      const n = prev.length
      const size = fitSize(def.width, def.height)
      return [...prev, {
        id,
        x: n === 0 ? centredX(size.width) : 40 + n * 26,
        y: 44 + n * 22,
        width: size.width,
        height: size.height,
        z: ++nextZ,
        minimized: false,
        // on a phone a floating window can't fit, so apps open full screen
        maximized: window.innerWidth < 700,
      }]
    })
    setActiveId(id)
  }

  const patch = (id: AppId, p: Partial<WindowState>) =>
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...p } : w)))

  const closeApp = (id: AppId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id))
    setActiveId((prev) => (prev === id ? null : prev))
  }

  const focusApp = (id: AppId) => {
    setActiveId(id)
    patch(id, { z: ++nextZ })
  }

  const onTaskClick = (id: AppId) => {
    const w = windows.find((x) => x.id === id)
    if (!w) { openApp(id); return }
    if (w.minimized || activeId !== id) openApp(id)
    else patch(id, { minimized: true })
  }

  const activeTitle =
    (activeId && APPS.find((a) => a.id === activeId)?.title) || 'Finder'

  const render = (w: WindowState) => {
    const id = w.id
    switch (id) {
      case 'showcase': return <Showcase />
      case 'search':   return <SearchApp />
      case 'credits':  return <CreditsApp />
      case 'terminal': return <TerminalApp onOpen={openApp} />
      case 'vscode':
        return (
          <Suspense fallback={<div className="app-loading">Loading editor…</div>}>
            <VSCodeApp />
          </Suspense>
        )
    }
  }

  return (
    <div className="desktop">
      <Wallpaper variant={wallpaper} />
      <MenuBar activeTitle={activeTitle} wallpaper={wallpaper} onWallpaper={changeWallpaper} />
      <div className="desktop-icons">
        {APPS.map((a) => (
          <button
            key={a.id}
            className="desktop-icon"
            onDoubleClick={() => openApp(a.id)}
            onClick={(e) => e.detail === 0 && openApp(a.id)}
          >
            <div className="desktop-icon-glyph"><AppIcon icon={a.icon} /></div>
            <div className="desktop-icon-label">{a.title}</div>
          </button>
        ))}
      </div>

      {windows.map((w) => {
        const def = APPS.find((a) => a.id === w.id)!
        return (
          <Window
            key={w.id}
            win={w}
            title={def.title}
            icon={def.icon}
            active={activeId === w.id}
            onClose={() => closeApp(w.id)}
            onFocus={() => focusApp(w.id)}
            onMinimize={() => patch(w.id, { minimized: true })}
            onToggleMaximize={() => patch(w.id, { maximized: !w.maximized })}
            onMove={(x, y) => patch(w.id, { x, y, moved: true })}
          >
            {render(w)}
          </Window>
        )
      })}

      <Dock windows={windows} activeId={activeId} onLaunch={onTaskClick} />
    </div>
  )
}

export default App
