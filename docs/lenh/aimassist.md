---
title: /aimassist
---

# /aimassist

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Bật, cấu hình hoặc tắt tính năng hỗ trợ ngắm mục tiêu (Aim Assist) cho Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/aimassist <players: SELECTION> set [x angle: VAL] [y angle: VAL] [max distance: VAL] [target mode: AIMASSISTTARGETMODE] [preset id: ID]
/aimassist <players: SELECTION> clear
```

- `<players: SELECTION>` là Player áp dụng lệnh
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `set` là chế độ bật và thiết lập hỗ trợ ngắm
- `clear` là chế độ tắt và xóa thiết lập hỗ trợ ngắm đang áp dụng
- `[x angle: VAL]` là góc ngắm theo chiều ngang
  - Giá trị mặc định và giới hạn góc phụ thuộc vào cài đặt của game (CẦN KIỂM TRA)
- `[y angle: VAL]` là góc ngắm theo chiều dọc
  - Giá trị mặc định và giới hạn góc phụ thuộc vào cài đặt của game (CẦN KIỂM TRA)
- `[max distance: VAL]` là khoảng cách tối đa có thể hỗ trợ ngắm
  - Giá trị mặc định và giới hạn khoảng cách phụ thuộc vào cài đặt của game (CẦN KIỂM TRA)
- `[target mode: AIMASSISTTARGETMODE]` là cách ưu tiên chọn mục tiêu
  - `distance`: ưu tiên mục tiêu gần nhất
  - `angle`: ưu tiên mục tiêu gần hướng ngắm nhất
- `[preset id: ID]` là ID của bộ thiết lập sẵn (preset) do game hoặc Addon định nghĩa
  - Bỏ qua thì dùng preset mặc định (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/aimassist @s set
```

Bật hỗ trợ ngắm mục tiêu cho bạn với các tham số mặc định.

```mccommand
/aimassist @a set 30 30 8 distance
```

Bật hỗ trợ ngắm mục tiêu cho mọi Player với góc ngang 30, góc dọc 30, khoảng cách tối đa 8 và chế độ ưu tiên theo khoảng cách (`distance`).

```mccommand
/aimassist @s clear
```

Tắt hỗ trợ ngắm mục tiêu của bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Muốn điền một tham số tùy chọn ở phía sau (như `target mode` hoặc `preset id`), bạn phải điền đủ các tham số đứng trước nó.
- Hiệu quả của lệnh còn phụ thuộc vào góc nhìn camera hiện tại của Player cũng như danh sách Block hoặc Entity được cấu hình trong preset (CẦN KIỂM TRA).
