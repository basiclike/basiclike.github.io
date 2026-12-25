// 실행: dotnet run monster.cs

Monster zombie = new Monster("좀비", 30, 5);
zombie.Attack("용사");
zombie.PrintStatus();
zombie.Save("zombie.txt");

public class Monster
{
    private readonly string _name;
    private readonly int _power;
    private int _hp;

    public Monster(string name, int hp, int power)
    {
        _name = name;
        _hp = hp;
        _power = power;
    }

    // 공격한다. 공격할 때마다 체력이 1 줄어든다
    public void Attack(string target)
    {
        int damage = _power * 2;
        _hp = _hp - 1;
        Console.WriteLine($"{_name}이(가) {target}에게 {damage}의 피해를 주었다!");
    }

    // 상태를 보여 준다
    public void PrintStatus()
    {
        Console.WriteLine($"[상태] {_name} | 체력 {_hp} | 공격력 {_power}");
    }

    // 파일에 저장한다
    public void Save(string path)
    {
        File.WriteAllText(path, $"{_name},{_hp},{_power}");
    }
}
