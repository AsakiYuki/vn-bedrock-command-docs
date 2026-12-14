---
title: /scoreboard
---

# /scoreboard

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Theo dõi, tính toán và hiển thị điểm số cho các mục tiêu (objective) của Player, Entity hoặc tên giả trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/scoreboard objectives add <objective: SCOREBOARDOBJECTIVES> dummy [displayName: ID]
/scoreboard objectives remove <objective: SCOREBOARDOBJECTIVES>
/scoreboard objectives list
/scoreboard objectives setdisplay <displaySlot: SCOREBOARDDISPLAYSLOTSORTABLE> [objective: SCOREBOARDOBJECTIVES] [sortOrder: SCOREBOARDSORTORDER]
/scoreboard objectives setdisplay belowname [objective: SCOREBOARDOBJECTIVES]
/scoreboard players list [playername: WILDCARDSELECTION]
/scoreboard players reset <player: WILDCARDSELECTION> [objective: SCOREBOARDOBJECTIVES]
/scoreboard players test <player: WILDCARDSELECTION> <objective: SCOREBOARDOBJECTIVES> <min: WILDCARDINT> [max: WILDCARDINT]
/scoreboard players random <player: WILDCARDSELECTION> <objective: SCOREBOARDOBJECTIVES> <min: INT> <max: INT>
/scoreboard players <action: SCOREBOARDPLAYERSNUMACTION> <player: WILDCARDSELECTION> <objective: SCOREBOARDOBJECTIVES> <count: INT>
/scoreboard players operation <targetName: WILDCARDSELECTION> <targetObjective: SCOREBOARDOBJECTIVES> <operation: OPERATOR> <selector: WILDCARDSELECTION> <objective: SCOREBOARDOBJECTIVES>
```

- `<objective: SCOREBOARDOBJECTIVES>` là tên định danh của mục tiêu
  - Trong `objectives setdisplay`, bỏ qua `[objective: SCOREBOARDOBJECTIVES]` sẽ ẩn bảng điểm đang hiện ở vị trí đó
  - Trong `players reset`, bỏ qua `[objective: SCOREBOARDOBJECTIVES]` sẽ xóa điểm ở tất cả các mục tiêu
- `dummy` là tiêu chí của mục tiêu, chỉ thay đổi điểm khi dùng Command
- `[displayName: ID]` là tên hiển thị của mục tiêu trên màn hình
  - Bỏ qua thì dùng luôn tên của `<objective: SCOREBOARDOBJECTIVES>`
  - Nếu có dấu cách thì đặt trong dấu ngoặc kép, ví dụ `"Xu vàng"`
- `<displaySlot: SCOREBOARDDISPLAYSLOTSORTABLE>` là vị trí hiển thị bảng điểm: `list` (danh sách Player trong màn hình tạm dừng) hoặc `sidebar` (cạnh phải màn hình)
- `[sortOrder: SCOREBOARDSORTORDER]` là thứ tự sắp xếp điểm: `ascending` (tăng dần) hoặc `descending` (giảm dần)
- `<action: SCOREBOARDPLAYERSNUMACTION>` là thao tác thay đổi điểm: `set` (đặt giá trị), `add` (cộng thêm) hoặc `remove` (trừ bớt)
- `<player: WILDCARDSELECTION>` là đối tượng được chỉnh hoặc xóa điểm
  - Có thể là tên Player, bộ chọn như `@s`, `@a`, `@e`, tên giả (một tên tự đặt không phải Player), hoặc `*` (tất cả đối tượng đang có điểm)
- `<count: INT>` là số điểm nguyên cần đặt, cộng hoặc trừ
- `objectives list` liệt kê mọi mục tiêu đang có
- `objectives setdisplay belowname [objective]` hiển thị điểm ngay dưới tên Player (trên đầu nhân vật)
- `players list [playername]` liệt kê điểm của một đối tượng, bỏ qua tên thì liệt kê mọi đối tượng có điểm
- `players test <player> <objective> <min> [max]` kiểm tra điểm có nằm trong khoảng không, dùng để rẽ nhánh trong Command Block
- `players random <player> <objective> <min> <max>` đặt điểm thành một số ngẫu nhiên trong khoảng
- `<targetName: WILDCARDSELECTION>` là đối tượng nhận kết quả sau phép tính trong `operation`
- `<targetObjective: SCOREBOARDOBJECTIVES>` là mục tiêu nhận kết quả sau phép tính trong `operation`
- `<operation: OPERATOR>` là phép toán giữa hai mục tiêu, ví dụ `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `<`, `>`, `><` (CẦN KIỂM TRA danh sách đầy đủ, dữ liệu của Mojang không liệt kê)
- `<selector: WILDCARDSELECTION>` là đối tượng cung cấp giá trị để tính toán trong `operation`

### Ví dụ

```mccommand
/scoreboard objectives add coin dummy "Xu"
```

Tạo mục tiêu tên `coin` với tên hiển thị là `Xu`.

```mccommand
/scoreboard objectives setdisplay sidebar coin
```

Hiển thị bảng điểm `coin` ở cạnh phải màn hình.

```mccommand
/scoreboard players add @s coin 10
```

Cộng thêm 10 điểm vào mục tiêu `coin` của bạn.

```mccommand
/scoreboard players operation @s total += @s coin
```

Cộng số điểm `coin` hiện tại của bạn vào mục tiêu `total` của bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Có thể dùng tên giả (không phải Player hay Entity thật) để lưu biến số chung cho cả map.
- Khi dùng `objectives remove`, mục tiêu cùng toàn bộ điểm số đã lưu trong mục tiêu đó sẽ bị xóa.
- Điểm số trong bảng điểm có thể kết hợp với bộ chọn `@a[scores={coin=10..}]` để kiểm tra điều kiện trong Command Block hoặc Function.
