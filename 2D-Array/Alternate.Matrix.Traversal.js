let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

let m = arr.length;
let n = arr[0].length;

let output = '';

for (let i = 0; i < m; i++) {

    if (i % 2 == 0) {
        for (let j = 0; j < n; j++) {
            output = output + arr[i][j] + " ";
        }
    } else {
        for (let j = n - 1; j >= 0; j--) {
            output = output + arr[i][j] + " ";
        }
    }
}
console.log(output)