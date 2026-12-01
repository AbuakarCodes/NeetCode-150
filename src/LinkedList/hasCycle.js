// Without cycle
const head1 = {
  value: 10,
  next: {
    value: 20,
    next: {
      value: 30,
      next: null,
    },
  },
}

// With cycle
const node3 = { value: 30, next: null }
const node2 = { value: 20, next: node3 }
const head2 = { value: 10, next: node2 }

node3.next = node2

function hasCycle(head) {
    let current = head
    const visited = new Set()

  visited.add(current)

  while (current != null) {
    current = current.next
    if (!visited.has(current)) {
      visited.add(current)
    } else {
      return true
    }
  }
  return false
}

console.log(hasCycle(head1))
