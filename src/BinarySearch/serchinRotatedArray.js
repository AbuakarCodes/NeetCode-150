function search(nums, target) {
  let left = 0
  let right = nums.length - 1

  while (left <= right) {
    // used (<=) because Include the last remaining element
    let mid = Math.floor((left + right) / 2)

    if (target === nums[mid]) return mid

    // if left is sorted
    if (nums[left] <= nums[mid]) { // used (<=) Left half can be sorted even with equality
      if (target >= nums[left] && target < nums[mid]) right = mid - 1 // used (>=) Include the left boundary
      else left = mid + 1
    }
    //  if right is sorted
    else {
      if (target > nums[mid] && target <= nums[right]) left = mid + 1 // used (<=) Include the right boundary
      else right = mid - 1
    }
  }

  return -1
}

let nums = [4, 5, 6, 7, 0, 1, 2]
let target = 0
nums = [1, 3]
target = 3
console.log(search(nums, target))
