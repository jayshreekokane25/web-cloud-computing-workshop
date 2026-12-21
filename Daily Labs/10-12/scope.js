// let name = "Jayshree"
// undefined
// function greet(){
//      console.log("Hello" + " " + name)
//  }
// undefined
// greet()
// Hello Jayshree
// undefined


// function greet() {
//     let name = "Jayshree"
// }
// greet()
// console.log("Hello" + " " + name)

function add(num1,num2) {
    let a = num1; 
    let b = num2;
let answer = a + b
return answer;
}
let result = add(5,4)
// console.log(result)
// console.log(a);
// console.log(b);

// let name = "Jayshree";
// if (name=="Jayshree") {
// let lastname = "Kokane";

// console.log(lastname);
// }

// let age = 15;
// if(age>18){
//     console.log("You are eligible to vote");
// }
// else{
//     console.log("You are not eligible to vote");
// }

// let marks=65;
// if(marks>=90){
//     console.log("A+ garde");
// }
// else if(marks>=80) {
//     console.log("A grade");
// }
// else if(marks>=70){
//     console.log("B grade");
// }
// else{
//     console.log("Fail")
// }

// 

// let day = "a";
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//         case 2:
//             console.log("Tuesday");
//         break;
//          case 3:
//             console.log("wednesday");
//         break;
//          case 4:
//             console.log("Thursday");
//         break;
//          case 5:
//             console.log("friday");
//         break;
//          case 6:
//             console.log("saturday");
//         break;
//          case 7:
//             console.log("sunday");
//         break;
//         default:
//             console.log("invalid input")
// }

 //and operator
// let user="xyz";
// let password=1234;
// if(user==="xyz" && password==1234){
//     console.log("login successfull")
// }

//or operator 
// let age=20;
// let isStudent=false;
// if (age>=60 || isStudent===True) {
//     console.log("you're eligible for discount")
// }
// else{
//     console.log("no discount")
// }

// not operator 
// let is_available = false;
// if(!is_available){
//     console.log("product is not available")
// }

// let is_available="true";
// if(is_available !=true){
//     console.log("not available");
// }
// else{
//     console.log("available");
// }

// for loop
// for(let i=1; i<=10; i++){
// console.log(i)
// }

// for loop even nos.
// for(let i=0; i<=20; i+=2){
//     console.log(i)
// }


// for loop reverse order
// for(let i=10; i>=1; i--){
//     console.log(i)
// }

// let sum=0;
// for (let i=0; i<11; i+=2){
//     sum=sum + i
// }
// console.log(sum)


// while loop
// let num=3;
// while(num<=10){
//     console.log(num);
//     num++;
//     break;
// }

// continue eg 
// for(let i=1;i<=10;i++){
//     if(i===5 || i===8){
//         continue;
//     }
//     console.log(i);
// }

// let x=10;
// try{
//     console.log(y);
// }
// catch(error){
//     console.log("an error occured, below are the details");
//     console.log(error.name);
//     }


let filename="abc.txt";
try{
if(filename.endsWith("txt")){
    throw new Error("file format not supported")
} 
}catch (error){
     console.log(error.name)
    console.log(error.message)
}



