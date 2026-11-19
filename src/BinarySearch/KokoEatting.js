function minEatingSpeed(piles, h) {
  let loopUpperBound = Math.max(...piles)
  let eatingRate = 1

  while (eatingRate <= loopUpperBound) {
   let time =  piles.reduce((acc, currentVal) => {
      return acc + Math.ceil(currentVal / eatingRate)
    }, 0)

    if (time <= h) return eatingRate
    eatingRate++
  }

  return -1
}


let piles = [25, 10, 23, 4]
let h = 4

console.log(minEatingSpeed(piles, h))

// ;((piles = [1, 4, 3, 2]), (h = 9))

// find the max variable
// run while loop till it reaches the biggest element
// run reducer in it, which returns the totals hours of eating banana on the abse of eating rate

// while condition :  run the loop will it reaches the max rate or if the current eating rate is less then h
