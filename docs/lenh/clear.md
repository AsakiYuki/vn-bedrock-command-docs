---
title: /clear
---

# /clear

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Xóa vật phẩm khỏi kho đồ của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/clear [player: SELECTION] [itemName: ITEM] [data: INT] [maxCount: INT]
```

- `[player: SELECTION]` là Player bị xóa vật phẩm
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
  - Bỏ qua thì mặc định là chính Player chạy lệnh
- `[itemName: ITEM]` là vật phẩm cần xóa, ví dụ `diamond_sword`
  - Có thể viết `minecraft:diamond_sword`, bỏ `minecraft:` cũng được
  - Bỏ qua thì xóa toàn bộ vật phẩm trong kho đồ
- `[data: INT]` là giá trị data của vật phẩm cần xóa
  - Chỉ dùng được khi đã điền `itemName`
  - Bỏ qua hoặc nhập `-1` thì xóa mọi giá trị data của vật phẩm đó
- `[maxCount: INT]` là số lượng tối đa sẽ bị xóa
  - Chỉ dùng được khi đã điền `itemName` và `data`
  - Bỏ qua thì xóa toàn bộ vật phẩm khớp điều kiện
  - Nhập `0` để kiểm tra xem Player có vật phẩm đó hay không mà không xóa

### Ví dụ

```mccommand
/clear @s
```

Xóa toàn bộ vật phẩm trong kho đồ của bạn.

```mccommand
/clear @a apple
```

Xóa hết Táo trong kho đồ của mọi Player.

```mccommand
/clear @s diamond -1 5
```

Xóa tối đa 5 Kim cương khỏi kho đồ của bạn.

```mccommand
/clear @p diamond_sword 0 0
```

Kiểm tra xem Player gần nhất có Kiếm kim cương (data 0) hay không mà không xóa vật phẩm.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh xóa cả vật phẩm trên thanh công cụ, tay phụ và ô giáp đang mặc.
- Tên vật phẩm viết bằng ID tiếng Anh, không dùng tên tiếng Việt. Tra ID ở [Minecraft Item AUX IDs](/aux-ids).
- Dùng `@a` trong Repeat Command Block sẽ xóa vật phẩm mỗi tick.
