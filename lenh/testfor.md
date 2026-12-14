---
title: /testfor
---

# /testfor

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đếm và kiểm tra các Entity (Player, mob, vật phẩm rơi trên đất, v.v.) thỏa mãn điều kiện được chỉ định.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/testfor <victim: SELECTION>
```

- `<victim: SELECTION>` là đối tượng cần kiểm tra
  - Có thể là tên Player hoặc bộ chọn như `@a`, `@p`, `@e` kèm các điều kiện lọc (như `type`, `r`, `tag`, `scores`)

### Ví dụ

```mccommand
/testfor @a
```

Đếm và liệt kê tất cả Player đang có trong World.

```mccommand
/testfor @p[r=10]
```

Kiểm tra xem có Player nào trong bán kính 10 Block tính từ nơi chạy lệnh hay không.

```mccommand
/testfor @e[type=zombie]
```

Đếm và liệt kê tất cả Zombie đang tồn tại trong các khu vực đã tải của World.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Khi đặt trong Command Block, lệnh trả về số lượng Entity tìm thấy. Bạn có thể nối Redstone Comparator vào Command Block để lấy tín hiệu theo số lượng tìm thấy, hoặc nối với Chain Command Block ở chế độ Conditional để chạy lệnh tiếp theo khi có ít nhất 1 Entity thỏa mãn điều kiện.
- Lệnh chỉ tìm thấy các Entity nằm trong khu vực đã được tải (loaded chunks).
- Nếu bạn vừa muốn kiểm tra điều kiện vừa muốn chạy ngay một Command khác trên chính Entity đó, dùng `/execute if entity` thường gọn hơn.
