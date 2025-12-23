
// Q no - 1 


//  function greet(name){
// console.log(`Hello ${name}`);
//  }
//  greet("haseeb");


// Q no - 2 


// function add(a,b){
//     return a + b ;
// }
// let sum =  add(10, 23 );
// console.log(sum);


// Q no - 3 


// function maxnumber(a,b,c) {
//     if (a > b  && a > c)  {
//         return a ;
//     }else if (b > a && b > c ){
//         return b;
//     }else{
//         return c ;
//     }
// }
// let maxnum =  maxnumber(23,64,5656);
// console.log(maxnum);


// Q no - 4


// function calculateBill(price, quantity) {
//     return price * quantity ;
    
// }
// let finalbill = calculateBill(10,55);

// console.log(finalbill);



// Q no - 5 


// let val =  prompt("What is your name buddy");
// function luckynum(val) {
//     let lucky = Math.random() * 100;
//    let showluckynumber =  alert(`${val} , your lucky number is ${lucky}`);
//    return showluckynumber;
// }
// let final = luckynum(val);
// console.log(final);


// let arr = [90,80,70,60,50,40,30,20,10];

// let newarr = arr.sort(function(a,b){
// return a - b ;
// })
// console.log(arr);
// console.log(newarr);


// let page = 1;
// let hasMore = true;
// let allProducts = [];

// while (hasMore) {
//     let response = await fetch(`/api/products?page=${page}`);
//     let data = await response.json();

//     allProducts.push(...data.items);

//     if (data.nextPage) {
//         page++;
//     } else {
//         hasMore = false;
//     }
// }

// console.log("Fetched Products:", allProducts);


// let cart = [];
// let action = prompt("Type product name to add OR type 'checkout' to finish:");

// while (action !== "checkout") {

//     if (action.trim() === "") {
//         action = prompt("Product name cannot be empty. Try again:");
//         continue;
//     }

//     cart.push(action);
//     console.log(`Added to cart: ${action}`);

//     action = prompt("Add more OR type 'checkout':");
// }

// console.log("Your cart items:");
// console.log(cart);


let email;
let password;
do {
    email = prompt("Enter email:");
     password = prompt("Enter password:");

    if (email === "test@mail.com" && password === "12345") {
        console.log("Login successful!");
       
    } else {
        console.log("Invalid credentials.");
    }


} while (email !== password);

alert("1Login process ended.");
alert("1Login process ended.");
alert("2Login process ended.");
alert("3Login process ended.");
