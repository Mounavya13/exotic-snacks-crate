const STORAGE_KEY = 'esc-motion-override'
const EVENT_NAME = 'esc-motion-change'

export interface MotionState {
  osReduced: boolean
  overrideFull: boolean
  effectiveReduced: boolean
}

export function getMotionState(): MotionState {
  if (typeof window === 'undefined') {
    return { osReduced: false, overrideFull: false, effectiveReduced: false }
  }
  const osReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let overrideFull = false
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    overrideFull = stored === 'full'
    if (stored !== null && !overrideFull) {
      window.sessionStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore restricted storage contexts
  }
  return {
    osReduced,
    overrideFull,
    effectiveReduced: osReduced && !overrideFull,
  }
}

export function syncMotionAttribute(): MotionState {
  const state = getMotionState()
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.motion = state.overrideFull
      ? 'full'
      : state.osReduced
        ? 'reduced'
        : 'normal'
  }
  return state
}

export function setMotionOverride(enabled: boolean) {
  if (typeof window === 'undefined') return
  try {
    if (enabled) window.sessionStorage.setItem(STORAGE_KEY, 'full')
    else window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore restricted storage contexts
  }
  syncMotionAttribute()
  window.dispatchEvent(new Event(EVENT_NAME))
}

export function subscribeMotionChange(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const handler = () => {
    syncMotionAttribute()
    callback()
  }
  syncMotionAttribute()
  mediaQuery.addEventListener('change', handler)
  window.addEventListener(EVENT_NAME, handler)
  return () => {
    mediaQuery.removeEventListener('change', handler)
    window.removeEventListener(EVENT_NAME, handler)
  }
}

if (typeof document !== 'undefined') {
  syncMotionAttribute()
}
