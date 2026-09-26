// Tokenizer + recursive-descent parser for calculator expressions.
// Precedence (low to high): + - , * / % , ^ (right-assoc), unary +/-, ( )

const TOKEN_RE = /\s*(\d+\.?\d*|\.\d+|[+\-*/%^()])/y

function tokenize(expr) {
  const tokens = []
  TOKEN_RE.lastIndex = 0
  let index = 0
  while (index < expr.length) {
    TOKEN_RE.lastIndex = index
    const match = TOKEN_RE.exec(expr)
    if (!match || match[1] === undefined) {
      throw new Error(`Unexpected character at position ${index}`)
    }
    tokens.push(match[1])
    index = TOKEN_RE.lastIndex
  }
  return tokens
}

function createParser(tokens) {
  let pos = 0

  const peek = () => tokens[pos]
  const next = () => tokens[pos++]

  function parseExpression() {
    let value = parseTerm()
    while (peek() === '+' || peek() === '-') {
      const op = next()
      const rhs = parseTerm()
      value = op === '+' ? value + rhs : value - rhs
    }
    return value
  }

  function parseTerm() {
    let value = parsePower()
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = next()
      const rhs = parsePower()
      if (op === '*') value *= rhs
      else if (op === '/') {
        if (rhs === 0) throw new Error('Division by zero')
        value /= rhs
      } else {
        if (rhs === 0) throw new Error('Division by zero')
        value %= rhs
      }
    }
    return value
  }

  function parsePower() {
    const base = parseUnary()
    if (peek() === '^') {
      next()
      const exponent = parsePower() // right-associative
      return base ** exponent
    }
    return base
  }

  function parseUnary() {
    if (peek() === '-' || peek() === '+') {
      const op = next()
      const value = parseUnary()
      return op === '-' ? -value : value
    }
    return parsePrimary()
  }

  function parsePrimary() {
    const token = next()
    if (token === undefined) throw new Error('Unexpected end of expression')
    if (token === '(') {
      const value = parseExpression()
      if (next() !== ')') throw new Error('Missing closing parenthesis')
      return value
    }
    if (/^[\d.]/.test(token)) {
      return Number(token)
    }
    throw new Error(`Unexpected token "${token}"`)
  }

  return {
    run() {
      if (tokens.length === 0) throw new Error('Empty expression')
      const value = parseExpression()
      if (pos !== tokens.length) throw new Error(`Unexpected token "${peek()}"`)
      return value
    },
  }
}

/** Evaluates a PEMDAS arithmetic expression string. Throws on invalid input. */
export function evaluateExpression(expr) {
  const tokens = tokenize(String(expr).trim())
  const value = createParser(tokens).run()
  if (!Number.isFinite(value)) throw new Error('Result is not a finite number')
  return value
}

/** Like evaluateExpression, but returns null instead of throwing. */
export function tryEvaluateExpression(expr) {
  try {
    return evaluateExpression(expr)
  } catch {
    return null
  }
}
