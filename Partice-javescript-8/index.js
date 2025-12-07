
//  first class fun ex; 

// function haseeeb(val) {
//     val();
// }
// haseeeb(function(){
//     console.log("hey");   
// });



// function highorder(val) {
    
// }
// highorder(function (){
    
// });

// function highorder() {
//     return function(){
//     }
// }
// highorder();

// this is pure fun 

// let a = 12 ;
// function name() {
//     console.log("haseeb");
    
// }

// this is impure function

// let b = 2;
// function ball(params) {
//     b++;
// }

// Closures fun hain 

// function abcd() {
//     let a = 12;
//     return function(){
//         console.log(a);
        
//     }
// }


// iffe 
// (function(){})();

// let arr = [12,3,43,34,4];
// let ans = arr.map(val =>{
//     return val + 100;
// })

// console.log(ans);


// arr.forEach( function(val) {
//     val + 100;
// })

// console.log(arr);

// let arr = [12,3,43,34,4];

let obj = {
name: " haseeb",
age: 24,
email: "haseb311@gmial",
};
// obj.name
// obj['name']
 
// let {name,age} = obj
// console.log(age);

for(let key in obj){
    // console.log(key);
    console.log(key ,obj[key]);
    
}
Object.keys(obj);
Object.entries(obj);
Object.assign({}, obj);
Object.assign({price: 120}, obj);
obj?.age