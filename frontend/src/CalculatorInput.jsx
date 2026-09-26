import { useRef } from 'react'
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

  const evaluated = value.trim() ? formatPreview(tryEvaluateExpression(value)) : null
  const preview = evaluated !== null && evaluated !== value.trim() ? evaluated : null

  function pressKey(key) {
    if (key === 'C') {
      onChange('')
    } else if (key === '⌫') {
      onChange(value.slice(0, -1))
    } else {
      onChange((value ?? '') + (KEY_TO_CHAR[key] ?? key))
    }
    inputRef.current?.focus()
  }

  function equals() {
    const result = tryEvaluateExpression(value)
    if (result !== null) onChange(formatPreview(result))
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
