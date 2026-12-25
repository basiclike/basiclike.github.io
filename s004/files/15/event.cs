// 실행: dotnet run event.cs

Console.WriteLine("1. 버튼과 레이블");
Button button = new Button();
Label label = new Label();
button.Click += label.Show;
button.Press("클릭!");
// button.Click?.Invoke("누르지 않았는데 누른 척");

Console.WriteLine("2. 3, 6, 9 놀이");
ClapGame game = new ClapGame();
game.Clap += ShowClap;
for (int number = 1; number <= 19; number++)
{
    game.Say(number);
}

ClapGame quietGame = new ClapGame();
quietGame.Say(3);
Console.WriteLine("듣는 쪽이 없어도 끝까지 왔습니다.");

static void ShowClap(object? sender, ClapEventArgs e)
{
    Console.WriteLine($"{e.Number}: 짝");
}

public class Button
{
    public event Action<string>? Click;

    public void Press(string text)
    {
        Click?.Invoke(text);
    }
}

public class Label
{
    public void Show(string text)
    {
        Console.WriteLine($"레이블: {text}");
    }
}

public class ClapEventArgs : EventArgs
{
    public int Number { get; }

    public ClapEventArgs(int number)
    {
        Number = number;
    }
}

public class ClapGame
{
    public event EventHandler<ClapEventArgs>? Clap;

    public void Say(int number)
    {
        int last = number % 10;
        if (last == 3 || last == 6 || last == 9)
        {
            Clap?.Invoke(this, new ClapEventArgs(number));
        }
    }
}
