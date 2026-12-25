// 실행: dotnet run birds.cs

BirdHandler handler = new BirdHandler();

Console.WriteLine("1. 참새와 펭귄");
Sparrow sparrow = new Sparrow();
Penguin penguin = new Penguin();
handler.HandleEat(sparrow);
handler.HandleFly(sparrow);
handler.HandleEat(penguin);
// handler.HandleFly(penguin); // 펭귄은 IFlyable이 아니어서 빌드되지 않는다

Console.WriteLine();
Console.WriteLine("2. 오리를 더하면");
Duck duck = new Duck();
handler.HandleEat(duck);
handler.HandleFly(duck);
handler.HandleSwim(duck);
handler.HandleSwim(penguin);

public abstract class Bird
{
    public abstract void Eat();
}

public interface IFlyable
{
    void Fly();
}

public interface ISwimmable
{
    void Swim();
}

public class Sparrow : Bird, IFlyable
{
    public override void Eat() { Console.WriteLine("참새가 먹이를 먹는다."); }
    public void Fly() { Console.WriteLine("참새가 날아간다."); }
}

public class Penguin : Bird, ISwimmable
{
    public override void Eat() { Console.WriteLine("펭귄이 물고기를 먹는다."); }
    public void Swim() { Console.WriteLine("펭귄이 헤엄친다."); }
}

public class Duck : Bird, IFlyable, ISwimmable
{
    public override void Eat() { Console.WriteLine("오리가 먹이를 먹는다."); }
    public void Fly() { Console.WriteLine("오리가 날아간다."); }
    public void Swim() { Console.WriteLine("오리가 헤엄친다."); }
}

public class BirdHandler
{
    public void HandleEat(Bird bird) { bird.Eat(); }
    public void HandleFly(IFlyable bird) { bird.Fly(); }
    public void HandleSwim(ISwimmable bird) { bird.Swim(); }
}
