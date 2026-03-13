let arr = [
        [1 , 2 , 3],
        [11, 12 , 13],
        [21, 22 , 23],
    ]

for(let i = 0; i < arr.length; i++){
    for(let j = 0; j < arr[i].length; j++){
        if(i == j){
        console.log(arr[i][j])
        }
    }
}

for(let i = 0; i < arr.length; i++){
    for(let j = 0; j < arr[i].length; j++){
        if((i + j) === (arr.length - 1)){
        console.log(arr[i][j])
        }
    }
}