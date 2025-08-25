const soundCounts = {}

for (const user of users) {
  for (const sound in user.favoritesSounds) {
    if (soundCounts[sound]) {
      soundCounts[sound] += 1
    } else {
      soundCounts[sound] = 1
    }
  }
}

console.log(soundCounts)
