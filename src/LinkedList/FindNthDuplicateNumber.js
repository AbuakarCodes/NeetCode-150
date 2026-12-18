function findDuplicate(nums) {
  let map = new Map()
  for (let e of nums) {
    if (map.has(e)) return e
    else map.set(e, e)
  }
}
