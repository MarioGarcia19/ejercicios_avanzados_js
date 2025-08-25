function rollDice(sides) {
  // Math.random() genera un número entre 0 (inclusive) y 1 (exclusive)
  // Lo multiplicamos por el número de caras y sumamos 1 para que empiece desde 1
  return Math.floor(Math.random() * sides) + 1
}

// Ejemplos de prueba
console.log(rollDice(6)) // Simula un dado de 6 caras
console.log(rollDice(20)) // Simula un dado de 20 caras
console.log(rollDice(100)) // Simula un dado de 100 caras
