// Task 1

let movieArray = [
    ["Star Wars", "Bullet Train", "Everything Everywhere All at Once"],
    ["Whiplash", "The Lighthouse", "Past Lives"],
    ["Back to the Future", "Office Space", "Ladybird"]
];

// Task 2

console.log(movieArray[0][0]);
console.log(movieArray[0][1]);
console.log(movieArray[0][2]);
console.log(movieArray[1][0]);
console.log(movieArray[1][1]);
console.log(movieArray[1][2]);
console.log(movieArray[2][0]);
console.log(movieArray[2][1]);
console.log(movieArray[2][2]);

// Task 3

let row = 0;
let item = 0;
console.log(movieArray[row][item]);
row = 0;
item = 1;
console.log(movieArray[row][item]);
row = 0;
item = 2;
console.log(movieArray[row][item]);
row = 1;
item = 0;
console.log(movieArray[row][item]);
row = 1;
item = 1;
console.log(movieArray[row][item]);
row = 1;
item = 2;
console.log(movieArray[row][item]);
row = 2;
item = 0;
console.log(movieArray[row][item]);
row = 2;
item = 1;
console.log(movieArray[row][item]);
row = 2;
item = 2;
console.log(movieArray[row][item]);

// Task 4

for (let i = 0; i < movieArray.length; i++) {
    for (let j = 0; j < movieArray[i].length; j++) {
        console.log(movieArray[i][j]);
    }
}