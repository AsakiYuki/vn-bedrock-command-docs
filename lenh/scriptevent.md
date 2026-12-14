---
title: /scriptevent
---

# /scriptevent

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Kích hoạt một sự kiện script kèm mã định danh và tin nhắn. Lệnh này dành cho Addon sử dụng Script API để nhận tín hiệu và dữ liệu từ Command.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/scriptevent <messageId: ID> <message: MESSAGE_ROOT>
```

- `<messageId: ID>` là mã định danh của sự kiện script
  - Viết theo dạng `namespace:ten_su_kien`, ví dụ `my_addon:open_shop`
- `<message: MESSAGE_ROOT>` là nội dung tin nhắn gửi kèm theo sự kiện
  - Có thể là văn bản bình thường hoặc chuỗi dữ liệu (ví dụ JSON) để script tự đọc và xử lý

### Ví dụ

```mccommand
/scriptevent my_addon:give_reward vip
```

Gửi sự kiện có ID `my_addon:give_reward` kèm tin nhắn `vip` tới Script API đang lắng nghe trong World.

```mccommand
/scriptevent map:announce Xin chao moi nguoi
```

Gửi sự kiện có ID `map:announce` kèm tin nhắn `Xin chao moi nguoi` để script trong Addon xử lý.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Bản thân lệnh này không tự tạo hiệu ứng gì trong game nếu World không có Addon dùng Script API lắng nghe sự kiện tương ứng.
- Phần `<messageId: ID>` cần có namespace riêng và không dùng namespace `minecraft:`. (CẦN KIỂM TRA)
- Khi chạy qua Player, Command Block, NPC hoặc `/execute`, script có thể nhận biết nguồn gọi lệnh (như Entity hoặc Block) để xử lý phù hợp.
