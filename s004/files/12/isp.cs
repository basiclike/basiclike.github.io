// 실행: dotnet run isp.cs

Sparrow sparrow = new Sparrow();
Penguin penguin = new Penguin();
BirdKeeper keeper = new BirdKeeper();

keeper.Feed(sparrow);
keeper.Fly(sparrow);
keeper.Feed(penguin);
keeper.Swim(penguin);
// keeper.Fly(new Penguin());

public interface IBird { void Eat(); }
public interface IFlyable { void Fly(); }
public interface ISwimmable { void Swim(); }

public class Sparrow : IBird, IFlyable
{
    public void Eat() { Console.WriteLine("참새가 먹이를 먹는다."); }
    public void Fly() { Console.WriteLine("참새가 날아간다."); }
}

public class Penguin : IBird, ISwimmable
{
    public void Eat() { Console.WriteLine("펭귄이 먹이를 먹는다."); }
    public void Swim() { Console.WriteLine("펭귄이 수영한다."); }
}

public class BirdKeeper
{
    public void Feed(IBird bird) { bird.Eat(); }
    public void Fly(IFlyable bird) { bird.Fly(); }
    public void Swim(ISwimmable bird) { bird.Swim(); }
}
