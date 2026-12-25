// 실행: dotnet run delegate.cs

Console.WriteLine("1. 메서드를 변수에 담기");
Calc op = Add;
Console.WriteLine(op(5, 3));
op = Subtract;
Console.WriteLine(op(5, 3));

Console.WriteLine("2. 할 일을 넘기기");
Console.WriteLine(Run(Add, 3, 5));
Console.WriteLine(Run(Multiply, 3, 5));

Console.WriteLine("3. 알리는 쪽은 듣는 쪽을 모른다");
Notifier notifier = new Notifier();
Logger logger = new Logger();
CloudBackup backup = new CloudBackup();
notifier.Saved += logger.Write;
notifier.Saved += backup.Copy;
notifier.Save();

Console.WriteLine("4. Action, Func, Predicate");
Action<string> show = ShowMessage;
show("안녕하세요");
Func<int, int, int> sum = Add;
Console.WriteLine(sum(5, 3));
Predicate<int> isEven = IsEven;
Console.WriteLine(isEven(4));

static int Run(Calc work, int a, int b)
{
    return work(a, b);
}

static int Add(int x, int y) { return x + y; }
static int Subtract(int x, int y) { return x - y; }
static int Multiply(int x, int y) { return x * y; }
static void ShowMessage(string text) { Console.WriteLine(text); }
static bool IsEven(int number) { return number % 2 == 0; }

public delegate int Calc(int a, int b);

public delegate void SavedHandler(string message);

public class Notifier
{
    public SavedHandler? Saved;

    public void Save()
    {
        Console.WriteLine("연락처를 저장했습니다.");
        Saved?.Invoke("연락처가 바뀌었습니다.");
    }
}

public class Logger
{
    public void Write(string message) { Console.WriteLine($"[기록] {message}"); }
}

public class CloudBackup
{
    public void Copy(string message) { Console.WriteLine($"[복사] {message}"); }
}
