---
title: /give
---

# /give

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đưa vật phẩm cho Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/give <player: target> <itemName: Item> [amount: int] [data: int] [components: json]
```

- `<player: target>` là người nhận
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `<itemName: Item>` là vật phẩm, ví dụ `diamond_sword`
  - Có thể viết `minecraft:diamond_sword`, bỏ `minecraft:` cũng được
- `[amount: int]` là số lượng
  - Bỏ qua thì mặc định là 1
- `[data: int]` là giá trị data của vật phẩm
  - Bỏ qua thì mặc định là 0
- `[components: json]` là các thành phần thêm vào vật phẩm, viết dạng JSON
  - Chỉ dùng được khi đã điền `amount` và `data`
  - Chỉ hỗ trợ các thành phần `can_place_on`, `can_destroy`, `item_lock` và `keep_on_death`

### Ví dụ

```mccommand
/give @s diamond_sword
```

Bạn nhận 1 Kiếm kim cương.

```mccommand
/give @a apple 5
```

Mọi Player nhận 5 Táo.

```mccommand
/give @s diamond_pickaxe 1 0 {"item_lock":{"mode":"lock_in_inventory"},"keep_on_death":{}}
```

Bạn nhận 1 Cúp kim cương không thể vứt ra khỏi kho đồ và không rơi khi chết.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Kho đồ đầy thì vật phẩm rơi xuống đất cạnh Player.
- Tên vật phẩm viết bằng ID tiếng Anh, không dùng tên tiếng Việt. Tra ID ở [Minecraft Item AUX IDs](/aux-ids).
- Dùng `@a` trong Repeat Command Block sẽ đưa vật phẩm mỗi tick.
