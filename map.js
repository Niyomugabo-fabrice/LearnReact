let numbers=[1,2,3,4,5,6,7,8,9,10];
let a=[12,13,25];
let b=[...numbers,...a]
n=numbers.filter(add=>add%2!==0);
console.log(n);
squares=numbers.map(S=>S*S);
console.log("-------------------");
console.log(squares);
numbers.push(11);
console.log(numbers);
// alternative way of adding two arrays to make one array
let bigArray=a.concat(numbers)
console.log(b);
console.log(bigArray);
