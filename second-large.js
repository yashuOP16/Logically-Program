let arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
let first = arr[0]
let second = arr[0]

for (let i = 1; i < arr.length; i++) {
    if (arr[i] > first) {
        second = first;
        first = arr[i];
    } else if (arr[i] > second && arr[i] != first){
        second = arr[i]
    }
}

// console.log("first largest number is " + first)
console.log("second largest number is " + second)