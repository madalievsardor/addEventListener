let button = document.querySelectorAll("button")
let input = document.querySelector("input")
let arr = ["Sardor", "Bekzod"]
console.log(arr)
button[0].addEventListener("click", () => {
    arr.unshift(input.value)
    console.log(arr)
})

button[1].addEventListener("click", () => {
    arr.shift()
    console.log(arr)
})

button[2].addEventListener("click", () => {
    arr.push(input.value)
    console.log(arr)
})

button[3].addEventListener("click", () => {
    arr.pop()
    console.log(arr)
})