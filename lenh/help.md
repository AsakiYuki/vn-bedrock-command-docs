---
title: /help (/?)
---

# /help (/?)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Hiển thị danh sách Command hoặc xem hướng dẫn và cú pháp của một Command cụ thể.

## Đối tượng có thể dùng Command

- Mọi Player
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/help [command: COMMANDNAME]
/help <page: INT>
```

- `[command: COMMANDNAME]` là tên Command muốn xem hướng dẫn, ví dụ `give`, `teleport`
  - Viết tên Command không kèm dấu `/`
  - Bỏ qua tham số này sẽ hiển thị trang đầu tiên của danh sách Command
- `<page: INT>` là số thứ tự trang trong danh sách Command

### Ví dụ

```mccommand
/help
```

Hiển thị trang đầu tiên của danh sách Command.

```mccommand
/help 2
```

Hiển thị trang 2 của danh sách Command.

```mccommand
/help give
```

Hiển thị mô tả và cú pháp của Command `/give`.

```mccommand
/? teleport
```

Hiển thị mô tả và cú pháp của Command `/teleport` bằng tên viết tắt `/?`.

## Lưu ý

- Mọi Player đều dùng được Command này mà không cần quyền OP.
- Có thể thay `/help` bằng `/?` trong mọi cú pháp trên.
- Danh sách hiển thị chỉ gồm các Command mà đối tượng chạy lệnh có quyền sử dụng. (CẦN KIỂM TRA)
- Nếu nhập số trang vượt quá tổng số trang hiện có, game sẽ hiển thị trang cuối cùng. (CẦN KIỂM TRA)
