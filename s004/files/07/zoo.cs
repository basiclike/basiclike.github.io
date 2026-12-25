// 실행: dotnet run zoo.cs

Zoo zoo = new Zoo();
zoo.Run();

class Cat
{
    public void Speak() { Console.WriteLine("Meow"); }
}

class Dog
{
    public void Speak() { Console.WriteLine("Bark"); }
}

class Zoo
{
    private Cat cat;
    private Dog dog;

    public Zoo()
    {
        cat = new Cat();
        dog = new Dog();
    }

    public void Run()
    {
        cat.Speak();
        dog.Speak();
    }
}
