import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { CUSTOM_VAR_MAP, DEFAULT_CUSTOM_THEME } from './themes'

const THEME_KEY = 'currency-converter:theme'
const CUSTOM_KEY = 'currency-converter:custom-theme'

function loadCustom() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_KEY))
    return { ...DEFAULT_CUSTOM_THEME, ...saved }
  } catch {
    return DEFAULT_CUSTOM_THEME
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'default')
  const [custom, setCustom] = useState(loadCustom)

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    const root = document.documentElement.style
    if (theme !== 'custom') {
      Object.values(CUSTOM_VAR_MAP).forEach((cssVar) => root.removeProperty(cssVar))
      return
    }
    Object.entries(CUSTOM_VAR_MAP).forEach(([key, cssVar]) => root.setProperty(cssVar, custom[key]))
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom))
  }, [theme, custom])

  const updateCustom = useCallback((patch) => setCustom((c) => ({ ...c, ...patch })), [])

  return { theme, setTheme, custom, updateCustom }
}
