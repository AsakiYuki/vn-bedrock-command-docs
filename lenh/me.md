---
title: /me
---

# /me

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Hiển thị một tin nhắn về bản thân trong khung chat cho mọi Player trong World.

## Đối tượng có thể dùng Command

- Mọi Player
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/me <message: MESSAGE_ROOT>
```

- `<message: MESSAGE_ROOT>` là nội dung tin nhắn muốn hiển thị
  - Có thể viết nhiều từ có dấu cách và dùng bộ chọn mục tiêu như `@a`, `@p`, `@r`

### Ví dụ

```mccommand
/me đang đi đào kim cương
```

Nếu tên của bạn là Steve, khung chat hiển thị `* Steve đang đi đào kim cương` cho mọi Player.

```mccommand
/me đang đi tìm @r
```

Nếu tên của bạn là Steve và bộ chọn `@r` chọn trúng Alex, khung chat hiển thị `* Steve đang đi tìm Alex`.

## Lưu ý

- Mọi Player đều có thể dùng lệnh này mà không cần quyền OP.
- Tin nhắn hiển thị theo dạng `*` theo sau là tên của đối tượng chạy lệnh và nội dung tin nhắn.
- Khi chạy từ Command Block, tên hiển thị là tên của Command Block đó (nếu chưa đặt tên thì mặc định là `!`) (CẦN KIỂM TRA).
