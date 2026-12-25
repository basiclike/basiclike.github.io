// 실행: dotnet run srp.cs

Console.WriteLine("1. 책임이 둘인 Score");
ScoreWithPrint mixed = new ScoreWithPrint();
mixed.Add(10);
mixed.Print();

Console.WriteLine("2. 책임을 나눈 Score");
Score score = new Score();
ScorePrinter printer = new ScorePrinter();
score.Add(10);
printer.Print(score);

Console.WriteLine("3. 직업을 if로 가르는 전사");
Console.WriteLine($"기사의 피해: {new MixedWarrior("기사", 15).Attack()}");
Console.WriteLine($"도적의 피해: {new MixedWarrior("도적", 15).Attack()}");

Console.WriteLine("4. 직업마다 나눈 전사");
Console.WriteLine($"기사의 피해: {new Knight(15).Attack()}");
Console.WriteLine($"도적의 피해: {new Rogue(15).Attack()}");

// ---- 1. 책임이 둘인 클래스
public class ScoreWithPrint
{
    public int Value { get; private set; }

    public void Add(int x)
    {
        Value += x;
    }

    public void Print()
    {
        Console.WriteLine($"현재 점수: {Value}");
    }
}

// ---- 2. 책임을 나눈 클래스
public class Score
{
    public int Value { get; private set; }

    public void Add(int x)
    {
        Value += x;
    }
}

public class ScorePrinter
{
    public void Print(Score score)
    {
        Console.WriteLine($"현재 점수: {score.Value}");
    }
}

// ---- 3. 직업을 if로 가르는 전사
public class MixedWarrior
{
    private readonly string _job;
    private readonly int _power;

    public MixedWarrior(string job, int power)
    {
        _job = job;
        _power = power;
    }

    public int Attack()
    {
        if (_job == "기사")
        {
            return _power + 5;   // 방패로 한 번 더 친다
        }
        else if (_job == "도적")
        {
            return _power * 2;   // 뒤에서 두 번 찌른다
        }
        return _power;
    }
}

// ---- 4. 직업마다 나눈 전사
public abstract class Warrior
{
    protected int Power { get; }

    protected Warrior(int power)
    {
        Power = power;
    }

    public abstract int Attack();
}

public class Knight : Warrior
{
    public Knight(int power) : base(power) { }

    public override int Attack()
    {
        return Power + 5;        // 방패로 한 번 더 친다
    }
}

public class Rogue : Warrior
{
    public Rogue(int power) : base(power) { }

    public override int Attack()
    {
        return Power * 2;        // 뒤에서 두 번 찌른다
    }
}
