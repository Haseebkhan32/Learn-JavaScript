

// Q , no 1

let countries = ["Pakistan", "India","China", "France", "Russia", ];
for (let count of countries) {
    console.log(count);
    
}

// Q , no 2

countries.push("Uk");
countries.pop();


// Q , no 3

countries.includes("Turkey");


// Q , no 4


let arr = [];
for (let index = 1; index <= 50;  index++ ) {
arr.push(index);
}

for (let a  of arr) {
    
    if (a % 2 === 0 ) {
        console.log(a)
    }
}




// Q , no 5



// let ary = [200,444,3443,334343]
// // function maxnumb () {
// //     let max = ary[0]
// //     for (let i = 1 ; i < ary.length; i++) {
// //         if ( ary[i] > max ) {
// //             max = ary[i];
// //         }
// //     }
// //     return max ; 
// // }
// // let ans  = maxnumb();
// // console.log(ans);



// Learn a new thing 

//  let data = [434,343,265,654];
// function Bignum (data) {
//     return Math.max(...data);
// }
// let ans = Bignum(data);
// console.log(ans);

