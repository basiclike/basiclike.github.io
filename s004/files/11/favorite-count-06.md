# 즐겨찾기 요구를 더할 때 고친 곳 (6강, 코드 비하인드) - 예시

비교본(contacts-wpf-06-done)으로 센 결과다. 내 결과와 수가 조금 달라도 된다.

| 파일 | 고친 메서드나 부분 | 왜 고쳤나 |
|---|---|---|
| Contacts.Core/Contact.cs | IsFavorite 프로퍼티 | 연락처가 즐겨찾기인지 담는다 |
| Contacts.Core/SqliteContactRepository.cs | 생성자, GetAll, Add, Update, AddParameters | 표에 열을 더하고 읽고 쓴다 |
| Contacts.Wpf/MainWindow.xaml | 즐겨찾기만 보기 CheckBox, 행 하나 | 화면에 거르는 칸을 둔다 |
| Contacts.Wpf/MainWindow.xaml.cs | FavoriteOnlyCheckBox_Click(새로), ShowContacts | 체크하면 즐겨찾기만 보인다 |
| Contacts.Wpf/ContactDetailsWindow.xaml | 즐겨찾기 CheckBox | 상세 창에서 표시한다 |
| Contacts.Wpf/ContactDetailsWindow.xaml.cs | 생성자, UpdateButton_Click | 값을 채우고 되돌려 넣는다 |
| Contacts.Wpf/Controls/ContactControl.xaml.cs | SetText | 카드에 ★을 붙인다 |

- 고친 파일 수: 7
- 고친 메서드 수: 11 (새로 만든 FavoriteOnlyCheckBox_Click 포함)
- 화면 파일(`MainWindow.xaml.cs`, `ContactDetailsWindow.xaml.cs`)에서 고친 메서드 수: 4
