let myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50]

//1
console.log(myNumbers[0])
console.log(myNumbers[8])

//2
console.log(myNumbers.push(55))
console.log(myNumbers)

//3
console.log(myNumbers.shift())
console.log(myNumbers)

//4
console.log(myNumbers.unshift(5))
console.log(myNumbers)

//5
let list = myNumbers.forEach(num => {
    console.log(num * 3)
})

//6
let multipleOf2 = myNumbers.map(num => num * 2)
console.log(multipleOf2)

//7
let filterNumbers = myNumbers.filter(num => num > 25)
console.log(filterNumbers)

//8
let findNumbers = myNumbers.find(num => num > 30)
console.log(findNumbers)

//9
let findIndexGreaterThan30 = myNumbers.findIndex(num => num > 30)
console.log(findIndexGreaterThan30)

//10
console.log(myNumbers)
console.log(myNumbers.length)