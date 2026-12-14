---
title: /title
---

# /title

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Hiển thị, chỉnh thời gian hoặc xóa chữ tiêu đề trên màn hình của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/title <player: SELECTION> clear
/title <player: SELECTION> reset
/title <player: SELECTION> <titleLocation: TITLESET> <titleText: MESSAGE_ROOT>
/title <player: SELECTION> times <fadeIn: INT> <stay: INT> <fadeOut: INT>
```

- `<player: SELECTION>` là Player nhận tiêu đề
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
- `clear` là xóa tiêu đề đang hiển thị trên màn hình
- `reset` là xóa tiêu đề và đặt lại thời gian hiển thị về mặc định
- `<titleLocation: TITLESET>` là vị trí hiển thị chữ, gồm 3 giá trị:
  - `title`: chữ lớn ở giữa màn hình
  - `subtitle`: chữ nhỏ bên dưới `title`
  - `actionbar`: chữ nhỏ phía trên thanh hotbar
- `<titleText: MESSAGE_ROOT>` là nội dung chữ muốn hiển thị
- `times` là chế độ chỉnh thời gian hiển thị của tiêu đề
- `<fadeIn: INT>` là thời gian chữ hiện dần, tính bằng tick (20 tick = 1 giây)
- `<stay: INT>` là thời gian chữ giữ nguyên trên màn hình, tính bằng tick
- `<fadeOut: INT>` là thời gian chữ mờ dần, tính bằng tick

### Ví dụ

```mccommand
/title @a title Chào mừng đến World
```

Hiện dòng chữ lớn "Chào mừng đến World" ở giữa màn hình của mọi Player.

```mccommand
/title @s actionbar Đã lưu vị trí
```

Hiện dòng chữ "Đã lưu vị trí" phía trên thanh hotbar của bạn.

```mccommand
/title @a times 20 60 20
```

Đặt thời gian tiêu đề cho mọi Player: hiện dần trong 20 tick (1 giây), giữ nguyên 60 tick (3 giây) và mờ dần trong 20 tick (1 giây).

```mccommand
/title @a clear
```

Xóa tiêu đề đang hiển thị trên màn hình của mọi Player.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- `subtitle` không tự hiện một mình; cần chạy thêm lệnh `/title` với `title` để hiển thị cùng lúc.
- Thời gian đặt bằng `times` sẽ áp dụng cho các tiêu đề sau đó cho đến khi đổi lại hoặc dùng `reset`.
- Có thể đổi màu hoặc kiểu chữ trong `<titleText: MESSAGE_ROOT>` bằng mã định dạng `§` (ví dụ `§c` cho chữ đỏ, `§l` cho chữ in đậm).
