import { useEffect, useRef } from 'react'
import { tryEvaluateExpression } from './mathEval'
import { KEY_TO_CHAR } from './calculatorKeys'
import CalcScreen from './CalcScreen'
import CalcOperatorRow from './CalcOperatorRow'
import CalcKeypad from './CalcKeypad'

function formatPreview(value) {
  if (value === null) return null
  return Number.isInteger(value) ? String(value) : Number(value.toFixed(6)).toString()
}

function CalculatorInput({ label, value, onChange }) {
  const inputRef = useRef(null)
  // Buttons preserve the input's caret/selection on press (see CalcKeypad /
  // CalcOperatorRow), so a key always inserts where the user last tapped,
  // not just at the end. The new caret position is applied here, after the
  // value has actually re-rendered — setting it synchronously would apply to
  // the stale DOM text.
  const pendingCaret = useRef(null)

  useEffect(() => {
    if (pendingCaret.current === null) return
    const pos = pendingCaret.current
    pendingCaret.current = null
    inputRef.current?.setSelectionRange(pos, pos)
  }, [value])

  const evaluated = value.trim() ? formatPreview(tryEvaluateExpression(value)) : null
  const preview = evaluated !== null && evaluated !== value.trim() ? evaluated : null

  function getSelection() {
    const el = inputRef.current
    const start = el?.selectionStart ?? value.length
    const end = el?.selectionEnd ?? value.length
    return { start, end }
  }

  function pressKey(key) {
    const { start, end } = getSelection()

    if (key === 'C') {
      onChange('')
      pendingCaret.current = 0
    } else if (key === '⌫') {
      if (start === end) {
        if (start === 0) return
        onChange(value.slice(0, start - 1) + value.slice(end))
        pendingCaret.current = start - 1
      } else {
        onChange(value.slice(0, start) + value.slice(end))
        pendingCaret.current = start
      }
    } else {
      const char = KEY_TO_CHAR[key] ?? key
      onChange(value.slice(0, start) + char + value.slice(end))
      pendingCaret.current = start + char.length
    }
    inputRef.current?.focus()
  }

  function equals() {
    const result = tryEvaluateExpression(value)
    if (result !== null) {
      const formatted = formatPreview(result)
      onChange(formatted)
      pendingCaret.current = formatted.length
    }
    inputRef.current?.focus()
  }

  return (
    <div className="calc-field">
      <span className="field-label">{label}</span>
      <CalcScreen inputRef={inputRef} value={value} preview={preview} onChange={onChange} />
      <CalcOperatorRow onPress={pressKey} />
      <CalcKeypad onPress={pressKey} onEquals={equals} />
    </div>
  )
}

export default CalculatorInput
