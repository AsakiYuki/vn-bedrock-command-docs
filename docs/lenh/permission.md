---
title: /permission (/ops)
---

# /permission (/ops)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Xem danh sách, tải lại và áp dụng cấp quyền cho Player. Lệnh này thường dùng trên dedicated server (CẦN KIỂM TRA).

## Đối tượng có thể dùng Command

- Cấp quyền cao hơn OP (permission_level 2 theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/permission <action: PERMISSIONSACTION>
/permission <action: PERMISSIONSACTION> <player: SELECTION> [permission: PERMISSIONLEVEL]
```

- `<action: PERMISSIONSACTION>` là thao tác cần thực hiện
  - `list`: xem danh sách quyền hiện tại
  - `reload`: tải lại và áp dụng cấu hình quyền
  - `set`: đặt cấp quyền cho Player
- `<player: SELECTION>` là Player mục tiêu
  - Có thể là tên Player hoặc bộ chọn như `@a` (CẦN KIỂM TRA)
- `[permission: PERMISSIONLEVEL]` là cấp quyền muốn áp dụng cho Player
  - `visitor`: cấp khách
  - `member`: cấp thành viên
  - `operator`: cấp OP

### Ví dụ

```mccommand
/permission list
```

Hiển thị danh sách quyền hiện tại.

```mccommand
/permission reload
```

Tải lại và áp dụng cấu hình quyền.

```mccommand
/permission set Steve operator
```

Đặt quyền của Player tên `Steve` thành `operator` (có OP).

```mccommand
/permission set Alex visitor
```

Đặt quyền của Player tên `Alex` thành `visitor`.

## Lưu ý

- Lệnh này đòi cấp quyền cao hơn OP (permission_level 2 theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Có thể dùng tên rút gọn `/ops` thay cho `/permission`.
- Thao tác `reload` dùng để tải lại cấu hình từ tệp `permissions.json` trên server mà không cần khởi động lại (CẦN KIỂM TRA).
