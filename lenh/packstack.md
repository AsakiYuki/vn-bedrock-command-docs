---
title: /packstack
---

# /packstack

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

In danh sách các pack đang được nạp (pack stack) của phía client hoặc server ra khung chat. Hữu ích khi làm map hoặc Addon để kiểm tra các pack đang hoạt động trong World.

## Đối tượng có thể dùng Command

- Mọi Player
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/packstack <stackType: STACKTYPE> [verbose] [exclude-vanilla]
```

- `<stackType: STACKTYPE>` là loại pack stack cần xem
  - `server`: danh sách pack ở phía server
  - `client`: danh sách pack ở phía client
- `[verbose]` là tùy chọn in thêm thông tin chi tiết của từng pack (CẦN KIỂM TRA)
- `[exclude-vanilla]` là tùy chọn bỏ qua các pack mặc định (vanilla) trong danh sách in ra (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/packstack client
```

In danh sách pack stack ở phía client ra khung chat.

```mccommand
/packstack server verbose
```

In danh sách pack stack ở phía server kèm thông tin chi tiết hơn ra khung chat (CẦN KIỂM TRA).

```mccommand
/packstack client verbose exclude-vanilla
```

In danh sách pack stack ở phía client kèm thông tin chi tiết hơn và ẩn các pack mặc định (CẦN KIỂM TRA).

## Lưu ý

- Mọi Player đều có thể dùng lệnh này mà không cần quyền OP.
- Việc truyền `[exclude-vanilla]` mà bỏ qua `[verbose]` có được chấp nhận hay không cần kiểm chứng trong game (CẦN KIỂM TRA).
- Khi chạy lệnh từ Command Block, kết quả in ra khung chat có hiển thị cho Player hay chỉ hiện trong phần output của Command Block phụ thuộc vào cách game xử lý (CẦN KIỂM TRA).
