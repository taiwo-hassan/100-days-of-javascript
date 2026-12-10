const prompt = require("prompt-sync")();
let number=Number(prompt("enter number "));
let sum=0;
if (number < 0 ) { 
number*= -1 ; }
while (Math.floor(number/10!==0)) { 
let digit= Math.floor(number%10);
Math.floor(number/=10);
sum+=digit;

}
number=sum;
if (sum > 9)   {
sum=0;
while (Math.floor(number/10!==0)) { 
let digit= Math.floor(number%10);
Math.floor(number/=10);
sum+=digit;

}
console.log(sum);
}
else {
console.log(sum);}
