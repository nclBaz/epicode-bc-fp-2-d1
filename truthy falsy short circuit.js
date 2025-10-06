// ************************************************ TERNARY OPERATOR ***************************************
// const user = {
//   firstName: "Aragorn",
//   age: 10,
// }

// const result = user.age > 17 ? "You can drive" : "You cannot"
// console.log(result)

// // ************************************************ TRUTHY & FALSY *****************************************
// if (false) console.log("Questo codice non verrà eseguito")

// if ("") console.log("Questo codice non verrà eseguito")

// if (0) console.log("Questo codice non verrà eseguito")

// if (undefined) console.log("Questo codice non verrà eseguito")

// if (null) console.log("Questo codice non verrà eseguito")

// if (NaN) console.log("Questo codice non verrà eseguito")

// // Tutto ciò che non è FALSY sarà TRUTHY (quindi all'interno di un if verrà considerato come un TRUE)
// if (123) console.log("Questo codice verrà eseguito")

// if ("A") console.log("Questo codice verrà eseguito")

// if (user) console.log("Questo codice verrà eseguito")

// if ([]) console.log("Questo codice verrà eseguito")

// if ({}) console.log("Questo codice verrà eseguito")

// ************************************************** SHORT CIRCUIT ****************************************

// &&
const isAdmin = false
const showAdminMenu = function () {
  return "Ecco il menù per soli admin"
}

const menù = isAdmin && showAdminMenu() // Ci servirà in React per fare cose tipo: se questa condizione è vera allora mostra questo elemento nella pagina, oppure non mostrare niente
console.log(menù)

// ||
const user = { name: "Aragorn", age: 500, username: "aragorn_500" }
const username = user.username || "No username"
console.log(username)

// ??
const posts = [
  { title: "Java", likes: 0 },
  { title: "JS", likes: 100 },
]

// const firstPostLikes = posts[0].likes || "NO DATA" <-- Ci può restituire un risultato poco veritiero a causa del fatto che 0 e "" sono considerati FALSY. Il Nullish Coalescing operator ?? invece non cade nel tranello e considera 0 e "" come valori validi
const firstPostLikes = posts[0].likes ?? "NO DATA"
console.log(firstPostLikes)
