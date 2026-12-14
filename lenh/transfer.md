---
title: /transfer
---

# /transfer

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Chuyển một Player sang một server khác. Lệnh này dùng trong môi trường server (dedicated server) (CẦN KIỂM TRA).

## Đối tượng có thể dùng Command

- Đối tượng có quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang, thường dành cho chủ/host server)
- Khả năng chạy qua Command Block, NPC, Function, `/execute` hoặc Addon chưa xác định rõ (CẦN KIỂM TRA)

## Cú pháp

```mccommand
/transfer <pfidOrMSA: ID> <server: ID> [port: INT]
```

- `<pfidOrMSA: ID>` là mã định danh PlayFab ID (PFID) hoặc tài khoản Microsoft (MSA) của Player cần chuyển (CẦN KIỂM TRA)
- `<server: ID>` là địa chỉ (tên miền hoặc IP) của server đích
- `[port: INT]` là cổng kết nối (port) của server đích
  - Bỏ qua thì dùng cổng mặc định của server (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/transfer 1A2B3C4D5E6F7890 play.example.com
```

Chuyển Player có mã định danh `1A2B3C4D5E6F7890` sang server `play.example.com`.

```mccommand
/transfer 1A2B3C4D5E6F7890 play.example.com 19132
```

Chuyển Player có mã định danh `1A2B3C4D5E6F7890` sang server `play.example.com` tại cổng `19132`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi cấp quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Nếu địa chỉ server hoặc cổng không hợp lệ, hoặc server đích không thể kết nối, quá trình chuyển Player sẽ thất bại (CẦN KIỂM TRA).
