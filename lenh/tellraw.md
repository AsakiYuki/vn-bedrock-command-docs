---
title: /tellraw
---

# /tellraw

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Gửi tin nhắn định dạng JSON (`rawtext`) vào khung chat của Player mà không kèm tên người gửi phía trước.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/tellraw <target: SELECTION> <raw json message: JSON_OBJECT>
```

- `<target: SELECTION>` là Player nhận tin nhắn
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`, `@r`
- `<raw json message: JSON_OBJECT>` là nội dung tin nhắn viết dạng JSON
  - Sử dụng cấu trúc `{"rawtext":[...]}` để chứa các thành phần tin nhắn
  - Hỗ trợ các thành phần như `text` (văn bản thường), `translate` (chuỗi dịch), `selector` (tên Player hoặc Entity từ bộ chọn) và `score` (điểm từ scoreboard)

### Ví dụ

```mccommand
/tellraw @a {"rawtext":[{"text":"Chào mừng đến với World!"}]}
```

Mọi Player thấy dòng chữ `Chào mừng đến với World!` trong khung chat.

```mccommand
/tellraw @s {"rawtext":[{"text":"Xin chào, "},{"selector":"@s"},{"text":"!"}]}
```

Bạn thấy dòng chữ chào kèm tên của chính mình trong khung chat.

```mccommand
/tellraw @a {"rawtext":[{"text":"§aBạn đã hoàn thành nhiệm vụ!"}]}
```

Mọi Player thấy dòng chữ màu xanh lá `Bạn đã hoàn thành nhiệm vụ!` trong khung chat.

## Lưu ý

- Lệnh này đòi quyền OP.
- Chuỗi JSON phải đúng cú pháp và có khóa `"rawtext"` dạng mảng, nếu sai sẽ báo lỗi.
- Có thể dùng mã định dạng `§` (ví dụ `§a`, `§l`, `§r`) trong chuỗi `text` để đổi màu hoặc kiểu chữ.
- Dùng `@a` trong Repeat Command Block sẽ gửi tin nhắn liên tục mỗi tick và làm trôi khung chat.
