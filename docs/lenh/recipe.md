---
title: /recipe
---

# /recipe

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Mở khóa hoặc khóa lại công thức chế tạo trong sổ công thức của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/recipe give <player: SELECTION> <recipe: UNLOCKABLERECIPEVALUES>
/recipe take <player: SELECTION> <recipe: UNLOCKABLERECIPEVALUES>
```

- `give` là mở khóa công thức cho Player
- `take` là khóa lại công thức của Player
- `<player: SELECTION>` là Player mục tiêu
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `<recipe: UNLOCKABLERECIPEVALUES>` là ID của công thức cần mở hoặc khóa
  - Dùng `*` để áp dụng cho toàn bộ công thức có thể mở khóa
  - Hoặc nhập ID công thức cụ thể như `wool_dye_wool_19_14`

### Ví dụ

```mccommand
/recipe give @s *
```

Mở khóa toàn bộ công thức trong sổ công thức của bạn.

```mccommand
/recipe take @a *
```

Khóa lại toàn bộ công thức trong sổ công thức của mọi Player.

```mccommand
/recipe give @s wool_dye_wool_19_14
```

Mở khóa công thức `wool_dye_wool_19_14` trong sổ công thức của bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Dùng `*` là cách nhanh nhất để mở hoặc khóa tất cả công thức cùng lúc thay vì nhập từng ID riêng lẻ.
- Lệnh này chỉ ảnh hưởng đến danh sách công thức hiển thị khi World đang bật luật mở khóa công thức (`recipesunlock`). (CẦN KIỂM TRA)
- Công thức đã khóa bằng `take` vẫn có thể được mở lại nếu Player đạt điều kiện mở khóa trong game hoặc được chạy `/recipe give`. (CẦN KIỂM TRA)
