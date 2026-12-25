// 실행: dotnet run shapes.cs

Calculator calculator = new Calculator();
List<IShape> shapes = new List<IShape>
{
    new Rectangle { Width = 10, Height = 5 },
    new Circle { Radius = 7 },
};

foreach (IShape shape in shapes)
{
    Console.WriteLine($"{calculator.ComputeArea(shape):F2}");
}

public interface IShape
{
    double GetArea();
}

public class Rectangle : IShape
{
    public double Width { get; set; }
    public double Height { get; set; }
    public double GetArea() { return Width * Height; }
}

public class Circle : IShape
{
    public double Radius { get; set; }
    public double GetArea() { return Radius * Radius * Math.PI; }
}

// 여기에 Pentagon을 더한다

public class Calculator
{
    public double ComputeArea(IShape shape) { return shape.GetArea(); }
}
