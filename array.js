// array in Javascript can be an object  for example
const Person=[
    Names={"FirstName":"Niyomugabo","LastName":"Fabrice"},
    Address={"Country":"Rwanda","City":"Kigali","District":"Nyarugenge"},
    age=22,
]
console.log(Person);
console.log(Names);
console.log(Address);
// array also has the method that changes array to string for example
const numbers=[20,14,10,31,13,1];
S=numbers.toString();
console.log(S);
sn=numbers.sort();
console.log(sn);
names=["Kagabo","Fabrice","Mugabo","Keza","Musa"];
console.log(names.sort());
//that means that array can sort the element both number and the strings 
//let us see the array Loop
for(let i=0;i<names.length;i++) // normal for loop in js array
{
    console.log(names[i]);
}

