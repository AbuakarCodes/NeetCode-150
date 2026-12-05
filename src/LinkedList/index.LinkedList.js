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