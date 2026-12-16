function copyRandomList(head) {
  if (head === null) return null

  let nodes = []
  let current = head

  // 1. Store original nodes
  while (current !== null) {
    nodes.push(current)
    current = current.next
  }

  // 2. Deep copy each node
  let copies = nodes.map((node) => new Node(node.val))

  // 3. Map original nodes to copied nodes
  let map = new Map()

  for (let i = 0; i < nodes.length; i++) {
    map.set(nodes[i], copies[i])
  }

  // 4. Connect next and random pointers
  for (let i = 0; i < nodes.length; i++) {
    copies[i].next = copies[i + 1] || null

    copies[i].random = nodes[i].random ? map.get(nodes[i].random) : null
  }

  return copies[0]
}
