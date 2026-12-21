class MinStack {
  constructor() {
    this.items = []
    this.minStack = []
  }

  push(value) {
    this.items.push(value)

    if (this.minStack.length === 0 || value <= this.minStack[this.minStack.length - 1]) {
      this.minStack.push(value)
    }
  }

  pop() {
    const removed = this.items.pop()

    if (removed === this.minStack[this.minStack.length - 1]) {
      this.minStack.pop()
    }
  }

  top() {
    return this.items[this.items.length - 1]
  }

  getMin() {
    return this.minStack[this.minStack.length - 1]
  }
}
