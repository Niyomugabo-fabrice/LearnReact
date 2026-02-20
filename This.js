// "this" keywork is the object that calling the function.
// and it's value depends on when it is used for example THIS IN OBJECT
student={
    name:"Mugabo",
    greet: function()
    {
        console.log("hello, "+this.name);
    }
}
student.greet()
// "this" in the normal function
class Car
{
    constructor(name)
    {
        this.name="Toyota";
    }
    show()
    {
        console.log("Name of the car was "+ this.name);
    }
}
const myobject=new Car();
myobject.show();
// "this " keyword in the arrow function
//in the arrow function "this "key word presents the Head object no matter who called the function
class Person
{
    constructor(name)
    {
        this.Name=name;
    }
    sayhello=()=>{
        console.log("Hello, "+ this.Name);
    }
}
const myobj=new Person("Kagabo");
myobj.sayhello();

