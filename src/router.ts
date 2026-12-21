// URL の # の部分で画面を切り替える小さな仕組み
import { useSyncExternalStore } from 'react'

export type Path = '/items' | '/reserve' | '/lending'

const PATHS: Path[] = ['/items', '/reserve', '/lending']

/** 画面を移動する。例：go('#/reserve?item=proj-01') */
export function go(hash: string): void {
  window.location.hash = hash
}

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getHash() {
  return window.location.hash
}

/** 今の画面と、URL の ? 以降を返す */
export function useRoute(): { path: Path; params: URLSearchParams } {
  const hash = useSyncExternalStore(subscribe, getHash)
  const [rawPath, query = ''] = hash.replace(/^#/, '').split('?')
  const path = (PATHS as string[]).includes(rawPath) ? (rawPath as Path) : '/items'
  return { path, params: new URLSearchParams(query) }
}
