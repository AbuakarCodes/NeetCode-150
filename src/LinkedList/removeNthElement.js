import { LinkedList } from "./index.LinkedList.js"

function reverse(head) {
  if (head == null) return
  if (head.next == null) return head

  let current = head
  let prev = null
  let next = null

  while (current != null) {
    next = current.next
    current.next = prev

    prev = current
    current = next
  }

  return prev
}

function removeNthFromEnd(head, n) {
  if (head == null) return null

  let reversedList = reverse(head)

  if (n == 1) return reverse(reversedList.next)

  let current = reversedList
  let counter = 1

  while (current.next != null) {
    if (counter == n - 1) {
      current.next = current?.next?.next
      break
    }
    counter++
    current = current?.next
  }
  return reverse(reversedList)
}

const list1 = new LinkedList()

list1.append(1)
list1.append(2)
list1.append(3)
list1.append(4)

console.log(removeNthFromEnd(list1, 2))
