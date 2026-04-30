let emptyArray = Array(7);
let filledArray = emptyArray.fill("Hello");
console.log(filledArray);
filledArray.fill("Goodbye", 4, 6);
console.log(filledArray);

let newArray = Array(5)
for (let i = 0; i < 5; i++) {
    newArray[i] = i * 10
}
console.log(newArray)
