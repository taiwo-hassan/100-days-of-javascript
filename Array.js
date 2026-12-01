const prompt =require("prompt-sync");

number= [1,2,3,4,5] ;
length=number.length;
for (count=0;count < length;count++) { 
let sum =number[count] *2;
number[count]=sum;
console.log(number[count]);
}











const prompt = require("prompt-sync")();
let array=[];
for (num=0;num<5;num++) { 
let number = prompt ("enter numbers :   ");
array[num]=number;
}
length=array.length;
for (count=0;count < length;count++) { 
let sum =array[count] *2;
array[count]=sum;
console.log(array[count]);
}







const prompt = require("prompt-sync")();
let counter= "" ;
let array=[];
let num = 0;
while (counter != "done") { 
let number = prompt ("enter numbers :   ");
counter = prompt ("enter done to quit  :  ");
array[num]=number;
num++;}
length=array.length;
for (count=0;count < length;count++) { 
let sum =array[count] *2;
array[count]=sum;
console.log(array[count]);
}





const prompt = require("prompt-sync")();
let counter= "" ;
let array=[];
let num = 0;
while (counter != "done") { 
let number = prompt ("enter numbers :   ");
counter = prompt ("enter done to quit  :  ");
array[num]=number;
num++;}
length=array.length;
let add=0;
for (count=0;count < length;count++) { 
let sum =array[count] *2;
array[count]=sum;
add += array[count];
console.log(array[count]);
}
console.log("Sum = " + add );
let mean = add/ length;
console.log("MEAN = " + mean );
console.log(array);




