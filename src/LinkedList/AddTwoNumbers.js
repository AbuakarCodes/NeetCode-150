import { LinkedList } from "./index.LinkedList.js"
function addTwoNumbers(l1, l2) {
  if (l1 == null || l2 == null) return null
  let array1 = []
  let array2 = []

  let l1Current = l1.head
  let l2Current = l2.head

  while (l1Current != null || l2Current != null) {
    if (l1Current != null) {
      array1.push(Number(l1Current?.value))
      l1Current = l1Current.next
    }

    if (l2Current != null) {
      array2.push(Number(l2Current?.value))
      l2Current = l2Current.next
    }
  }

  let list1Number = BigInt(array1.reverse().join(""))
  let list2Number = BigInt(array2.reverse().join(""))
  let sumArray = String(list1Number + list2Number)
    .split("")
    .reverse()

  let rList = new LinkedList()
  sumArray.forEach((e) => rList.append(Number(e)))

  return rList
}

const list1 = new LinkedList()
const list2 = new LinkedList()

list1.append(1)
list1.append(2)
list1.append(3)

list2.append(4)
list2.append(5)
list2.append(6)

console.log(addTwoNumbers(list1, list2))
