import { LinkedList, Node } from "./index.LinkedList.js" 

const list1 = new LinkedList()
const list2 = new LinkedList()

list1.append(1)
list1.append(3)
list1.append(4)

list2.append(2)
list2.append(3)

function mergeTwoLists(list1, list2) {
  let dummyNode = new Node(0)
  let current = dummyNode

    // we have 2 nodes dummy and current dummyNode refrs at teh beging
    // while  current moves to the next node as program continues as we cant go back in singly linklist 

  while (list1 != null && list2 != null) {
    if (list1.value <= list2.value) {
      current.next = list1
      list1 = list1.next
    } else {
      current.next = list2
      list2 = list2.next
    }

    current = current.next
  }

  current.next = list1 != null ? list1 : list2
  return dummyNode.next
}

console.log(mergeTwoLists(list1, list2))
