/*
 * The desktop is shown twice: on the 3D monitor, and as a flat full-screen copy that
 * fades in once you zoom in (it's much easier to read). Both copies load this same app,
 * so they share what's going on through this channel and always look like one computer.
 */
import type { AppId } from './types'
import type { WallpaperId } from './components/Wallpaper'
import type { PageId } from './types'

export interface SyncedWindow {
  id: AppId
  minimized: boolean
  maximized: boolean
  moved: boolean
  // position as a share of the screen, since the two copies are different sizes
  rx: number
  ry: number
}

export interface DesktopState {
  windows: SyncedWindow[] // back to front
  activeId: AppId | null
  wallpaper: WallpaperId
}

export type SyncMessage =
  | { type: 'hello' }
  | { type: 'state'; state: DesktopState }
  | { type: 'page-hello' }
  | { type: 'page'; page: PageId }

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('jevanos') : null

export const post = (msg: SyncMessage) => channel?.postMessage(msg)

export const listen = (fn: (msg: SyncMessage) => void) => {
  if (!channel) return () => {}
  const handler = (e: MessageEvent<SyncMessage>) => fn(e.data)
  channel.addEventListener('message', handler)
  return () => channel.removeEventListener('message', handler)
}
