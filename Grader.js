const prompt =  require ("prompt-sync")();
Student=Number(prompt("Enter number of Student : "));
Quiz=Number(prompt("Enter number of Quiz conducted : "));
let average=0;
let array = [];
let number = [];
let index=0;
let sum=0;
for (let count=1 ; count <= Student ; count++)   { 
console.log(`Student ${count}:  `);


number[index]=[];
for (let counter= 1 ; counter <= Quiz;counter++)  { 
console.log(`Quiz ${counter}:`);
score=Number(prompt(`Enter score for  quiz ${counter} : `));

number[index][counter-1]=score;
}
index++
}
let inner=1;
let outer=0;
for (let point = 0 ; point < Quiz; point++)   { 
sum=0;
sum+=number[outer][point] + number[inner][point];
average=sum/Student;
array[point]=average;}

console.log("========== QUIZ GRADE REPORT ===========");
process.stdout.write("STUDENT   ");
for(let display=1 ; display <= Quiz ;display++) { 
process.stdout.write("    Q"+ display);  }
process.stdout.write("  Average"); 
console.log();
console.log("----------------------------------");
console.log();
let present=0;
let add=0;

for (let display1=1;display1 <= Student;display1++){
process.stdout.write("Student " + display1 +" :  ");
for ( ; present < display1; present++) {
let length=number[present].length;
let pick=0;
for (; pick < length; pick ++) {
process.stdout.write(number[present][pick]+  "  " );
process.stdout.write("   ");
add=add+number[present][pick];
}

average=add/Student;
console.log(average);}
console.log();
}
console.log("----------------------------------");
console.log("Quiz averages : " ,array);

