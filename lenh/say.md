---
title: /say
---

# /say

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Gửi tin nhắn trong khung chat tới các Player khác.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/say <message: MESSAGE_ROOT>
```

- `<message: MESSAGE_ROOT>` là nội dung tin nhắn muốn gửi
  - Có thể viết văn bản thường kèm các bộ chọn mục tiêu như `@p`, `@a`, `@s` (sẽ tự thay bằng tên mục tiêu khi gửi)

### Ví dụ

```mccommand
/say Xin chào mọi người!
```

Gửi tin nhắn `Xin chào mọi người!` vào khung chat cho mọi Player trong World.

```mccommand
/say Chúc mừng @p đã về đích!
```

Gửi tin nhắn vào khung chat, trong đó `@p` được thay bằng tên Player gần nơi chạy Command nhất.

```mccommand
/say Đang có mặt: @a
```

Gửi tin nhắn vào khung chat, trong đó `@a` được thay bằng danh sách tên mọi Player trong World.

## Lưu ý

- Không cần bật Cheats trong World, nhưng lệnh này đòi quyền OP.
- Mọi Player trong World đều thấy tin nhắn gửi từ `/say`.
- Nếu chạy từ Command Block, tên hiển thị ở đầu tin nhắn là tên của Command Block đó (mặc định là `!` nếu chưa đặt tên) (CẦN KIỂM TRA).
- Dùng trong Repeat Command Block sẽ gửi tin nhắn lặp lại mỗi tick, dễ làm trôi khung chat.
