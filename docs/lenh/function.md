---
title: /function
---

# /function

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Chạy tất cả các Command có trong một file Function (`.mcfunction`) tương ứng.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/function <name: PATHCOMMAND>
```

- `<name: PATHCOMMAND>` là đường dẫn tới file Function trong thư mục `functions` của Behavior Pack
  - Không ghi đuôi `.mcfunction`
  - Dùng dấu `/` để trỏ vào thư mục con, ví dụ `minigame/start`

### Ví dụ

```mccommand
/function setup
```

Chạy toàn bộ các Command trong file `functions/setup.mcfunction` của Behavior Pack đang bật trong World.

```mccommand
/function minigame/start
```

Chạy toàn bộ các Command trong file `functions/minigame/start.mcfunction`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Muốn dùng lệnh này, World cần có sẵn Behavior Pack chứa file `.mcfunction` trong thư mục `functions`.
- Các Command bên trong file Function sẽ chạy tại vị trí và theo ngữ cảnh của đối tượng đã gọi `/function`.
- Một Function có thể gọi tiếp `/function` khác ở bên trong.
- Nếu đặt `/function` trong Repeat Command Block, toàn bộ file Function đó sẽ chạy lặp lại mỗi tick.
