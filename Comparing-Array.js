function arrayProblem(arrA, arrB) {

    let sumA = 0;
    let sumB = 0;

    for (let i = 0; i < arrA.length; i++) {
        sumA += arrA[i];
        sumB += arrB[i];
    }

    if (sumA > sumB) {
        return "First array is larger";
    }
    else if (sumB > sumA) {
        return "Second array is larger";
    }
    else {
        return "Both are equal";
    }

}

let arrA = [1, 2, 3];
let arrB = [4, 5, 6];
console.log(arrayProblem(arrA, arrB));
