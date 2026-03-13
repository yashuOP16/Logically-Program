let n = 5
for (let i = 1; i <= n; i++) {
    let str = '';
    for (let j = 1; j <= i; j++) {
        str = str + `${j}`
    }
    console.log(str)
}

// let n = 5 ; 

// for(let i = 1; i <= n ; i++){
//     let str = "" 
//     for(let j = 1; j <= i ; j++){
//         str+="* "
//     }

//     console.log(str)
// }

let m = 5;
for (let i = n; i >= 1; i--) {
    let str = '';
    for (let j = 1; j <= i; j++) {
        str = str + `${j}`
    }
    console.log(str)
}