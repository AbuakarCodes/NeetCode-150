import { LinkedList } from "./ReverseLinkedList.js"

const list = new LinkedList()
let LinkedListNodes = [2, 4, 6, 8]
LinkedListNodes.forEach(element => list.append(element))



function reorderList(head) {
  if (head == null) return

  let nodeValues = []
  let current = head

  while (current != null) {
    nodeValues.push(current.value)
    current = current.next
  }

  // pointers to rearrange node values
  let left = 0
  let right = nodeValues.length - 1
  let arrangedNodeValues = []

  while (left <= right) {
    arrangedNodeValues.push(nodeValues[left])
    if (left != right) arrangedNodeValues.push(nodeValues[right])

    left++
    right--
  }

  let returnedList = new LinkedList()
  arrangedNodeValues.forEach((element) => {
    returnedList.append(element)
  })

  return returnedList

}

let ans = reorderList(list.head)
ans.traverse()