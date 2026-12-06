const sentence = " javascript — это просто! "
const clean = sentence.trim()
const res = clean[0].toUpperCase() + clean.slice(1)
console.log(res)

const student = "Иванов Иван"
const group = "ИСР-21"
const score = 4.75
console.log(`Студент ${student}, группа ${group}, средний балл: ${score}`)

const date = "2025-03-15"
const parts = date.split("-")
console.log(`${parts[2]}.${parts[1]}.${parts[0]}`)

const str = "Node.js разработчик"
console.log(str.startsWith("Node"))
console.log(str.endsWith("разработчик"))

const num = 42
console.log(`${num}`.padStart(8, "0"))