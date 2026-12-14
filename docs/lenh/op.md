---
title: /op
---

# /op

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Cấp quyền OP cho một Player.

## Đối tượng có thể dùng Command

- Cấp quyền cao hơn OP (permission_level 2 theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/op <player: SELECTION>
```

- `<player: SELECTION>` là Player được cấp quyền OP
  - Có thể là tên Player hoặc bộ chọn như `@p`, `@a`
  - Nếu tên Player có khoảng trắng, đặt trong dấu ngoặc kép, ví dụ `"Steve 01"`

### Ví dụ

```mccommand
/op Steve
```

Cấp quyền OP cho Player tên `Steve`.

```mccommand
/op "Alex 01"
```

Cấp quyền OP cho Player tên `Alex 01`.

```mccommand
/op @p
```

Cấp quyền OP cho Player gần nhất.

## Lưu ý

- Lệnh này yêu cầu cấp quyền cao hơn OP (permission_level 2 theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Để gỡ quyền OP của Player, dùng lệnh `/deop`.
- Player sau khi có OP có thể chạy các Command đòi quyền OP trong World.
