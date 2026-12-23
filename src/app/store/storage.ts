import type { Database } from './database.types'
import { seed } from './mockDatabase'

const STORAGE_KEY = 'moc-living-antd-v2'

export function loadDatabase(): Database {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem('moc-living-v1')
    const old = raw ? JSON.parse(raw) : {}
    return { ...structuredClone(seed), ...old, modules: { ...structuredClone(seed.modules), ...(old.modules || {}) } }
  } catch {
    return structuredClone(seed)
  }
}

export function saveDatabase(db: Database) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
}
