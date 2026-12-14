---
title: /tell (/w, /msg)
---

# /tell (/w, /msg)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Gửi tin nhắn riêng cho một hoặc nhiều Player.

## Đối tượng có thể dùng Command

- Mọi Player
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/tell <target: SELECTION> <message: MESSAGE_ROOT>
```

- `<target: SELECTION>` là người nhận tin nhắn
  - Có thể là tên Player hoặc bộ chọn như `@p`, `@a`, `@r`, `@s`
- `<message: MESSAGE_ROOT>` là nội dung tin nhắn cần gửi
  - Có thể chứa khoảng trắng và không cần đặt trong dấu ngoặc kép

### Ví dụ

```mccommand
/tell Steve Xin chao!
```

Gửi tin nhắn riêng `Xin chao!` cho Player tên `Steve`.

```mccommand
/tell @a Chuan bi bat dau!
```

Gửi tin nhắn riêng `Chuan bi bat dau!` đến mọi Player trong World.

```mccommand
/w @p Ban vua tim thay loi di bi mat.
```

Dùng alias `/w` để gửi tin nhắn riêng `Ban vua tim thay loi di bi mat.` cho Player gần nơi chạy lệnh nhất.

## Lưu ý

- Lệnh này không đòi quyền OP, mọi Player đều có thể dùng.
- Có thể dùng `/w` hoặc `/msg` thay cho `/tell` với cùng cú pháp và công dụng.
- Chỉ người gửi và các Player được chọn ở `<target: SELECTION>` mới nhìn thấy tin nhắn.
- Dùng `@a` trong Repeat Command Block sẽ gửi tin nhắn liên tục mỗi tick và làm trôi khung chat.
