class Animal
{
    eat()
    {
        console.log("Eating")
    }
    sleep()
    {
        console.log("Sleeping")
    }
}

class Dog extends Animal
{
    bark()
    {
        console.log("Barking")
    }
}

class Cat extends Animal
{
    meow()
    {
        console.log("Meowing")
    }
}

class Lion extends Animal
{
    roar()
    {
        console.log("Raoring");
    }
}

class puppy extends Dog
{
    play()
    {
        console.log("Playing")
    }
}