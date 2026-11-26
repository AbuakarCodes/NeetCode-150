// function minEatingSpeed(piles, h) {
//   let loopUpperBound = Math.max(...piles)
//   let eatingRate = 1

//   while (eatingRate <= loopUpperBound) {
//    let time =  piles.reduce((acc, currentVal) => {
//       return acc + Math.ceil(currentVal / eatingRate)
//     }, 0)

//     if (time <= h) return eatingRate
//     eatingRate++
//   }

//   return -1
// }

function minEatingSpeed(piles, h) {
  let eatingRates = Array.from({ length: Math.max(...piles) }, (_, i) => i + 1)
  let validResult = null

  let left = 0
  let right = eatingRates.length - 1

  while (left <= right) {
    let mid = Math.floor((left + right) / 2)
    let time = piles.reduce((acc, currentVal) => {
      return acc + Math.ceil(currentVal / eatingRates[mid])
    }, 0)

    if (time <= h) {
      validResult = eatingRates[mid]
      right = mid - 1
    } else if (time > h) {
      left = mid + 1

    }
  }

  return validResult
}


// function minEatingSpeed(piles, h) {
//   let eatingRates = Array.from({ length: Math.max(...piles) }, (_, i) => i + 1)
//   let validResult = null

//   let left = 0
//   let right = eatingRates.length - 1

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2)
//     let time = piles.reduce((acc, currentVal) => {
//       return acc + Math.ceil(currentVal / eatingRates[mid])
//     }, 0)

//     if (time <= h) {
//       validResult = eatingRates[mid]
//       right = mid - 1
//     } else if (time > h) {
//       left = mid + 1
//     }
//   }

//   return validResult
// }

let piles = [4, 10, 23, 25]
let h = 4

console.log(minEatingSpeed(piles, h))
