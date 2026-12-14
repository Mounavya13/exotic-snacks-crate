const STORAGE_KEY = 'esc-motion-paused'
const LEGACY_STORAGE_KEY = 'esc-motion-override'
const PAUSED_VALUE = 'paused'
const EVENT_NAME = 'esc-motion-change'

export interface MotionState {
  osReduced: boolean
  pausedByUser: boolean
  effectiveReduced: boolean
}

export function getMotionState(): MotionState {
  if (typeof window === 'undefined') {
    return { osReduced: false, pausedByUser: false, effectiveReduced: false }
  }
  const osReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let pausedByUser = false
  try {
    // Clear any stale preference key from earlier builds so full motion is default.
    if (window.sessionStorage.getItem(LEGACY_STORAGE_KEY) !== null) {
      window.sessionStorage.removeItem(LEGACY_STORAGE_KEY)
    }
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    pausedByUser = stored === PAUSED_VALUE
    if (stored !== null && !pausedByUser) {
      window.sessionStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore restricted storage contexts
  }
  return {
    osReduced,
    pausedByUser,
    effectiveReduced: osReduced || pausedByUser,
  }
}

export function syncMotionAttribute(): MotionState {
  const state = getMotionState()
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.motion = state.effectiveReduced ? 'reduced' : 'full'
  }
  return state
}

export function setMotionPaused(paused: boolean) {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.removeItem(LEGACY_STORAGE_KEY)
    if (paused) window.sessionStorage.setItem(STORAGE_KEY, PAUSED_VALUE)
    else window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore restricted storage contexts
  }
  syncMotionAttribute()
  window.dispatchEvent(new Event(EVENT_NAME))
}

export function subscribeMotionChange(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const handler = () => {
    syncMotionAttribute()
    callback()
  }
  syncMotionAttribute()
  window.addEventListener(EVENT_NAME, handler)
  return () => {
    window.removeEventListener(EVENT_NAME, handler)
  }
}

if (typeof document !== 'undefined') {
  syncMotionAttribute()
}
