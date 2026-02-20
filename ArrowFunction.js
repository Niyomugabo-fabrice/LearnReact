hello=()=>{
    return "Hello World";
}
console.log(hello());
// you can also make it more short when the function has only one statement and remove the bracket and the return keyword
greeting=()=>"Good morining";
console.log(greeting() + " Jack");
// also you can pass the parameter inside the arrow function for example
person=(name)=>"My name is "+name;
console.log(person("Kagabo"));
// the arrow function without the parantheses this used when the arrow function only has one parameter.
student=name=>"welcome to our school "+name;
console.log(student("Sandrine"));