export class LinkedList {
  constructor() {
    this.head = null
  }

  append(value) {
    const newNode = new Node(value)

    if (!this.head) {
      this.head = newNode
      return
    }

    let current = this.head

    while (current.next !== null) {
      current = current.next
    }

    current.next = newNode
  }

  traverse() {
    let current = this.head

    while (current !== null) {
      console.log(current.value)
      current = current.next
    }
  }

  // reverse() {
  //   let current = this.head

  //   if (!current?.next) return // Edge case if head is not a valid node

  //   let arr = []

  //   while (current != null) {
  //     arr.push(current)
  //     current = current.next
  //   }

  //   for (let i = arr.length - 1; i >= 0; i--) {
  //     if (i === 0) arr[i].next = null
  //     else arr[i].next = arr[i - 1]
  //   }

  //   this.head = arr[arr.length - 1]
  // }
  reverse(){
    let current = this.head 
    let prev = null 
    let next = null 

    while (current != null) {
      next = current.next 
      current.next = prev
  
      prev = current
      current = next
    }

    this.head = prev

  }
}

export class Node {
  constructor(value) {
    this.value = value
    this.next = null
  }
}
const list = new LinkedList()

list.append(10)
list.append(20)
list.append(30)

list.reverse()
list.traverse()
