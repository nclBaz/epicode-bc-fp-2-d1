const name = "Aragorn"
const title = "King of Gondor"
const age = 87

// Senza Template Literals
const text = "My name is " + name + ", I am the " + title + " and I am " + age + " years old."
console.log(text)
// Con Template Literals
const textTemplateLiteral = `My name is ${name}, 
I am the ${title} and I am ${age} years old.`
console.log(textTemplateLiteral)
