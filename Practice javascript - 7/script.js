// Q no - 1

// let index = 1;
// while (index < 10) {
//     console.log(index);
//     index++;

// }

// Q no - 2 

// let index = 1;
// while (index <= 15) {
//    if(index % 2 === 1 ){
//     console.log(index);
//    }
//     index++;
// }

// Q no 3


// let index = 1;
// while (index <= 50) {
//     console.log(index * 5);

// let mut = 5 * index;
// console.log(mut) ;
// index++
// }

//     console.log(`7 x ${i} = ${i * 7}`);


// Q no 4

// let saveoin = 1234;
// let userpin ;
// while (userpin !== saveoin){
//         userpin = prompt("Enter a Pin");
//         if(userpin == saveoin){
//                 alert("Access Granted");
//         break ;
//     }
// }


// Q no 5 

// let guessnumber ;
// let Secretnumber = 7

// while (guessnumber !== Secretnumber){ 
//     guessnumber = prompt("find a Secret Number");
//     if(guessnumber == Secretnumber){
//         alert("Congrat You Guess a Right Number");
//         break;
//     }
// } 

// Q no 6

// let alarm;

// while (alarm !== "stop") {
//     alert("⏰ Wake up!");
//     alarm = prompt("“Type stop to turn off the alarm”");
//     if (alarm == "stop") {
//         alarm("ok alram stop ");
//     }
// }

// Q no -1  Do while 

// let i = 1;
// do {
//     console.log(i);
//     i++
// } while (i< 6);

// Q no -2  Do while 

// let num = +prompt("Give a number");
// let i = 0 ;
// do {
//     console.log("Hello");
//     i++;

// } while (i < num);

// Q no - 3  Do while 

// let menu ;
// alert("menu");
// do {
//      menu = prompt("if You wants to see again.");
//     if (menu == "yes") {
//         alert("menu");
//     }

// } while (menu == "yes");



// let candy ;
// alert("🍬 You ate a candy!");
// do {
//      candy = prompt("Do you want more? (yes/more/no)");
//     if (candy == "yes") {
//         alert(" Eat another candy");
//     }

// } while (candy == "yes");


let magic ; 
let Secret = "Khulja sim sim";

do {
    magic = prompt("“Say the magic word”");
    if ( magic == Secret) {
        alert(" The door is open!");
    }else{
        alert("❌ Wrong word, try again!")
    }

} while (magic !== Secret);