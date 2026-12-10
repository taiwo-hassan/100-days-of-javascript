const prompt =  require ("prompt-sync")();
Student=Number(prompt("Enter number of Student : "));
Quiz=Number(prompt("Enter number of Quiz conducted : "));
let average=0;
let array = [];
let number = [];
let index=0;
for (let count=1 ; count <= Student ; count++)   { 
console.log(`Student ${count}:  `);

let sum=0;
for (let counter= 1 ; counter <= Quiz;counter++)  { 
console.log(`Quiz ${counter}:`);
score=Number(prompt(`Enter score for  quiz ${counter} : `));
sum+=score;
number[counter-1]=score;
}
average= sum/Quiz;
array[index]=average;
index++
}

console.log(array,number);

