---
title: /editor-allowlist
---

# /editor-allowlist

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Quản lý danh sách cho phép (allowlist) của Editor. Lệnh này dành cho chế độ Editor trên server (CẦN KIỂM TRA).

## Đối tượng có thể dùng Command

- Đối tượng có cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/editor-allowlist reload
```

- `reload` là thao tác tải lại danh sách cho phép (allowlist) của Editor (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/editor-allowlist reload
```

Tải lại danh sách cho phép (allowlist) của Editor (CẦN KIỂM TRA).

## Lưu ý

- Cần bật Cheats trong World.
- Lệnh này đòi cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Lệnh chỉ có dạng `reload`, không thêm hay xóa trực tiếp Player trong danh sách bằng Command này (CẦN KIỂM TRA).
