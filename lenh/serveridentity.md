---
title: /serveridentity
---

# /serveridentity

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Quản lý khóa định danh (server identity key) của server với các thao tác `save`, `delete`, hoặc `status`. Lệnh này dành cho dedicated server (CẦN KIỂM TRA).

## Đối tượng có thể dùng Command

- Cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang), thường dành cho chủ/host server

## Cú pháp

```mccommand
/serveridentity <action: SERVERIDENTITYACTION>
```

- `<action: SERVERIDENTITYACTION>` là thao tác cần thực hiện với khóa định danh của server
  - `save`: lưu khóa định danh của server (CẦN KIỂM TRA)
  - `delete`: xóa khóa định danh của server (CẦN KIỂM TRA)
  - `status`: xem trạng thái khóa định danh của server (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/serveridentity status
```

Hiển thị trạng thái khóa định danh hiện tại của server (CẦN KIỂM TRA).

```mccommand
/serveridentity save
```

Lưu khóa định danh của server (CẦN KIỂM TRA).

```mccommand
/serveridentity delete
```

Xóa khóa định danh của server (CẦN KIỂM TRA).

## Lưu ý

- Lệnh này đòi cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang), thường dành cho chủ/host server.
- Hành vi chi tiết khi lưu hoặc xóa khóa định danh cần kiểm chứng trực tiếp trên môi trường server (CẦN KIỂM TRA).
