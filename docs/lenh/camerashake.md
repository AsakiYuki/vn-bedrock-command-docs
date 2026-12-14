---
title: /camerashake
---

# /camerashake

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Tạo hiệu ứng rung camera cho Player với cường độ và thời lượng chỉ định, hoặc dừng hiệu ứng rung camera đang chạy.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/camerashake add <player: SELECTION> [intensity: VAL] [seconds: VAL] [shakeType: CAMERASHAKETYPE]
/camerashake stop [player: SELECTION]
```

- `add` là bật hiệu ứng rung camera cho Player
- `stop` là dừng hiệu ứng rung camera của Player
- `<player: SELECTION>` (hoặc `[player: SELECTION]`) là Player chịu tác động
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
  - Ở dạng `stop`, nếu bỏ qua thì mặc định áp dụng cho người chạy lệnh (CẦN KIỂM TRA)
- `[intensity: VAL]` là cường độ rung (số thực)
  - Nhận giá trị từ `0.0` đến `4.0`, bỏ qua thì mặc định là `0.5` (CẦN KIỂM TRA)
- `[seconds: VAL]` là thời gian rung, tính bằng giây (số thực)
  - Bỏ qua thì mặc định là `1` giây (CẦN KIỂM TRA)
- `[shakeType: CAMERASHAKETYPE]` là kiểu rung camera
  - `positional`: rung theo vị trí (dịch chuyển góc nhìn)
  - `rotational`: rung theo góc xoay (xoay/nghiêng góc nhìn)
  - Bỏ qua thì mặc định là `positional` (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/camerashake add @s 0.5 3
```

Camera của bạn rung với cường độ `0.5` trong `3` giây.

```mccommand
/camerashake add @a 1.5 2 rotational
```

Camera của mọi Player rung theo kiểu xoay với cường độ `1.5` trong `2` giây.

```mccommand
/camerashake stop @a
```

Dừng hiệu ứng rung camera của mọi Player.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh chỉ áp dụng cho Player, không tác động lên các Entity khác.
- Đặt cường độ quá cao hoặc chạy liên tục bằng Repeat Command Block có thể gây chóng mặt, khó chịu cho Player.
- Player có thể tắt hiệu ứng rung camera trong phần cài đặt Accessibility của game (CẦN KIỂM TRA).
