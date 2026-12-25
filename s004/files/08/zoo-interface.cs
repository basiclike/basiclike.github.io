// 실행: dotnet run zoo-interface.cs

Console.WriteLine("1. 인터페이스");
Zoo zoo = new Zoo();
zoo.AddAnimal(new Cat());
zoo.AddAnimal(new Dog());
zoo.Run();

Console.WriteLine();
Console.WriteLine("2. 의존성 주입");

// 1. 생성자 주입
ConstructorZoo constructorZoo = new ConstructorZoo(new Dog());
constructorZoo.Run();

// 2. 메서드 주입
MethodZoo methodZoo = new MethodZoo();
methodZoo.Run(new Cat());

// 3. 인터페이스 주입
InterfaceZoo interfaceZoo = new InterfaceZoo();
IAnimalReceiver receiver = interfaceZoo;
receiver.SetAnimal(new Dog());
interfaceZoo.Run();

// 4. 서비스 로케이터
LocatorZoo locatorZoo = new LocatorZoo();
locatorZoo.Run();

public interface IAnimal
{
    void Speak();
}

public class Cat : IAnimal
{
    public void Speak() { Console.WriteLine("Meow"); }
}

public class Dog : IAnimal
{
    public void Speak() { Console.WriteLine("Bark"); }
}

public class Zoo
{
    private readonly List<IAnimal> _animals = new List<IAnimal>();

    public void AddAnimal(IAnimal animal)
    {
        _animals.Add(animal);
    }

    public void Run()
    {
        foreach (IAnimal animal in _animals)
        {
            animal.Speak();
        }
    }
}

// 1. 생성자 주입: 만들 때 넣어 준다
public class ConstructorZoo
{
    private readonly IAnimal _animal;

    public ConstructorZoo(IAnimal animal)
    {
        _animal = animal;
    }

    public void Run() { _animal.Speak(); }
}

// 2. 메서드 주입: 쓸 때마다 메서드로 넣어 준다
public class MethodZoo
{
    public void Run(IAnimal animal) { animal.Speak(); }
}

// 3. 인터페이스 주입: 넣어 받는 메서드를 인터페이스로 약속한다
public interface IAnimalReceiver
{
    void SetAnimal(IAnimal animal);
}

public class InterfaceZoo : IAnimalReceiver
{
    private IAnimal? _animal;

    public void SetAnimal(IAnimal animal) { _animal = animal; }

    public void Run() { _animal?.Speak(); }
}

// 4. 서비스 로케이터: 쓰는 클래스가 등록소에 직접 물어 꺼낸다
public static class AnimalLocator
{
    public static IAnimal Current { get; set; } = new Cat();
}

public class LocatorZoo
{
    public void Run() { AnimalLocator.Current.Speak(); }
}
