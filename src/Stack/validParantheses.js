import { Stack } from "./index.stack.js"
function isValid(s) {
  let stack = new Stack()
  if (s.split("").length % 2 != 0) return -1

  for (const char of s) {
    if (isOpeningBracket(char)) stack.push(char)
    else if (isClosingBracket(char)) {
      if (stack.isEmpty()) return -1

      if (!isPairMatched(stack.peek(), char)) return -1

      stack.pop()
    }
  }
 return stack.isEmpty()
}

function isOpeningBracket(bracket) {
  return bracket == "[" || bracket == "(" || bracket == "{"
}

function isClosingBracket(bracket) {
  return bracket == "]" || bracket == ")" || bracket == "}"
}

function isPairMatched(opening, closing) {
  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  }
  return opening == pairs[closing]
}

let s = "([{}])"

console.log(isValid(s))
