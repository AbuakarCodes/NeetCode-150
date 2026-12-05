import { LinkedList } from "./index.LinkedList.js"

const list = new LinkedList()
let LinkedListNodes = [2, 4, 6, 8]
LinkedListNodes.forEach((element) => list.append(element))

// it uses space O(n)
// function reorderList(head) {
//   if (head == null) return

//   let nodeValues = []
//   let current = head

//   while (current != null) {
//     nodeValues.push(current.value)
//     current = current.next
//   }

//   // pointers to rearrange node values
//   let left = 0
//   let right = nodeValues.length - 1
//   let arrangedNodeValues = []

//   while (left <= right) {
//     arrangedNodeValues.push(nodeValues[left])
//     if (left != right) arrangedNodeValues.push(nodeValues[right])

//     left++
//     right--
//   }

//   let returnedList = new LinkedList()
//   arrangedNodeValues.forEach((element) => {
//     returnedList.append(element)
//   })

//   return returnedList

// }

function reorderList(head) {
  if (!head || !head.next) return
  let slow = head
  let fast = head.next

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
  }

  // spliting list
  let first = head
  let second = slow.next
  slow.next = null

  // reversing the second part of the list
  let prev = null
  let current = second
  let next = null
  while (current) {
    next = current.next
    current.next = prev

    prev = current
    current = next
  }

  second = prev

  // merging these two lists
  while (second) {
    let temp1 = first.next
    let temp2 = second.next

    first.next = second
    second.next = temp1

    first = temp1
    second = temp2
  }


}
