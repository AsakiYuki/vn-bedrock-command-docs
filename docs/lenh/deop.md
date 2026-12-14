---
title: /deop
---

# /deop

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thu hồi quyền OP của Player.

## Đối tượng có thể dùng Command

- Người có cấp quyền cao hơn OP (`permission_level 2` theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/deop <player: SELECTION>
```

- `<player: SELECTION>` là Player cần thu hồi quyền OP
  - Có thể là tên Player hoặc bộ chọn mục tiêu như `@a`, `@p`

### Ví dụ

```mccommand
/deop Steve
```

Thu hồi quyền OP của Player tên `Steve`.

```mccommand
/deop @a
```

Thu hồi quyền OP của mọi Player trong World.

## Lưu ý

- Lệnh này đòi cấp quyền cao hơn OP (`permission_level 2` theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Nếu tên Player có dấu cách, hãy bọc trong dấu ngoặc kép (ví dụ `"Steve Pro"`).
- Dùng lệnh `/op` để cấp lại quyền OP cho Player.
