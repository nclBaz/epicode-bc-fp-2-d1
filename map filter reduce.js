const characters = [
  {
    firstName: "Frodo",
    race: "Hobbit",
    age: 50,
  },
  {
    firstName: "Aragorn",
    race: "Human",
    age: 500,
  },
  {
    firstName: "Legolas",
    race: "Elf",
    age: 5000,
  },
  {
    firstName: "Gimli",
    race: "Dwarf",
    age: 499,
  },
]

console.log(characters)

const charactersNames = characters.map(element => element.firstName + " <--")
// A partire da un array di 4 OGGETTI, ottengo un array di 4 STRINGHE
console.log(charactersNames)

const charactersAges = characters.map(element => element.age)
// A partire da un array di 4 OGGETTI, ottengo un array di 4 NUMERI
console.log(charactersAges)

const youngCharacters = characters.filter(character => character.age < 1800)
// A partire da un array di 4 OGGETTI, ottengo un array di 3 OGGETTI (gli unici che passano il test sull'età)
console.log(youngCharacters)

const total = characters.filter(character => character.age < 1800).reduce((partialSum, character) => partialSum + character.age, 0)
// 0 è il valore del cosiddetto ACCUMULATOR (qua stiamo chiamando partialSum)
// Ad ogni iterazione il valore dell'accumulator cambia in base al criterio definito nel body
// della arrow function (nel nostro caso una somma)
console.log(total)
