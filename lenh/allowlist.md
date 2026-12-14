---
title: /allowlist (/whitelist)
---

# /allowlist (/whitelist)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Quản lý danh sách allowlist (danh sách Player được phép tham gia server) trên dedicated server.

## Đối tượng có thể dùng Command

- Chủ/host server (permission_level 4 theo dữ liệu của Mojang)

## Cú pháp

```mccommand
/allowlist <action: ALLOWLISTACTION> [name: ID]
```

- `<action: ALLOWLISTACTION>` là thao tác cần thực hiện với allowlist
  - `add`: thêm Player vào allowlist
  - `remove`: xóa Player khỏi allowlist
  - `list`: xem danh sách các Player trong allowlist
  - `on`: bật allowlist
  - `off`: tắt allowlist
  - `reload`: tải lại danh sách allowlist từ tệp cấu hình của server
- `[name: ID]` là tên của Player
  - Chỉ dùng khi `<action: ALLOWLISTACTION>` là `add` hoặc `remove`

### Ví dụ

```mccommand
/allowlist on
```

Bật chế độ allowlist trên server.

```mccommand
/allowlist add Steve
```

Thêm Player tên `Steve` vào allowlist.

```mccommand
/allowlist remove Steve
```

Xóa Player tên `Steve` khỏi allowlist.

```mccommand
/allowlist list
```

Hiển thị danh sách các Player đang có trong allowlist.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang).
- Có thể dùng `/whitelist` thay cho `/allowlist` vì đây là tên gọi khác của lệnh.
- Nếu tên Player có dấu cách, hãy đặt tên trong dấu ngoặc kép, ví dụ `"Steve Pro"`.
