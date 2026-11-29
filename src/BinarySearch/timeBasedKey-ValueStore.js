class TimeMap {
  constructor() {
    this.keyStore = new Map()
  }

  makeObject(value, timestamp) {
    if (value === undefined || timestamp === undefined)
      throw new Error("Need both timestemps and value to make object ")
    const Object = {}
    Object[timestamp] = value
    return Object
  }

  binarySerch(arr, target) {
    if (!Array.isArray(arr) || Number.isNaN(target)) throw new Error("Need both array and Target ")

    let left = 0
    let right = arr.length - 1
    let answer = ""

    while (left <= right) {
      let mid = Math.floor((left + right) / 2)

      if (Number(Object.keys(arr[mid])[0]) <= target) {
        answer = Object.values(arr[mid])[0]
        left = mid + 1
      } else right = mid - 1
    }
    return answer
  }

  set(key, value, timestamp) {
    const valueObject = this.makeObject(value, timestamp)
    if (!this.keyStore.has(key)) {
      this.keyStore.set(key, [valueObject])
    } else {
      this.keyStore.get(key).push(valueObject)
    }
  }
  get(key, timestamp) {
    if (!this.keyStore.has(key)) return ""
    const keyValue = this.keyStore.get(key)
    const result = this.binarySerch(keyValue, timestamp)
    return result
  }
}

let T = new TimeMap()
T.set("alice", "happy", 1)
T.set("Rose", "Abubakar", 1)
T.set("Rose", "Abubakar Zahid", 3)

let a = T.get("Rose", "5")
console.log(a)
