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

