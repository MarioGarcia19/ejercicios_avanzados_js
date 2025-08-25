// Ejercicio 4.1
function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i
    }
  }
  return -1
}

// Ejercicio 4.2
function removeItem(array, text) {
  const newArray = [...array] // Creamos una copia del array original
  const index = findArrayIndex(newArray, text)
  if (index !== -1) {
    newArray.splice(index, 1)
  }
  return newArray
}

const mainCharacters = [
  'Luke',
  'Leia',
  'Han Solo',
  'Chewbacca',
  'Rey',
  'Anakin',
  'Obi-Wan'
]

// Pruebas
console.log(findArrayIndex(mainCharacters, 'Leia')) // 1
console.log(findArrayIndex(mainCharacters, 'Rey')) // 4
console.log(findArrayIndex(mainCharacters, 'Darth Vader')) // -1

console.log(removeItem(mainCharacters, 'Leia'))
// ["Luke", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]

console.log(removeItem(mainCharacters, 'Rey'))
// ["Luke", "Leia", "Han Solo", "Chewbacca", "Anakin", "Obi-Wan"]

console.log(removeItem(mainCharacters, 'Darth Vader'))
// Devuelve el array sin cambios
