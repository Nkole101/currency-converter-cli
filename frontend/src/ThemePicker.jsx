import { useEffect, useRef, useState } from 'react'
import { CUSTOM_FIELDS, THEMES } from './themes'

function ThemeList({ items, theme, setTheme }) {
  return (
    <ul className="theme-picker-list">
      {items.map((t) => (
        <li key={t.id}>
          <button
            type="button"
            className={t.id === theme ? 'active' : ''}
            onClick={() => setTheme(t.id)}
          >
            <span className="theme-swatch" aria-hidden="true">
              {t.swatch ? (
                <>
                  <span style={{ background: t.swatch[0] }} />
                  <span style={{ background: t.swatch[1] }} />
                </>
              ) : (
                <span className="theme-swatch-custom" />
              )}
            </span>
            {t.name}
          </button>
        </li>
      ))}
    </ul>
  )
}

function ThemePicker({ theme, setTheme, custom, updateCustom }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    function handleOutsideClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  return (
    <div className="theme-picker" ref={rootRef}>
      <button
        type="button"
        className="theme-picker-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-label="Choose theme"
        title="Choose theme"
      >
        🎨
      </button>

      {open && (
        <div className="theme-picker-panel">
          <p className="theme-picker-title">Theme</p>
          <ThemeList items={THEMES} theme={theme} setTheme={setTheme} />

          {theme === 'custom' && (
            <div className="theme-custom-fields">
              {CUSTOM_FIELDS.map((f) => (
                <label key={f.key} className="theme-custom-field">
                  <span>{f.label}</span>
                  <input
                    type="color"
                    value={custom[f.key]}
                    onChange={(e) => updateCustom({ [f.key]: e.target.value })}
                  />
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ThemePicker
