import { DIGIT_KEYS } from './calculatorKeys'

// Buttons steal focus (and with it, the input's caret position) by default
// on pointerdown, before the click handler even runs. Blocking that keeps
// the caret wherever the user last tapped in the screen.
function keepCaret(e) {
  e.preventDefault()
}

function CalcKeypad({ onPress, onEquals }) {
  return (
    <>
      <div className="calc-keys">
        {DIGIT_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className="calc-key"
            onPointerDown={keepCaret}
            onClick={() => onPress(key)}
            aria-label={key === '⌫' ? 'Backspace' : undefined}
          >
            {key}
          </button>
        ))}
      </div>
      <button type="button" className="calc-equals-btn" onPointerDown={keepCaret} onClick={onEquals}>
        =
      </button>
    </>
  )
}

export default CalcKeypad
