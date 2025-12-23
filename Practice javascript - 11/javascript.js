
// Q no 1 Use map() to convert an array of prices to discounted prices.

let prices = [ 100, 500, 300];
 let discountPercent = 20;

  let finalPrices   = prices.map( p => {
      let discountAmount = p * (discountPercent / 100);
       return p - discountAmount;
  }); 
console.log(finalPrices);

// Q no 2 Use filter() to keep only names longer than 4 characters.

let namee = ["Haseeb", "Ali","Najeeb", "Bilal", "Raza" ];

let lengthchecker = namee.filter( a => a.length > 4);
console.log(lengthchecker);


// Q no 3 Use find() to locate the first even number in an array.

let num = [ 1,3,5,7,9,2];
let result = num.find( N => N % 2 == 0 );
console.log(result);

// Q no 4 Use forEach() to print each student’s roll number.

let obj = [
   { stustudent : "haseeb", roll: 129023},
   { stustudent : "haseeb", roll: 129023}
];

obj.forEach( (obj)=> {
   console.log(obj.roll)
})