import { OPERATOR_KEYS } from './calculatorKeys'

function keepCaret(e) {
  e.preventDefault()
}

function CalcOperatorRow({ onPress }) {
  return (
    <div className="calc-op-row">
      {OPERATOR_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          className={`calc-chip${key === 'C' ? ' calc-chip-clear' : ''}`}
          onPointerDown={keepCaret}
          onClick={() => onPress(key)}
        >
          {key}
        </button>
      ))}
    </div>
  )
}

export default CalcOperatorRow
