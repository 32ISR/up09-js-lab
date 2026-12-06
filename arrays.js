
const grades = [4, 5, 3, 5, 2, 4, 5, 3]
const sum = grades.reduce((acc, el) => acc + el, 0)
const avg = sum / grades.length
console.log(avg.toFixed(2))

const filtered = grades.filter(el => el > 3)
const mapped = filtered.map(el => `Оценка: ${el}`)
console.log(mapped)

const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
fruits.sort()
console.log(fruits.join(", "))

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]

const cheap = products.filter(item => item.price < 10000)
console.log(cheap)

const names = products.map(item => item.name)
console.log(names)

const totalPrice = products.reduce((acc, item) => acc + item.price, 0)
console.log(totalPrice)

const nums = [12, 45, 7, 33, 18]
console.log(nums.some(n => n > 40))
console.log(nums.every(n => n > 5))