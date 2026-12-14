---
title: /tag
---

# /tag

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Quản lý các thẻ (tag) gắn trên Entity (thêm, xóa hoặc xem danh sách tag). Thường dùng để đánh dấu Player hoặc Entity rồi lọc lại bằng bộ chọn mục tiêu như `@a[tag=...]`.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/tag <entity: WILDCARDSELECTION> <action: TAGCHANGEACTION> <name: TAGVALUES>
/tag <entity: WILDCARDSELECTION> list
```

- `<entity: WILDCARDSELECTION>` là Entity mục tiêu
  - Có thể là tên Player, bộ chọn như `@s`, `@a`, `@e` hoặc `*`
- `<action: TAGCHANGEACTION>` là hành động thực hiện với tag
  - `add`: thêm tag cho mục tiêu
  - `remove`: xóa tag khỏi mục tiêu
- `<name: TAGVALUES>` là tên tag cần thêm hoặc xóa
  - Nếu tên tag có dấu cách thì đặt trong dấu ngoặc kép, ví dụ `"team red"`
- `list` là tùy chọn để liệt kê tất cả tag hiện có của mục tiêu

### Ví dụ

```mccommand
/tag @s add vip
```

Gắn tag `vip` cho chính bạn.

```mccommand
/tag @a remove vip
```

Xóa tag `vip` khỏi mọi Player đang có tag đó.

```mccommand
/tag @e[type=zombie] add boss
```

Gắn tag `boss` cho tất cả zombie đang tải trong World.

```mccommand
/tag @s list
```

Hiển thị danh sách các tag hiện đang gắn trên bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Tên tag phân biệt chữ hoa và chữ thường (`vip` khác `VIP`).
- Có thể kết hợp với bộ chọn mục tiêu ở các Command khác, ví dụ `@a[tag=vip]` (có tag `vip`) hoặc `@a[tag=!vip]` (không có tag `vip`).
- Thêm một tag đã có sẵn trên Entity hoặc xóa một tag không tồn tại sẽ báo lỗi và không thay đổi gì (CẦN KIỂM TRA).
- Tag gắn trên Player và Entity vẫn được giữ lại khi thoát rồi vào lại World (CẦN KIỂM TRA).
