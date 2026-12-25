// 실행: dotnet run animals.cs

Console.WriteLine("1. virtual과 override");
List<Animal> animals = new List<Animal>
{
    new Dog { Name = "초코" },
    new Cat { Name = "나비" },
    new Animal { Name = "이름 모를 동물" },
};

foreach (Animal animal in animals)
{
    animal.Speak();
}

Console.WriteLine();
Console.WriteLine("2. abstract");
Shape square = new Square { Side = 3 };
Console.WriteLine($"정사각형 넓이: {square.Area()}");

Console.WriteLine();
Console.WriteLine("3. 오버로딩");
Printer printer = new Printer();
printer.Print(3);
printer.Print("셋");

public class Animal
{
    public string Name { get; set; } = "";

    public virtual void Speak()
    {
        Console.WriteLine($"{Name}: (소리)");
    }
}

public class Dog : Animal
{
    public override void Speak()
    {
        Console.WriteLine($"{Name}: 멍멍");
    }
}

public class Cat : Animal
{
    public override void Speak()
    {
        Console.WriteLine($"{Name}: 야옹");
        base.Speak();
    }
}

public abstract class Shape
{
    public abstract double Area();
}

public class Square : Shape
{
    public double Side { get; set; }

    public override double Area()
    {
        return Side * Side;
    }
}

// 연습: 아래 줄의 주석을 풀면 CS0534
// public class Circle : Shape { }

public class Printer
{
    public void Print(int number)
    {
        Console.WriteLine($"정수 {number}");
    }

    public void Print(string text)
    {
        Console.WriteLine($"문자열 {text}");
    }
}
