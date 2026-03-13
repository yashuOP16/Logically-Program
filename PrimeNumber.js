// let num = 17;
// let flag = true;

// if (num <= 1) {
//     flag = false;
// } else {
//     for (let i = 2; i < num; i++) {
//         if (num % i == 0) {
//             flag = false;
//             break;
//         }
//     }
// }

// if (flag) {
//     console.log("This is Prime number")
// } else {
//     console.log("This is not a Prime number")
// }

let num = 17;
let isPrime = true;

for (let i = 2; i < num; i++){
    if(num % i == 0){
        isPrime = false;
        break;
    }
}

if(isPrime){
    console.log("This is Prime number")
}else{
    console.log("This is not a Prime number")
}