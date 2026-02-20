class Car
{
    constructor(name)
    {
    this.brand=name;
    }
    show()
    {
        console.log("the name of car is "+ this.brand);
    }

}
const myobject=new Car("Toyota");
myobject.show();