// let x = "20";

// if (x !== 20) {
//     x = Number(x);
//     console.log(typeof x)
// }

// let grade = 30


// let userName = "ioane"
// let lastName = "chilashvili"
// let userAge = 15
// let isStudent = true

// console.log(userName, typeof isStudent)


// let x = 60
// let y = 50
// let z = 100

// if(x < y){
//     console.log(`${y} metia`)
// }else if(x > y){
//     console.log(`${x} metia`)
// }


// if(x > y && x > z){
//     console.log("Hello")
// }else{
//     console.log("Hllooo")
// }

// let day = 1

// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesay")
//         break;
//     case 4:
//         console.log("Thursday")
//         break;
//     case 5:
//         console.log("Friday")
//         break;
//     case 6:
//         console.log("Saturday")
//         break;
//     case 7:
//         console.log("Sunday")
// }

// if (day == 1) {
//     console.log("Monday")
// }

// let nickName = "johnny"

// function printNickName(){
//     console.log(nickName);
// }

// printNickName();

// let address = "tbilisi"

// function printAddress(){
//     console.log(address);
// }

// printAddress();

// function multiply(x, y){
//     console.log(x * y);
// }

// multiply(1, 2);
// multiply(5, 2);
// multiply(6, 5);

// let name = "ioane"
// let age = 15
// let birthDate = "2011/01/21"

// function printInfo(name, age, birthyear){
//     console.log(`` )
// }

let btn = document.querySelector(".btn");

console.log(btn);

btn.textContent = "Hello";
btn.style.backgroundColor = "purple";
btn.style.borderRadius = "50px";
btn.style.border = "dashed";

let background = 1;

btn.addEventListener("click" , function sayHello() {
    console.log("Hello")
    if (background === 1) {
        btn.style.backgroundColor = "purple";
        background = 2;
    } else if (background === 2) {
        btn.style.backgroundColor = "green";
        background = 1;
    }
});