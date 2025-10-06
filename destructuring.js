// ********************************* DESTRUCTURING OBJECTS *********************************

const character = { firstName: "Frodo Baggins", race: "Hobbit", age: 50 }

// Senza destructuring
// const firstName = character.firstName
// const race = character.race
// const age = character.age

// Con destructuring
const { firstName, race, age, dob, job } = character
console.log(firstName)
console.log(race)
console.log(age)
console.log(dob) // undefined
console.log(job) // undefined

// ********************************* DESTRUCTURING ARRAYS *********************************

const scores = [100, 200, 300]

// Senza destructuring
const firstScore = scores[0]
const secondScore = scores[1]
const thirdScore = scores[2]
const fourthScore = scores[3] // undefined

// Con destructuring
const [first, , third, fourth] = scores
console.log(first)
console.log(third)
console.log(fourth) // undefined
