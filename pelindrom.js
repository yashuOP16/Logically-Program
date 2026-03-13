let num = 123321
let rev = 0 
let orignalNum = num

while(num > 0){
    let digit = num % 10
    rev = rev * 10 + digit
    num = Math.floor(num/10)
}

if(orignalNum === rev){
    console.log('This is pelindrom')
}else{
    console.log('This is not pelindrom')
}

//2

function isPelindrom(str) {
    let rev = "";

    for (let i = str.length - 1; i >= 0; i--) {
        rev = rev + str[i]
    }
    if (str === rev) {
        return "pelindrom"
    }
    return "not pelindrom"
}

console.log(isPelindrom("123"))