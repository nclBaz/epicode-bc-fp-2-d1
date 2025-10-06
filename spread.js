const originalArray = [1, 2, 3]
const copiedArray = [...originalArray]

console.log(copiedArray)

const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

const merged = [...arr2, ...arr1]
console.log(merged)

const originalObj = { firstName: "Frodo Baggins", race: "Hobbit", age: 50 }
const copiedObj = { ...originalObj, job: "Ring bearer", age: 40000 }
console.log(copiedObj)

const gandalf = { firstName: "Gandalf", role: "Wizard", age: 1000 }
const mergedObj = { ...originalObj, ...gandalf }
const mergedObj2 = { ...gandalf, ...originalObj }
console.log(mergedObj)
console.log(mergedObj2)
