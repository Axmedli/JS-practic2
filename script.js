// 1. Create a variable with a decimal number and round it to the nearest integer using a suitable method.
var a = 3.34
console.log(Math.round(a))

// 2. Generate a random number between 0 and 10 (inclusive).
const numbers = [0,1,2,3,4,5,6,7,8,9,10]
const randomNumber = numbers[Math.floor(Math.random() * numbers.length)]
console.log(randomNumber)

// 3. Convert a string "42.9" into a number and round it down.
var b = "42.9"
console.log(Math.floor(b))

// 4. Convert a string "99.5" into a number and round it up.
var c = "99.5"
console.log(Math.ceil(c))

// 5. Format a number (like 1234.56789) to have only 2 decimal places.
var d = 12.2131412
console.log(d.toFixed(2))

// 6. Generate a random integer between 1 and 100.
console.log(Math.floor(Math.random()*100))

// 7. Convert a floating number 12.34567 to a string with 3 digits after the decimal point.
var d = 12.34567
console.log(d.toFixed(3).toString())

// 8. Parse the string "100px" and get only the numeric part as a number.
var string = "100px"
console.log(parseInt(string))

// 9. Check if "Hello" can be converted to a valid number.
console.log(Number("Hello"))

// 10. Generate 5 random numbers between 0 and 1 and store them in an array.
var arr = []

while (arr.length < 5) {
  arr.push(Math.random())
}

console.log(arr)
