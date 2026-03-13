const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let input = [];

rl.on("line", (line) => {
  input.push(line);
});

rl.on("close", () => {

  let t = Number(input[0]); 
  let index = 1;

  for (let k = 0; k < t; k++) {

    let n = Number(input[index++]);

    if (n % 2 === 0) n--;   

    // Upper part
    for (let i = 1; i <= n; i += 2) {

      let line = "";

      for (let s = 1; s <= (n - i) / 2; s++) {
        line += "  ";
      }

      for (let j = 1; j <= i; j++) {
        line += "* ";
      }

      console.log(line);
    }

    // Lower part
    for (let i = n - 2; i >= 1; i -= 2) {

      let line = "";

      for (let s = 1; s <= (n - i) / 2; s++) {
        line += "  ";
      }

      for (let j = 1; j <= i; j++) {
        line += "* ";
      }

      console.log(line);
    }

  }

});
