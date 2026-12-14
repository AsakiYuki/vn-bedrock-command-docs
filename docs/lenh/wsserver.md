---
title: /wsserver (/connect)
---

# /wsserver (/connect)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Kết nối đến một máy chủ WebSocket theo địa chỉ URL được cung cấp. Lệnh này có tên thay thế (alias) là `/connect`.

## Đối tượng có thể dùng Command

- Cấp quyền cao hơn OP (permission_level 2 theo dữ liệu của Mojang), thường dành cho chủ/host server

## Cú pháp

```mccommand
/wsserver <serverUri: RAWTEXT>
```

- `<serverUri: RAWTEXT>` là địa chỉ URL của máy chủ WebSocket cần kết nối

### Ví dụ

```mccommand
/wsserver ws://localhost:8080
```

Thử kết nối đến máy chủ WebSocket đang chạy tại `ws://localhost:8080`.

```mccommand
/connect ws://localhost:8080
```

Dùng alias `/connect` để thử kết nối đến máy chủ WebSocket tại `ws://localhost:8080`, tác dụng giống `/wsserver`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi cấp quyền cao hơn OP (permission_level 2 theo dữ liệu của Mojang), thường dành cho chủ/host server.
- Phải có máy chủ WebSocket đang chạy tại địa chỉ đã nhập thì mới kết nối được.
- Khả năng chạy lệnh này từ Command Block, NPC, Function hoặc Addon trong World. (CẦN KIỂM TRA)
- Cách ngắt kết nối hoặc giới hạn giao thức (`ws://`, `wss://`) khi dùng lệnh. (CẦN KIỂM TRA)
