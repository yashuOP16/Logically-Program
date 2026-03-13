            
let mat = [
    [2,3,4],
    [5,6,7],
    [8,9,10]
    ]

let n = mat.length;

let blackSum = 0;
let whiteSum = 0;

for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {

    if ((i + j) % 2 === 0) {
      blackSum += mat[i][j];
    } else {
      whiteSum += mat[i][j];
    }

  }
}

console.log(blackSum);
console.log(whiteSum);