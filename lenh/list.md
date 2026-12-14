---
title: /list
---

# /list

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Liệt kê các Player đang trực tuyến trong World hoặc trên server.

## Đối tượng có thể dùng Command

- Mọi Player
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/list
```

Lệnh này không có tham số.

### Ví dụ

```mccommand
/list
```

Hiển thị số lượng và danh sách tên các Player đang trực tuyến.

## Lưu ý

- Mọi Player đều có thể dùng lệnh này mà không cần quyền OP.
- Danh sách hiển thị bao gồm cả chính Player chạy lệnh.
- Nếu chạy trong Command Block, kết quả chỉ hiện ở phần đầu ra của Command Block chứ không hiện lên khung chat chung. (CẦN KIỂM TRA)
