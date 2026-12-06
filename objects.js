const book = {
  title: "Мастер и Маргарита",
  author: "Булгаков М.А.",
  year: 1967,
  pages: 480,
  available: true,
  info() {
    return `«${this.title}», ${this.author}, ${this.year} г., ${this.pages} стр.`
  }
}
console.log(book.info())

const { title, author, rating = 0 } = book
console.log(title, author, rating)

const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false }
]

const passedStudents = students.filter(s => s.passed)
const passedNames = passedStudents.map(s => s.name)
console.log(passedNames)

const best = students.find(s => s.grade > 4.5)
console.log(best)

const totalGrade = students.reduce((acc, s) => acc + s.grade, 0)
console.log((totalGrade / students.length).toFixed(2))

function mergeUsers(user1, user2) {
  return { ...user1, ...user2 }
}

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
console.log(mergeUsers(u1, u2))

function countByField(arr, field) {
  const result = {}
  for (const item of arr) {
    const val = item[field]
    if (result[val]) {
      result[val] += 1
    } else {
      result[val] = 1
    }
  }
  return result
}
console.log(countByField(students, "passed"))