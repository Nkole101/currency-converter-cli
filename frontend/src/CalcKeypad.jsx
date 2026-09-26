import { DIGIT_KEYS } from './calculatorKeys'

function CalcKeypad({ onPress, onEquals }) {
  return (
    <>
      <div className="calc-keys">
        {DIGIT_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className="calc-key"
            onClick={() => onPress(key)}
            aria-label={key === '⌫' ? 'Backspace' : undefined}
          >
            {key}
          </button>
        ))}
      </div>
      <button type="button" className="calc-equals-btn" onClick={onEquals}>
        =
      </button>
    </>
  )
}

export default CalcKeypad
