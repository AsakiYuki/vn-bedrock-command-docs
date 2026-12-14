---
title: /reloadconfig
---

# /reloadconfig

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Tải lại các tệp cấu hình liên quan đến biến (variables), dữ liệu bí mật (secrets), quyền hạn (permissions), v.v. Lệnh này dành cho dedicated server và các cấu hình liên quan đến Script API (CẦN KIỂM TRA).

## Đối tượng có thể dùng Command

- Đối tượng có cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang, thường dành cho chủ/host server)

## Cú pháp

```mccommand
/reloadconfig
```

Lệnh này không có tham số.

### Ví dụ

```mccommand
/reloadconfig
```

Tải lại các tệp cấu hình liên quan đến biến, dữ liệu bí mật và quyền hạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi cấp quyền cao hơn OP (permission_level 4 theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Dùng khi bạn đã chỉnh sửa các tệp cấu hình và muốn áp dụng thay đổi mà không cần khởi động lại server (CẦN KIỂM TRA).
- Khác với `/reload` dùng để tải lại Function, `/reloadconfig` chỉ tải lại các tệp cấu hình (CẦN KIỂM TRA).
